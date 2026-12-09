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

// Contract tests for the models' outbound requests (error callbacks and forwarded DFSP messages) with
// NO module mocks: real header builders, real central-services-shared sendRequest (incl.
// transformHeaders) and a local HTTP server that records what actually goes over the wire. The
// mocked unit tests cannot catch mismatches between this service's headers and what sendRequest
// expects or rewrites (see mojaloop/project#4444).

const http = require('node:http')
const ErrorHandler = require('@mojaloop/central-services-error-handling')
const QuotesModel = require('#src/model/quotes')
const FxQuotesModel = require('#src/model/fxQuotes')
const BulkQuotesModel = require('#src/model/bulkQuotes')
const { createDeps } = require('#src/model/deps')

const contentType = (resource, isIso, version) =>
  `application/vnd.interoperability${isIso ? '.iso20022' : ''}.${resource}+json;version=${version}`

describe('outbound requests contract (real sendRequest) -->', () => {
  let server
  let baseUrl
  let closedUrl // nothing listens here: connection refused
  let received
  let respondWith

  beforeAll(async () => {
    server = http.createServer((req, res) => {
      let body = ''
      req.on('data', chunk => { body += chunk })
      req.on('end', () => {
        received.push({ method: req.method, url: req.url, headers: req.headers, body: body ? JSON.parse(body) : undefined })
        // error callbacks are always accepted, so tests can configure the forward's response alone
        const { status, body: resBody } = req.url.endsWith('/error') ? { status: 200 } : respondWith
        res.writeHead(status, { 'content-type': 'application/json' })
        res.end(resBody ? JSON.stringify(resBody) : undefined)
      })
    })
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    baseUrl = `http://127.0.0.1:${server.address().port}`

    const closed = http.createServer()
    await new Promise(resolve => closed.listen(0, '127.0.0.1', resolve))
    closedUrl = `http://127.0.0.1:${closed.address().port}`
    await new Promise(resolve => closed.close(resolve))
  })

  afterAll(async () => {
    await new Promise(resolve => server.close(resolve))
  })

  beforeEach(() => {
    received = []
    respondWith = { status: 200 }
  })

  const makeModel = (Model) => {
    const model = new Model(createDeps({ db: {}, requestId: 'contract-test' }))
    model._getParticipantEndpoint = async () => baseUrl
    return model
  }

  // headers as the handler receives them from the API via Kafka (Hapi lowercases header names)
  const incomingHeaders = (ct) => ({
    'content-type': ct,
    accept: ct,
    date: new Date().toUTCString(),
    'fspiop-source': 'greenbank',
    'fspiop-destination': 'pinkbank'
  })
  const fspiopError = () => ErrorHandler.CreateFSPIOPErrorFromErrorInformation({ errorCode: '3100', errorDescription: 'Generic validation error' })

  describe.each([
    ['QuotesModel', QuotesModel, 'quotes'],
    ['FxQuotesModel', FxQuotesModel, 'fxQuotes']
  ])('%s (ISO 20022 capable)', (_, Model, resource) => {
    const isoContentType = contentType(resource, true, '2.0')

    test('should forward a DFSP error unchanged (original payload and ISO content-type) when not modifying headers', async () => {
      const model = makeModel(Model)
      const originalPayload = { GrpHdr: { MsgId: 'ORIGINAL-MSG-ID' }, TxInfAndSts: { StsRsnInf: { Rsn: { Prtry: '3100' } } } }

      await model.sendErrorCallback('pinkbank', fspiopError(), 'id-1', incomingHeaders(isoContentType), undefined, false, originalPayload)

      expect(received).toHaveLength(1)
      expect(received[0].method).toBe('PUT')
      expect(received[0].url).toBe(`/${resource}/id-1/error`)
      expect(received[0].body).toEqual(originalPayload)
      expect(received[0].headers['content-type']).toBe(isoContentType)
      expect(received[0].headers['fspiop-source']).toBe('greenbank')
      expect(received[0].headers['fspiop-destination']).toBe('pinkbank')
    })

    test('should send a hub-generated error callback with the default (JWS disabled) config, keeping the ISO content-type', async () => {
      const model = makeModel(Model)
      expect(model.envConfig.jws.jwsSign).toBe(false)

      await model.sendErrorCallback('greenbank', fspiopError(), 'id-2', incomingHeaders(isoContentType), undefined, true)

      expect(received).toHaveLength(1)
      expect(received[0].headers['fspiop-source']).toBe(model.envConfig.hubName)
      expect(received[0].headers['fspiop-destination']).toBe('greenbank')
      expect(received[0].headers['content-type']).toContain(`iso20022.${resource}+json`)
    })

    test('should send a hub-generated FSPIOP error callback with the configured content-type version', async () => {
      const model = makeModel(Model)
      const fspiopContentType = contentType(resource, false, model.envConfig.protocolVersions.CONTENT.DEFAULT)

      await model.sendErrorCallback('greenbank', fspiopError(), 'id-3', incomingHeaders(fspiopContentType), undefined, true)

      expect(received).toHaveLength(1)
      expect(received[0].headers['content-type']).toBe(fspiopContentType)
      expect(received[0].body.errorInformation.errorCode).toBe('3100')
    })
  })

  describe('BulkQuotesModel (FSPIOP only)', () => {
    test.each([
      ['hub-generated', true, 'greenbank'],
      ['forwarded', false, 'pinkbank']
    ])('should deliver a %s error callback with the default (JWS disabled) config', async (_, modifyHeaders, recipient) => {
      const model = makeModel(BulkQuotesModel)
      const headers = incomingHeaders(contentType('bulkQuotes', false, model.envConfig.protocolVersions.CONTENT.DEFAULT))

      await model.sendErrorCallback(recipient, fspiopError(), 'bulk-1', headers, undefined, modifyHeaders)

      expect(received).toHaveLength(1)
      expect(received[0].method).toBe('PUT')
      expect(received[0].url).toBe('/bulkQuotes/bulk-1/error')
      expect(received[0].headers['fspiop-source']).toBe(modifyHeaders ? model.envConfig.hubName : 'greenbank')
      expect(received[0].body.errorInformation.errorCode).toBe('3100')
    })
  })

  describe('forwarded DFSP messages', () => {
    // a DFSP's own message as the handler receives it, including its signature, URI and method
    const dfspHeaders = (ct, method = 'POST') => ({
      ...incomingHeaders(ct),
      'fspiop-signature': '{"signature":"greenbank-signature","protectedHeader":"greenbank-protected"}',
      'fspiop-uri': '/test-uri',
      'fspiop-http-method': method
    })
    const payload = { id: 'payload-from-greenbank', amount: { currency: 'USD', amount: '100' } }

    describe.each([
      ['QuotesModel.forwardQuoteRequest', QuotesModel, 'quotes', 'POST', '/quotes', (m, h) => m.forwardQuoteRequest(h, { quoteId: 'q-1' }, payload)],
      ['QuotesModel.forwardQuoteUpdate', QuotesModel, 'quotes', 'PUT', '/quotes/q-1', (m, h) => m.forwardQuoteUpdate(h, 'q-1', payload)],
      ['QuotesModel.forwardQuoteGet', QuotesModel, 'quotes', 'GET', '/quotes/q-1', (m, h) => m.forwardQuoteGet(h, 'q-1')],
      ['FxQuotesModel.forwardFxQuoteRequest', FxQuotesModel, 'fxQuotes', 'POST', '/fxQuotes', (m, h) => m.forwardFxQuoteRequest(h, { conversionRequestId: 'c-1' }, payload)],
      ['FxQuotesModel.forwardFxQuoteUpdate', FxQuotesModel, 'fxQuotes', 'PUT', '/fxQuotes/c-1', (m, h) => m.forwardFxQuoteUpdate(h, 'c-1', payload, payload)],
      ['FxQuotesModel.forwardFxQuoteGet', FxQuotesModel, 'fxQuotes', 'GET', '/fxQuotes/c-1', (m, h) => m.forwardFxQuoteGet(h, 'c-1')],
      ['BulkQuotesModel.forwardBulkQuoteRequest', BulkQuotesModel, 'bulkQuotes', 'POST', '/bulkQuotes', (m, h) => m.forwardBulkQuoteRequest(h, 'b-1', payload)],
      ['BulkQuotesModel.forwardBulkQuoteUpdate', BulkQuotesModel, 'bulkQuotes', 'PUT', '/bulkQuotes/b-1', (m, h) => m.forwardBulkQuoteUpdate(h, 'b-1', payload)],
      ['BulkQuotesModel.forwardBulkQuoteGet', BulkQuotesModel, 'bulkQuotes', 'GET', '/bulkQuotes/b-1', (m, h) => m.forwardBulkQuoteGet(h, 'b-1')]
    ])('%s', (_, Model, resource, method, path, forward) => {
      test('should deliver the DFSP message unchanged: body, content-type, signature and FSPIOP headers', async () => {
        const model = makeModel(Model)
        const headers = dfspHeaders(contentType(resource, false, model.envConfig.protocolVersions.CONTENT.DEFAULT), method)

        await forward(model, headers)

        expect(received).toHaveLength(1)
        const [req] = received
        expect(req.method).toBe(method)
        expect(req.url).toBe(path)
        expect(req.body).toEqual(method === 'GET' ? undefined : payload)
        expect(req.headers['content-type']).toBe(headers['content-type'])
        expect(req.headers['fspiop-signature']).toBe(headers['fspiop-signature'])
        expect(req.headers['fspiop-uri']).toBe(headers['fspiop-uri'])
        expect(req.headers['fspiop-http-method']).toBe(headers['fspiop-http-method'])
        expect(req.headers.date).toBe(headers.date)
        expect(req.headers['fspiop-source']).toBe('greenbank')
        expect(req.headers['fspiop-destination']).toBe('pinkbank')
        // the API spec forbids Accept on PUT callbacks
        expect(req.headers.accept).toBe(method === 'PUT' ? undefined : headers.accept)
      })

      test('should propagate the downstream FSPIOP error unchanged', async () => {
        const model = makeModel(Model)
        respondWith = { status: 400, body: { errorInformation: { errorCode: '3101', errorDescription: 'Malformed syntax' } } }

        await expect(forward(model, dfspHeaders(contentType(resource, false, model.envConfig.protocolVersions.CONTENT.DEFAULT), method)))
          .rejects.toHaveProperty('apiErrorCode.code', '3101')
      })
    })

    test.each([
      ['QuotesModel', QuotesModel, 'quotes', (m, h) => m.forwardQuoteRequest(h, { quoteId: 'q-iso' }, payload)],
      ['FxQuotesModel', FxQuotesModel, 'fxQuotes', (m, h) => m.forwardFxQuoteRequest(h, { conversionRequestId: 'c-iso' }, payload)]
    ])('%s should keep the DFSP\'s ISO 20022 content-type on a forwarded request', async (_, Model, resource, forward) => {
      const model = makeModel(Model)
      const headers = dfspHeaders(contentType(resource, true, '2.0'))

      await forward(model, headers)

      expect(received[0].headers['content-type']).toBe(headers['content-type'])
    })

    // A failed forward is turned into an error callback to the payer (handleException). The payer must
    // get only the error code and description, not the payee's endpoint URL, HTTP status or raw
    // response body that sendRequest attaches as extensions.
    describe.each([
      ['QuotesModel', QuotesModel, 'quotes', 'q-err', (m, h) => m.forwardQuoteRequest(h, { quoteId: 'q-err' }, payload)],
      ['FxQuotesModel', FxQuotesModel, 'fxQuotes', 'c-err', (m, h) => m.forwardFxQuoteRequest(h, { conversionRequestId: 'c-err' }, payload)],
      ['BulkQuotesModel', BulkQuotesModel, 'bulkQuotes', 'b-err', (m, h) => m.forwardBulkQuoteRequest(h, 'b-err', payload)]
    ])('%s error callback after a failed forward', (_, Model, resource, id, forward) => {
      // handleException needs a span; this stands in for the event-sdk span (no audit sink in unit tests)
      const span = () => {
        const s = { audit: async () => {}, finish: async () => {}, isFinished: false, setTags: () => {}, injectContextToHttpRequest: (opts) => opts }
        s.getChild = () => s
        return s
      }

      const forwardAndHandle = async (downstream) => {
        const model = makeModel(Model)
        // the forward goes to the payee (pinkbank), the error callback to the payer (greenbank)
        model._getParticipantEndpoint = async (fspId) => (fspId === 'pinkbank' && !downstream) ? closedUrl : baseUrl
        if (downstream) respondWith = downstream
        const headers = dfspHeaders(contentType(resource, false, model.envConfig.protocolVersions.CONTENT.DEFAULT))

        const error = await forward(model, headers).then(() => { throw new Error('forward should have failed') }, err => err)
        await model.handleException('greenbank', id, error, headers, span())

        const callbacks = received.filter(r => r.url === `/${resource}/${id}/error`)
        expect(callbacks).toHaveLength(1)
        return callbacks[0].body
      }

      test.each([
        ['a 404 with no body', { status: 404 }, '3000'],
        ['a 4xx with a non-FSPIOP body', { status: 400, body: { message: 'Bad thing', detail: 'payee-internal-detail' } }, '3000'],
        ['a 5xx', { status: 503, body: { detail: 'payee-internal-detail' } }, '1001'],
        ['connection refused', null, '1001']
      ])('should send only the error code and description for %s', async (_, downstream, expectedCode) => {
        const body = await forwardAndHandle(downstream)

        expect(body.errorInformation.errorCode).toBe(expectedCode)
        expect(body.errorInformation.errorDescription).toEqual(expect.any(String))
        expect(body.errorInformation.extensionList).toBeUndefined()
        const sent = JSON.stringify(body)
        expect(sent).not.toContain('payee-internal-detail')
        expect(sent).not.toContain(baseUrl)
        expect(sent).not.toContain(closedUrl)
      })

      test('should pass a downstream errorInformation on unchanged', async () => {
        const errorInformation = { errorCode: '3204', errorDescription: 'Party not found' }

        const body = await forwardAndHandle({ status: 400, body: { errorInformation } })

        expect(body.errorInformation).toEqual(errorInformation)
      })
    })

    test('should pass extra rule-added headers through on a forwarded quote request', async () => {
      const model = makeModel(QuotesModel)
      const headers = dfspHeaders(contentType('quotes', false, model.envConfig.protocolVersions.CONTENT.DEFAULT))

      await model.forwardQuoteRequest(headers, { quoteId: 'q-2' }, payload, undefined, { 'fspiop-proxy': 'proxyA' })

      expect(received[0].headers['fspiop-proxy']).toBe('proxyA')
    })
  })
})
