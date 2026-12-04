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

// Contract tests for QuotesModel#sendErrorCallback with NO module mocks: real header builders,
// real central-services-shared sendRequest (incl. transformHeaders) and a local HTTP server that
// records what actually goes over the wire. The mocked unit tests in quotes.test.js cannot catch
// mismatches between this service's headers and what sendRequest expects.

const http = require('node:http')
const ErrorHandler = require('@mojaloop/central-services-error-handling')
const QuotesModel = require('#src/model/quotes')
const { createDeps } = require('#src/model/deps')

const ISO_CONTENT_TYPE = 'application/vnd.interoperability.iso20022.quotes+json;version=2.0'

describe('QuotesModel sendErrorCallback contract (real sendRequest) -->', () => {
  let server
  let baseUrl
  let received
  let model

  beforeAll(async () => {
    server = http.createServer((req, res) => {
      let body = ''
      req.on('data', chunk => { body += chunk })
      req.on('end', () => {
        received.push({ method: req.method, url: req.url, headers: req.headers, body: body ? JSON.parse(body) : undefined })
        res.writeHead(200)
        res.end()
      })
    })
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    baseUrl = `http://127.0.0.1:${server.address().port}`
  })

  afterAll(async () => {
    await new Promise(resolve => server.close(resolve))
  })

  beforeEach(() => {
    received = []
    model = new QuotesModel(createDeps({ db: {}, requestId: 'contract-test' }))
    model._getParticipantEndpoint = async () => baseUrl
  })

  // headers as the handler receives them from the API via Kafka (Hapi lowercases header names)
  const incomingHeaders = (contentType) => ({
    'content-type': contentType,
    accept: contentType,
    date: new Date().toUTCString(),
    'fspiop-source': 'greenbank',
    'fspiop-destination': 'pinkbank'
  })
  const fspiopError = () => ErrorHandler.CreateFSPIOPErrorFromErrorInformation({ errorCode: '3100', errorDescription: 'Generic validation error' })

  test('should forward a DFSP error unchanged (original payload and ISO content-type) when not modifying headers', async () => {
    const originalPayload = { GrpHdr: { MsgId: 'ORIGINAL-MSG-ID' }, TxInfAndSts: { StsRsnInf: { Rsn: { Prtry: '3100' } } } }

    await model.sendErrorCallback('pinkbank', fspiopError(), 'quote-1', incomingHeaders(ISO_CONTENT_TYPE), undefined, false, originalPayload)

    expect(received).toHaveLength(1)
    expect(received[0].method).toBe('PUT')
    expect(received[0].url).toBe('/quotes/quote-1/error')
    expect(received[0].body).toEqual(originalPayload)
    expect(received[0].headers['content-type']).toBe(ISO_CONTENT_TYPE)
    expect(received[0].headers['fspiop-source']).toBe('greenbank')
    expect(received[0].headers['fspiop-destination']).toBe('pinkbank')
  })

  test('should send a hub-generated error callback with the default (JWS disabled) config, keeping the ISO content-type', async () => {
    expect(model.envConfig.jws.jwsSign).toBe(false)

    await model.sendErrorCallback('greenbank', fspiopError(), 'quote-2', incomingHeaders(ISO_CONTENT_TYPE), undefined, true)

    expect(received).toHaveLength(1)
    expect(received[0].headers['fspiop-source']).toBe(model.envConfig.hubName)
    expect(received[0].headers['fspiop-destination']).toBe('greenbank')
    expect(received[0].headers['content-type']).toContain('iso20022')
  })

  test('should send a hub-generated FSPIOP error callback with the configured content-type version', async () => {
    const fspiopContentType = `application/vnd.interoperability.quotes+json;version=${model.envConfig.protocolVersions.CONTENT.DEFAULT}`

    await model.sendErrorCallback('greenbank', fspiopError(), 'quote-3', incomingHeaders(fspiopContentType), undefined, true)

    expect(received).toHaveLength(1)
    expect(received[0].headers['content-type']).toBe(fspiopContentType)
    expect(received[0].body.errorInformation.errorCode).toBe('3100')
  })
})
