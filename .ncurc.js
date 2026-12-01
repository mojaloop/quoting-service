module.exports = {
  // Add a to-do comment (in CAPS) indicating the reason for each rejected dependency upgrade added to this list, and what should be done to resolve it (i.e. handle it through a story, etc).
  reject: [
    "eslint",
    "jest", // jest 30 is released but libraries that work with jest have not been updated to support it yet.
    // @mojaloop/event-sdk 14.8.5 is a broken publish: its dist exists but requiring it executes the raw
    // TypeScript src/Span.ts ("Cannot use import statement outside a module"), which breaks 30 unit test
    // suites via @mojaloop/central-services-shared. Held at 14.8.4 until a fixed release is published.
    // TODO: review by 2026-10-21 - re-run `npm run dep:check` against the latest event-sdk release; if a
    // working publish exists by then, remove this reject entry and bump the dependency.
    "@mojaloop/event-sdk",
    // commander 15.x is a major release; deferring to a dedicated dependency-update pass so this
    // security-focused PR stays scoped. Handle the major bump and its CLI arg-parsing changes separately.
    "commander",
    // @mojaloop/central-services-logger 12.0.0 cannot be installed yet: @mojaloop/central-services-shared
    // 19.0.0 (the latest release) still declares a peer of logger 11.x.x, so npm install fails with ERESOLVE.
    // TODO: REMOVE THIS REJECT ENTRY AND BUMP THE LOGGER ONCE A central-services-shared RELEASE ACCEPTS LOGGER 12.
    "@mojaloop/central-services-logger",
    // @mojaloop/ml-schema-transformer-lib 2.10.2 moves to @apidevtools/swagger-parser 13.1.0, whose
    // @apidevtools/json-schema-ref-parser 16.x is ESM-only; Jest cannot load it and 24 unit test suites fail.
    // TODO: REMOVE THIS REJECT ENTRY ONCE THE TRANSFORMER LIB SHIPS A CJS-LOADABLE BUILD OR JEST IS SET UP FOR ESM.
    "@mojaloop/ml-schema-transformer-lib",
    // @mojaloop/central-services-shared 20.x and @mojaloop/central-services-stream 12.x move the process
    // exit from the libraries to the service: stream 12 drops its Kafka exit hooks and shared 20 adds
    // Util.startingProcess to replace them (and raises the logger peer to 12.x). Bumping without adopting
    // Util.startingProcess here would leave the Kafka clients with no exit handling.
    // TODO: ADOPT Util.startingProcess (REPLACING src/lib/startingProcess.js) AND REMOVE THESE TWO ENTRIES
    // AS PART OF mojaloop/project#4604 STEP 4 ("SERVICES MOVE TO startingProcess").
    "@mojaloop/central-services-shared",
    "@mojaloop/central-services-stream"
  ]
}
