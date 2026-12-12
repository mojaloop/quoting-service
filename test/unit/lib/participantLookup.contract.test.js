/*****
 License
 --------------
 Copyright © 2020-2025 Mojaloop Foundation
 The Mojaloop files are made available by the Mojaloop Foundation under the Apache License, Version 2.0 (the "License") and you may not use these files except in compliance with the License. You may obtain a copy of the License at

 http://www.apache.org/licenses/LICENSE-2.0

 Unless required by applicable law or agreed to in writing, the Mojaloop files are distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.

 Contributors
 --------------
 This is the official list of the Mojaloop project contributors for this file.
 Names of the original copyright holders (individuals or organizations)
 should be listed with a '*' in the first column. People who have
 contributed from an organization can be listed under the organization
 that actually holds the copyright for their contributions (see the
 Mojaloop Foundation for an example). Those individuals should have
 their names indented and be marked with a '-'. Email address can be added
 optionally within square brackets <email>.

 * Mojaloop Foundation
 - Yong Zhuo Yu <yongzhuoyu@gmail.com>

 --------------
 ******/

'use strict'

// Contract tests for the participant lookup (fetchParticipantInfo -> GET {SWITCH_ENDPOINT}/participants/{id})
// with NO module mocks: real config, real central-services-shared sendRequest and a local HTTP server
// standing in for central-ledger (see mojaloop/project#4444).
const http = require('node:http')
const { Cache } = require('memory-cache')
const ErrorHandler = require('@mojaloop/central-services-error-handling')
const Config = require('#src/lib/config')

const TIMEOUT_MS = 300
const { hubName, errorHandling } = new Config()

describe('participant lookup contract (real sendRequest) -->', () => {
  let server
  let baseUrl
  let closedUrl // nothing listens here: connection refused
  let received
  let respondWith

  // util reads its config when it is loaded, so load a fresh copy per switch endpoint
  const loadUtil = (switchEndpoint) => {
    const saved = { ...process.env }
    process.env.QUOTE_SWITCH_ENDPOINT = switchEndpoint
    process.env.QUOTE_HTTP_REQUEST_TIMEOUT_MS = String(TIMEOUT_MS)
    let util
    try {
      jest.isolateModules(() => { util = require('#src/lib/util') })
    } finally {
      process.env = saved
    }
    return util
  }

  beforeAll(async () => {
    server = http.createServer((req, res) => {
      received.push({ method: req.method, url: req.url, headers: req.headers })
      const { status, body, delayMs = 0, raw } = respondWith
      setTimeout(() => {
        res.writeHead(status, { 'content-type': 'application/json' })
        res.end(raw ?? (body ? JSON.stringify(body) : undefined))
      }, delayMs)
    })
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    baseUrl = `http://127.0.0.1:${server.address().port}`

    const closed = http.createServer()
    await new Promise(resolve => closed.listen(0, '127.0.0.1', resolve))
    closedUrl = `http://127.0.0.1:${closed.address().port}`
    await new Promise(resolve => closed.close(resolve))
  })

  afterAll(async () => {
    server.closeAllConnections()
    await new Promise(resolve => server.close(resolve))
  })

  beforeEach(() => {
    received = []
    respondWith = { status: 200, body: { name: 'participant', accounts: [] } }
  })

  const participant = (name) => ({ name, id: `${name}-id`, isActive: 1, accounts: [{ id: 1, ledgerAccountType: 'POSITION' }] })

  it('should GET each participant from the switch with hub FSPIOP headers', async () => {
    const { fetchParticipantInfo } = loadUtil(baseUrl)

    await fetchParticipantInfo('greenbank', 'pinkbank', null, null)

    expect(received.map(r => `${r.method} ${r.url}`)).toEqual(['GET /participants/greenbank', 'GET /participants/pinkbank'])
    const { headers } = received[0]
    expect(headers['fspiop-source']).toBe(hubName)
    expect(headers['fspiop-destination']).toBe(hubName)
    expect(headers['content-type']).toMatch(/^application\/vnd\.interoperability\.participants\+json;version=/)
  })

  it('should return the same payer and payee on a cache hit as on a cache miss', async () => {
    const { fetchParticipantInfo } = loadUtil(baseUrl)
    const cache = new Cache()
    respondWith = { status: 200, body: participant('greenbank') }

    const miss = await fetchParticipantInfo('greenbank', 'greenbank', cache, null)
    const hit = await fetchParticipantInfo('greenbank', 'greenbank', cache, null)

    expect(miss).toEqual({ payer: participant('greenbank'), payee: participant('greenbank') })
    expect(hit).toEqual(miss)
    expect(received).toHaveLength(2) // the second call is served from the cache
    cache.clear()
  })

  describe('a failed lookup -->', () => {
    const expectHubInternalError = (error) => {
      const payload = ErrorHandler.ReformatFSPIOPError(error).toApiErrorObject(errorHandling)
      expect(payload.errorInformation.errorCode).toBe('2001')
      expect(payload.errorInformation.errorDescription).toBe('Internal server error - Failed to fetch participant data')
      expect(payload.errorInformation.extensionList).toBeUndefined()
      return JSON.stringify(payload)
    }

    test.each([
      ['a 404 with no body', { status: 404 }],
      ['a 4xx with a non-FSPIOP body', { status: 400, body: { message: 'Bad thing', detail: 'ledger-internal-detail' } }],
      ['a 5xx', { status: 500, raw: 'ledger-internal-detail' }],
      ['an errorInformation response', { status: 400, body: { errorInformation: { errorCode: '3200', errorDescription: 'ledger-internal-detail' } } }]
    ])('should reach the payer as 2001 with no ledger details, for %s', async (_, response) => {
      const { fetchParticipantInfo } = loadUtil(baseUrl)
      respondWith = response

      const error = await fetchParticipantInfo('greenbank', 'pinkbank', null, null).catch(e => e)

      const payload = expectHubInternalError(error)
      expect(payload).not.toContain('ledger-internal-detail')
      expect(payload).not.toContain(baseUrl)
    })

    it('should reach the payer as 2001 with no host or port, for a refused connection', async () => {
      const { fetchParticipantInfo } = loadUtil(closedUrl)

      const error = await fetchParticipantInfo('greenbank', 'pinkbank', null, null).catch(e => e)

      const payload = expectHubInternalError(error)
      expect(payload).not.toContain(closedUrl.replace('http://', ''))
      expect(payload).not.toContain('ECONNREFUSED')
    })

    it('should time out after HTTP_REQUEST_TIMEOUT_MS', async () => {
      const { fetchParticipantInfo } = loadUtil(baseUrl)
      respondWith = { status: 200, body: participant('greenbank'), delayMs: TIMEOUT_MS * 10 }
      const started = Date.now()

      const error = await fetchParticipantInfo('greenbank', 'pinkbank', null, null).catch(e => e)

      expect(Date.now() - started).toBeLessThan(TIMEOUT_MS * 5)
      expectHubInternalError(error)
    })
  })
})
