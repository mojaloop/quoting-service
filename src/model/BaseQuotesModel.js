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

const Metrics = require('@mojaloop/central-services-metrics')
const EventSdk = require('@mojaloop/event-sdk')
const ErrorHandler = require('@mojaloop/central-services-error-handling')
const { Enum, Util } = require('@mojaloop/central-services-shared')
const { API_TYPES, RESOURCES } = require('../constants')

/** Case-insensitive header lookup; `name` must be lowercase. */
const getHeaderValue = (headers, name) => {
  const key = Object.keys(headers || {}).find(k => k.toLowerCase() === name)
  return key === undefined ? undefined : headers[key]
}

/**
 * @typedef {Object} QuotesDeps
 * @prop {Object} db
 * @prop {Object} proxyClient
 * @prop {string} requestId
 * @prop {Object} envConfig
 * @prop {Object} log
 * @prop {JwsSignerFactory} jwsSignerFactory
 * @prop {Object} libUtil
 * @prop {RulesEngine} rulesEngine
 * @prop {Array<Rule>} rules
 */

class BaseQuotesModel {
  /** @type {Array<Rule>} */
  #rules = []

  /** @param {QuotesDeps} deps - The dependencies required by the class instance. */
  constructor (deps) {
    this.db = deps.db
    this.proxyClient = deps.proxyClient
    this.requestId = deps.requestId
    this.envConfig = deps.envConfig
    this.log = deps.log.child({
      component: this.constructor.name,
      requestId: deps.requestId
    })
    this.jwsSignerFactory = deps.jwsSignerFactory
    this.libUtil = deps.libUtil
    this.rulesEngine = deps.rulesEngine
    this.#rules = Array.isArray(deps.rules) ? deps.rules : []
    this.#initErrorCounter()
  }

  async executeRules (headers, quoteRequest, originalPayload, payer, payee, operation) {
    if (this.#rules.length === 0) {
      return await this.handleRuleEvents([], headers, quoteRequest, originalPayload)
    }

    const facts = {
      operation,
      payer,
      payee,
      payload: quoteRequest,
      headers
    }

    const { events } = await this.rulesEngine.run(this.#rules, facts)
    this.log.verbose('rulesEngine returned events: ', { events })

    return await this.handleRuleEvents(events, headers, quoteRequest, originalPayload)
  }

  async handleRuleEvents (events, headers, payload, originalPayload) {
    const quoteRequest = originalPayload || payload

    // At the time of writing, all events cause the "normal" flow of execution to be interrupted.
    // So we'll return false when there have been no events whatsoever.
    if (events.length === 0) {
      return { terminate: false, quoteRequest, headers }
    }

    const unhandledEvents = events.filter(ev => !(ev.type in this.rulesEngine.events))
    if (unhandledEvents.length > 0) {
      const errMessage = 'Unhandled event returned by rules engine'
      this.log.warn(errMessage, { unhandledEvents })
      throw new Error(errMessage)
    }

    const { INVALID_QUOTE_REQUEST, INTERCEPT_QUOTE } = this.rulesEngine.events

    const invalidQuoteRequestEvents = events.filter(ev => ev.type === INVALID_QUOTE_REQUEST)
    if (invalidQuoteRequestEvents.length > 0) {
      // Use the first event, ignore the others for now. This is ergonomically worse for someone
      // developing against this service, as they can't see all reasons their quote was invalid at
      // once. But is a valid solution in the short-term.
      const { FSPIOPError: code, message } = invalidQuoteRequestEvents[0].params
      // Will throw an internal server error if property doesn't exist
      throw ErrorHandler.CreateFSPIOPError(ErrorHandler.Enums.FSPIOPErrorCodes[code],
        message, null, headers['fspiop-source'])
    }

    const interceptQuoteEvents = events.filter(ev => ev.type === INTERCEPT_QUOTE)
    if (interceptQuoteEvents.length > 1) {
      throw new Error('Multiple intercept quote events received')
    }
    if (interceptQuoteEvents.length > 0) {
      // send the quote request to the recipient in the event
      const result = {
        terminate: false,
        quoteRequest,
        headers: {
          ...headers,
          'fspiop-destination': interceptQuoteEvents[0].params.rerouteToFsp
        }
      }
      // if additionalHeaders are present then add the additional non-standard headers (e.g. used by forex)
      // Note these headers are not part of the mojaloop specification
      if (interceptQuoteEvents[0].params.additionalHeaders) {
        result.headers = { ...result.headers, ...interceptQuoteEvents[0].params.additionalHeaders }
        result.additionalHeaders = interceptQuoteEvents[0].params.additionalHeaders
      }
      return result
    }
  }

  async fetchParticipantsInfo (source, destination, cache) {
    const { payer, payee } = await this.libUtil.fetchParticipantInfo(source, destination, cache, this.proxyClient)
    this.log.verbose('fetchParticipantsInfo is done:', { payer, payee, source, destination })
    return { payer, payee }
  }

  makeErrorCallbackHeaders ({ modifyHeaders, headers, fspiopSource, fspiopUri, resource = RESOURCES.quotes }) {
    const { envConfig } = this
    let fromSwitchHeaders
    // modify/set the headers only in case it is explicitly requested to do so
    // as this part needs to cover two different cases:
    // 1. (do not modify them) when the Switch needs to relay an error, e.g. from a DFSP to another
    // 2. (modify/set them) when the Switch needs to send errors that are originating in the Switch, e.g. to send an error back to the caller
    if (modifyHeaders === true) {
      // Should not forward 'fspiop-signature' header for switch generated messages
      delete headers['fspiop-signature']
      fromSwitchHeaders = Object.assign({}, headers, {
        'fspiop-destination': fspiopSource,
        'fspiop-source': envConfig.hubName,
        'fspiop-http-method': Enum.Http.RestMethods.PUT,
        'fspiop-uri': fspiopUri
      })
    } else {
      fromSwitchHeaders = Object.assign({}, headers)
    }

    // JWS Signer expects headers in lowercase
    let formattedHeaders
    if (envConfig.jws?.jwsSign && fromSwitchHeaders['fspiop-source'] === envConfig.jws.fspiopSourceToSign) {
      formattedHeaders = this.libUtil.generateRequestHeadersForJWS(fromSwitchHeaders, envConfig.protocolVersions, true, resource)
    } else {
      formattedHeaders = this.libUtil.generateRequestHeaders(fromSwitchHeaders, envConfig.protocolVersions, true, resource, null)
    }

    return formattedHeaders
  }

  /**
   * Returns a JWS signer when JWS signing is enabled and the message is switch-generated
   * (i.e. the 'fspiop-source' is the hub), otherwise undefined. It is handed to
   * central-services-shared sendRequest, which signs after transformHeaders. Do not pre-sign:
   * transformHeaders strips an existing fspiop-signature when the source is the hub.
   */
  getJwsSigner (headers) {
    const { jws } = this.envConfig
    if (jws?.jwsSign && getHeaderValue(headers, Enum.Http.Headers.FSPIOP.SOURCE) === jws.fspiopSourceToSign) {
      return this.jwsSignerFactory(jws.jwsSigningKey, this.log.child())
    }
    return undefined
  }

  /**
   * Returns the header-derived options to pass to central-services-shared sendRequest:
   * - source/destination: read case-insensitively, because callback headers are built either by
   *   generateRequestHeaders ('FSPIOP-Source') or generateRequestHeadersForJWS ('fspiop-source'),
   *   and sendRequest rejects a missing source.
   * - apiType/protocolVersions: when the source is the hub, transformHeaders rebuilds
   *   content-type/accept from these, so they must match how this service built the headers. The
   *   API type is decided per request (the handler process runs with the FSPIOP config even for ISO
   *   requests), and protocolVersions is mapped to the lowercase { content, accept } shape
   *   transformHeaders reads (this service stores it as { CONTENT: { DEFAULT }, ACCEPT: { DEFAULT } }).
   */
  getSendRequestHeaderOptions (headers) {
    const { CONTENT, ACCEPT } = this.envConfig.protocolVersions
    return {
      source: getHeaderValue(headers, Enum.Http.Headers.FSPIOP.SOURCE),
      destination: getHeaderValue(headers, Enum.Http.Headers.FSPIOP.DESTINATION),
      apiType: this.libUtil.isIso20022ApiRequest(headers) ? API_TYPES.iso20022 : API_TYPES.fspiop,
      protocolVersions: { content: CONTENT.DEFAULT, accept: ACCEPT.DEFAULT }
    }
  }

  /**
   * Sends an outbound FSPIOP/ISO request (forwarded request or callback) through
   * central-services-shared sendRequest (mojaloop/project#4444).
   * - JWS: the signer is passed in, so sendRequest signs AFTER transformHeaders (which strips a
   *   pre-added fspiop-signature when the source is the hub), instead of pre-signing. It is only
   *   created when the hub is the source; forwarded DFSP messages keep their own signature.
   * - span: not passed, because callers already inject span context and audit via
   *   injectSpanContext; passing it would emit a duplicate egress audit event.
   * - timeout: this service's HTTP_REQUEST_TIMEOUT_MS, rather than the shared library's own
   *   SHARED_HTTP_REQUEST_TIMEOUT_MS.
   * - errors: see withoutTransportDetails.
   * @param {{ url: string, method: string, headers: Object, data?: Object }} opts
   */
  async sendFspiopRequest (opts) {
    try {
      return await Util.Request.sendRequest({
        url: opts.url,
        headers: opts.headers,
        method: opts.method,
        payload: opts.data,
        jwsSigner: this.getJwsSigner(opts.headers),
        hubNameRegex: this.envConfig.hubNameRegex,
        axiosRequestOptionsOverride: { timeout: this.envConfig.httpRequestTimeoutMs },
        ...this.getSendRequestHeaderOptions(opts.headers)
      })
    } catch (err) {
      throw this.withoutTransportDetails(err)
    }
  }

  /**
   * When a request fails without an errorInformation in the response (4xx/5xx/network error),
   * sendRequest builds the FSPIOP error itself and attaches the destination URL, HTTP status and raw
   * response body as extensions. Those describe the other DFSP and must not reach a DFSP in an error
   * callback, so the error is rebuilt with only its code and description (sendRequest has already
   * logged the details). A 404 maps to CLIENT_ERROR (3000), not ID_NOT_FOUND (3200): it means the
   * endpoint path wasn't found, not the quote.
   * An error built from a downstream errorInformation has no cause, and is returned unchanged.
   */
  withoutTransportDetails (err) {
    if (!err?.apiErrorCode || !err.cause) return err
    const apiErrorCode = err.cause.response?.status === 404
      ? ErrorHandler.Enums.FSPIOPErrorCodes.CLIENT_ERROR
      : err.apiErrorCode
    return ErrorHandler.Factory.createFSPIOPError(apiErrorCode, err.message, err.cause, err.replyTo)
  }

  injectSpanContext (span, requestOpts, operationName, tags = {}) {
    requestOpts = span.injectContextToHttpRequest(requestOpts)
    const { data, ...rest } = requestOpts
    const operation = Enum.Tags.QueryTags.operation[operationName]

    const queryTags = Util.EventFramework.Tags.getQueryTags(
      Enum.Tags.QueryTags.serviceName.quotingServiceHandler,
      Enum.Tags.QueryTags.auditType.transactionFlow,
      Enum.Tags.QueryTags.contentType.httpRequest,
      operation,
      {
        httpMethod: requestOpts.method,
        httpUrl: requestOpts.url,
        ...tags
      }
    )
    this.log.debug('injectSpanContext queryTags:', { operation, queryTags })
    span.setTags(queryTags)
    span.audit({ ...rest, payload: data }, EventSdk.AuditEventAction.egress)

    return requestOpts
  }

  #initErrorCounter () {
    try {
      if (!this.envConfig.instrumentationMetricsDisabled) {
        this.errorCounter = Metrics.getCounter('errorCount')
      }
    } catch (err) {
      this.log.error(`error initializing metrics in ${this.constructor.name}: `, err)
    }
  }
}

module.exports = BaseQuotesModel
