module.exports = {
  // Add a to-do comment (in CAPS) indicating the reason for each rejected dependency upgrade added to this list, and what should be done to resolve it (i.e. handle it through a story, etc).
  reject: [
    "eslint",
    "jest", // jest 30 is released but libraries that work with jest have not been updated to support it yet.
    // @mojaloop/event-sdk 14.8.5 and later load their TypeScript source (src/index.ts), which requires the
    // ESM-only serialize-error 13; Jest 29 and 30.5.2 both refuse it and 31 of 34 unit test suites fail
    // (re-tested 2026-12-04 with 14.8.8).
    // TODO: REMOVE THIS REJECT ENTRY ONCE AN event-sdk RELEASE LOADS UNDER JEST.
    "@mojaloop/event-sdk",
    // commander 15.x is a major release; deferring to a dedicated dependency-update pass so this
    // security-focused PR stays scoped. Handle the major bump and its CLI arg-parsing changes separately.
    "commander",
    // @mojaloop/ml-schema-transformer-lib 2.10.2 moves to @apidevtools/swagger-parser 13.1.0, whose
    // @apidevtools/json-schema-ref-parser 16.x is ESM-only; Jest cannot load it and 24 unit test suites fail.
    // TODO: REMOVE THIS REJECT ENTRY ONCE THE TRANSFORMER LIB SHIPS A CJS-LOADABLE BUILD OR JEST IS SET UP FOR ESM.
    "@mojaloop/ml-schema-transformer-lib"
  ]
}
