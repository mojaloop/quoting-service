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
 * Eugen Klymniuk <eugen.klymniuk@infitx.com>

 --------------
 ******/

const { randomUUID } = require('node:crypto')
const Metrics = require('@mojaloop/central-services-metrics')
const { Util } = require('@mojaloop/central-services-shared')
const { API_TYPES } = require('#src/constants')

const BaseQuotesModel = require('#src/model/BaseQuotesModel')
const { createDeps } = require('#src/model/deps')
const { fxQuoteMocks } = require('#test/mocks')

describe('BaseQuotesModel Tests -->', () => {
  let deps
  let db
  let proxyClient
  let requestId

  beforeEach(() => {
    db = fxQuoteMocks.db()
    proxyClient = fxQuoteMocks.proxyClient()
    requestId = randomUUID()
    deps = createDeps({ db, proxyClient, requestId })
  })

  test('should catch and log error if Metrics.getCounter fails', async () => {
    const error = new Error('Metrics Error')
    jest.spyOn(Metrics, 'getCounter').mockImplementation(() => { throw error })
    const logErrorSpy = jest.spyOn(deps.log.mlLogger, 'error')
    const model = new BaseQuotesModel(deps)

    expect(model).toBeInstanceOf(BaseQuotesModel)
    const [errMessage, meta] = logErrorSpy.mock.lastCall
    expect(errMessage).toBe('error initializing metrics in BaseQuotesModel: ')
    expect(meta.stack).toBe(error.stack)
  })

  describe('sendFspiopRequest', () => {
    const makeOpts = (fspiopSource) => ({
      method: 'PUT',
      url: 'http://localhost:8444/payeefsp/quotes/q1/error',
      data: { errorInformation: { errorCode: '3100' } },
      headers: { 'fspiop-source': fspiopSource, 'fspiop-destination': 'payeefsp' }
    })

    afterEach(() => {
      jest.restoreAllMocks()
    })

    test('should map the request options onto sendRequest params, without a span', async () => {
      const model = new BaseQuotesModel(deps)
      const opts = makeOpts('payerfsp')
      jest.spyOn(Util.Request, 'sendRequest').mockResolvedValue({ status: 200 })

      await expect(model.sendFspiopRequest(opts)).resolves.toEqual({ status: 200 })

      const [args] = Util.Request.sendRequest.mock.calls[0]
      expect(args).toEqual({
        url: opts.url,
        method: opts.method,
        headers: opts.headers,
        payload: opts.data,
        jwsSigner: undefined,
        hubNameRegex: model.envConfig.hubNameRegex,
        axiosRequestOptionsOverride: { timeout: model.envConfig.httpRequestTimeoutMs },
        ...model.getSendRequestHeaderOptions(opts.headers)
      })
      expect(args).not.toHaveProperty('span')
    })

    test('should use this service\'s HTTP request timeout, not the shared library default', async () => {
      const model = new BaseQuotesModel(deps)
      model.envConfig.httpRequestTimeoutMs = 1234
      jest.spyOn(Util.Request, 'sendRequest').mockResolvedValue({ status: 200 })

      await model.sendFspiopRequest(makeOpts('payerfsp'))

      expect(Util.Request.sendRequest.mock.calls[0][0].axiosRequestOptionsOverride).toEqual({ timeout: 1234 })
    })

    test('should send a GET without a payload', async () => {
      const model = new BaseQuotesModel(deps)
      jest.spyOn(Util.Request, 'sendRequest').mockResolvedValue({ status: 202 })
      const { data, ...getOpts } = { ...makeOpts('payerfsp'), method: 'GET' }

      await model.sendFspiopRequest(getOpts)

      const [args] = Util.Request.sendRequest.mock.calls[0]
      expect(args.method).toBe('GET')
      expect(args.payload).toBeUndefined()
    })

    test.each([
      ['should pass a jwsSigner when JWS signing is on and the source is the hub', true, true],
      ['should not pass a jwsSigner when JWS signing is off', false, true],
      ['should not pass a jwsSigner when the source is not the hub', true, false]
    ])('%s', async (_, jwsSign, isHubSource) => {
      const model = new BaseQuotesModel(deps)
      model.envConfig.jws = { ...model.envConfig.jws, jwsSign, fspiopSourceToSign: model.envConfig.hubName }
      const signer = { getSignature: jest.fn() }
      model.jwsSignerFactory = jest.fn(() => signer)
      jest.spyOn(Util.Request, 'sendRequest').mockResolvedValue({ status: 200 })

      await model.sendFspiopRequest(makeOpts(isHubSource ? model.envConfig.hubName : 'payerfsp'))

      const [args] = Util.Request.sendRequest.mock.calls[0]
      expect(args.jwsSigner).toBe(jwsSign && isHubSource ? signer : undefined)
    })

    test('should propagate errors from sendRequest', async () => {
      const model = new BaseQuotesModel(deps)
      const error = new Error('network error')
      jest.spyOn(Util.Request, 'sendRequest').mockRejectedValue(error)

      await expect(model.sendFspiopRequest(makeOpts('payerfsp'))).rejects.toBe(error)
    })
  })

  describe('getSendRequestHeaderOptions', () => {
    // Headers as this service builds them for a hub-sourced callback (see lib/util applyResourceVersionHeaders)
    const makeHubHeaders = (model, isIso) => ({
      'content-type': `application/vnd.interoperability${isIso ? '.iso20022' : ''}.quotes+json;version=${model.envConfig.protocolVersions.CONTENT.DEFAULT}`,
      'fspiop-source': model.envConfig.hubName,
      'fspiop-destination': 'payeefsp',
      date: new Date().toUTCString()
    })

    test('should decide the API type per request and map protocolVersions to the lowercase shape', () => {
      const model = new BaseQuotesModel(deps)
      const { CONTENT, ACCEPT } = model.envConfig.protocolVersions

      expect(model.getSendRequestHeaderOptions(makeHubHeaders(model, true))).toEqual({
        source: model.envConfig.hubName,
        destination: 'payeefsp',
        apiType: API_TYPES.iso20022,
        protocolVersions: { content: CONTENT.DEFAULT, accept: ACCEPT.DEFAULT }
      })
      expect(model.getSendRequestHeaderOptions(makeHubHeaders(model, false)).apiType).toBe(API_TYPES.fspiop)
    })

    // generateRequestHeaders builds capitalised keys ('FSPIOP-Source'), generateRequestHeadersForJWS
    // lowercase ones; sendRequest throws if source is missing, so both must be read.
    test('should read source and destination case-insensitively', () => {
      const model = new BaseQuotesModel(deps)

      expect(model.getSendRequestHeaderOptions({ 'FSPIOP-Source': 'payerfsp', 'FSPIOP-Destination': 'payeefsp' }))
        .toMatchObject({ source: 'payerfsp', destination: 'payeefsp' })
      expect(model.getSendRequestHeaderOptions({})).toMatchObject({ source: undefined, destination: undefined })
    })

    // Contract test against the real central-services-shared transformHeaders, which sendRequest
    // applies before sending: for a hub-sourced callback it rebuilds content-type from these options,
    // so the header this service built must come out unchanged (ISO requests must stay ISO).
    test.each([
      ['ISO 20022', true],
      ['FSPIOP', false]
    ])('should keep the %s content-type unchanged through sendRequest header transformation', (_, isIso) => {
      const model = new BaseQuotesModel(deps)
      const headers = makeHubHeaders(model, isIso)

      const transformed = Util.Headers.transformHeaders(headers, {
        httpMethod: 'PUT',
        sourceFsp: headers['fspiop-source'],
        destinationFsp: headers['fspiop-destination'],
        hubNameRegex: model.envConfig.hubNameRegex,
        ...model.getSendRequestHeaderOptions(headers)
      })

      expect(transformed['content-type']).toBe(headers['content-type'])
    })
  })
})
