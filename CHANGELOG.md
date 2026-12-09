# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [17.15.4](https://github.com/mojaloop/quoting-service/compare/v17.15.3...v17.15.4) (2026-12-09)


### Chore

* address SonarCloud S930 in the docker wait script ([#474](https://github.com/mojaloop/quoting-service/issues/474)) ([ec9d5eb](https://github.com/mojaloop/quoting-service/commit/ec9d5ebf19e53cb7443975e218f6bb53dc85d094)), closes [mojaloop/project#4536](https://github.com/mojaloop/project/issues/4536)
* **sbom:** update sbom [skip ci] ([59a4849](https://github.com/mojaloop/quoting-service/commit/59a4849f11d56a0f9193a9112834a22f8a13c924))

### [17.15.3](https://github.com/mojaloop/quoting-service/compare/v17.15.2...v17.15.3) (2026-12-09)


### Chore

* **sbom:** update sbom [skip ci] ([3511c6a](https://github.com/mojaloop/quoting-service/commit/3511c6a5171685dad5725cad469d42b24993c683))


### Refactors

* **quotes:** use central-services-shared sendRequest for forwarded requests ([#494](https://github.com/mojaloop/quoting-service/issues/494)) ([eea4376](https://github.com/mojaloop/quoting-service/commit/eea437622d6fe8faf4f8b438a6261261bc867bb5)), closes [mojaloop/project#4444](https://github.com/mojaloop/project/issues/4444) [#479](https://github.com/mojaloop/quoting-service/issues/479) [#493](https://github.com/mojaloop/quoting-service/issues/493)

### [17.15.2](https://github.com/mojaloop/quoting-service/compare/v17.15.1...v17.15.2) (2026-12-08)


### Chore

* **sbom:** update sbom [skip ci] ([38213d0](https://github.com/mojaloop/quoting-service/commit/38213d02fa7cbc99ea7c40f68cfb63a8eeca17fa))


### Refactors

* **quotes:** use central-services-shared sendRequest in fxQuotes and bulkQuotes error callbacks ([#493](https://github.com/mojaloop/quoting-service/issues/493)) ([1040f4b](https://github.com/mojaloop/quoting-service/commit/1040f4bef7e21aac7fed8b0204d3ab006b47112d)), closes [mojaloop/project#4444](https://github.com/mojaloop/project/issues/4444) [#479](https://github.com/mojaloop/quoting-service/issues/479) [#479](https://github.com/mojaloop/quoting-service/issues/479)
* **quotes:** use central-services-shared sendRequest in sendErrorCallback ([#479](https://github.com/mojaloop/quoting-service/issues/479)) ([7364153](https://github.com/mojaloop/quoting-service/commit/736415394aef3ad94ad0208efbfff7d2462bdf2d)), closes [mojaloop/project#4444](https://github.com/mojaloop/project/issues/4444)

### [17.15.1](https://github.com/mojaloop/quoting-service/compare/v17.15.0...v17.15.1) (2026-11-23)


### Bug Fixes

* restore dev dependencies pruned from package-lock.json ([#475](https://github.com/mojaloop/quoting-service/issues/475)) ([8076196](https://github.com/mojaloop/quoting-service/commit/80761965f76685f78ab4bbe9f624bb6de685e1f5)), closes [mojaloop/ci-config-orb-build#88](https://github.com/mojaloop/ci-config-orb-build/issues/88) [ci-config-orb-build#84](https://github.com/mojaloop/ci-config-orb-build/issues/84) [#85](https://github.com/mojaloop/quoting-service/issues/85) [mojaloop/project#4546](https://github.com/mojaloop/project/issues/4546)


### Chore

* **sbom:** update sbom [skip ci] ([8bc0f88](https://github.com/mojaloop/quoting-service/commit/8bc0f889208924177ef5502bda9e6b5f93ba6027))
* update dependencies and adopt central-services-error-handling 13.2.0 ([#480](https://github.com/mojaloop/quoting-service/issues/480)) ([bb33a89](https://github.com/mojaloop/quoting-service/commit/bb33a899558e998d2f6556aea8b5d5d78d90eb2c))

## [17.15.0](https://github.com/mojaloop/quoting-service/compare/v17.14.5...v17.15.0) (2026-08-24)


### Features

* validate   ([ef2652e](https://github.com/mojaloop/quoting-service/commit/ef2652e1637f5bf2387065b19874ac45a7c32fb0)), closes [#470](https://github.com/mojaloop/quoting-service/issues/470)


### Bug Fixes

* properly handle HTTP 4xx errors instead of wrapping as 503 ([#468](https://github.com/mojaloop/quoting-service/issues/468)) ([43aaea2](https://github.com/mojaloop/quoting-service/commit/43aaea22e13f84d1589ae1a459211b115c62081c))


### Chore

* remediate dependency vulnerabilities and update deps ([#472](https://github.com/mojaloop/quoting-service/issues/472)) ([cfff33c](https://github.com/mojaloop/quoting-service/commit/cfff33cb04df6e9dd78ddb9e38d6b3c5fac89225))
* **sbom:** update sbom [skip ci] ([f3db78b](https://github.com/mojaloop/quoting-service/commit/f3db78b494b9d34812bb47a2731d3b0890cb678b))

### [17.14.5](https://github.com/mojaloop/quoting-service/compare/v17.14.4...v17.14.5) (2026-03-25)


### Chore

* add private:true to prevent npm publish ([#4384](https://github.com/mojaloop/quoting-service/issues/4384)) ([#465](https://github.com/mojaloop/quoting-service/issues/465)) ([ee52d8a](https://github.com/mojaloop/quoting-service/commit/ee52d8a3b89c609d073526be4269607810d677fa))
* **sbom:** update sbom [skip ci] ([040e814](https://github.com/mojaloop/quoting-service/commit/040e81461a9c99fc9813363ecb39b2aaeacaa057))

### [17.14.4](https://github.com/mojaloop/quoting-service/compare/v17.14.3...v17.14.4) (2026-02-26)


### Chore

* maintenance updates ([#460](https://github.com/mojaloop/quoting-service/issues/460)) ([1044886](https://github.com/mojaloop/quoting-service/commit/104488692f78eecde78c1baf49a3928741a8cd2f))
* **sbom:** update sbom [skip ci] ([038c151](https://github.com/mojaloop/quoting-service/commit/038c151a84c2b7050526c175e1991cb4071ed428))

### [17.14.3](https://github.com/mojaloop/quoting-service/compare/v17.14.2...v17.14.3) (2026-02-12)


### Chore

* **sbom:** update sbom [skip ci] ([525434a](https://github.com/mojaloop/quoting-service/commit/525434a14d228e927a69ea4c5678b4fabadce246))
* update dependencies and apply security patches ([#455](https://github.com/mojaloop/quoting-service/issues/455)) ([3c1b83b](https://github.com/mojaloop/quoting-service/commit/3c1b83b2ee8fdd3177ec1e6f44d929393c66174d)), closes [#1238](https://github.com/mojaloop/quoting-service/issues/1238)

### [17.14.2](https://github.com/mojaloop/quoting-service/compare/v17.14.1...v17.14.2) (2026-02-05)


### Bug Fixes

* fix quoteParty party name mapping ([#452](https://github.com/mojaloop/quoting-service/issues/452)) ([a0ac28e](https://github.com/mojaloop/quoting-service/commit/a0ac28e4e758ef72de6a4018f5ef68161844bf70))


### Chore

* **sbom:** update sbom [skip ci] ([d54fb98](https://github.com/mojaloop/quoting-service/commit/d54fb98872b2f49abf1ed857fd60ed14d5272a70))

### [17.14.1](https://github.com/mojaloop/quoting-service/compare/v17.14.0...v17.14.1) (2026-02-03)


### Chore

* bump dep ([#451](https://github.com/mojaloop/quoting-service/issues/451)) ([f9456ea](https://github.com/mojaloop/quoting-service/commit/f9456ea95c754fc5d2d646770d9f03e62720a8ef))
* **sbom:** update sbom [skip ci] ([bdecbc3](https://github.com/mojaloop/quoting-service/commit/bdecbc3acf0f9da0fb3a374fea38fa74e7ea4bcf))

## [17.14.0](https://github.com/mojaloop/quoting-service/compare/v17.13.11...v17.14.0) (2026-01-29)


### Features

* **csi-2030:** updated central-service-shared ([#447](https://github.com/mojaloop/quoting-service/issues/447)) ([4d1e80c](https://github.com/mojaloop/quoting-service/commit/4d1e80ce65acda1b3bd4bb42504c8f62cd63f477))


### Chore

* **sbom:** update sbom [skip ci] ([123981a](https://github.com/mojaloop/quoting-service/commit/123981aa28a9d5bafdd1f178ad47ea0fcd9ba272))
* update audit ([#450](https://github.com/mojaloop/quoting-service/issues/450)) ([f1d3fc9](https://github.com/mojaloop/quoting-service/commit/f1d3fc92e8385cc4a153e5faa2903af684dac063))

### [17.13.11](https://github.com/mojaloop/quoting-service/compare/v17.13.10...v17.13.11) (2026-01-16)


### Chore

* maintenance updates ([#446](https://github.com/mojaloop/quoting-service/issues/446)) ([b7f882a](https://github.com/mojaloop/quoting-service/commit/b7f882aa2a8acb76ec7f265d18d9375634d4b788))
* **sbom:** update sbom [skip ci] ([9b7b64e](https://github.com/mojaloop/quoting-service/commit/9b7b64ef9fe7d86644fe69d737cda60efdf23e24))

### [17.13.10](https://github.com/mojaloop/quoting-service/compare/v17.13.9...v17.13.10) (2026-01-07)


### Chore

* **sbom:** update sbom [skip ci] ([4cc9508](https://github.com/mojaloop/quoting-service/commit/4cc9508eac1d7ecef567abce9ee1b8f2137cdade))
* update deps ([#443](https://github.com/mojaloop/quoting-service/issues/443)) ([598b345](https://github.com/mojaloop/quoting-service/commit/598b34577c5c2ae7f904dd708141a35171600cd7))

### [17.13.9](https://github.com/mojaloop/quoting-service/compare/v17.13.8...v17.13.9) (2026-01-04)


### Bug Fixes

* handle subtype mapping ([#440](https://github.com/mojaloop/quoting-service/issues/440)) ([c33b4c1](https://github.com/mojaloop/quoting-service/commit/c33b4c1da82ef78ea51a73d53d044153f89aecbc))


### Chore

* **sbom:** update sbom [skip ci] ([7cc51a8](https://github.com/mojaloop/quoting-service/commit/7cc51a8847f3f8e12691e2895065f34463ea5f7f))

### [17.13.8](https://github.com/mojaloop/quoting-service/compare/v17.13.7...v17.13.8) (2025-11-04)


### Bug Fixes

* circular dependency in http ([#437](https://github.com/mojaloop/quoting-service/issues/437)) ([d81b951](https://github.com/mojaloop/quoting-service/commit/d81b9518846f24c4e4f9ddedd1ee9c8493c1fe13))


### Chore

* **sbom:** update sbom [skip ci] ([04aa94b](https://github.com/mojaloop/quoting-service/commit/04aa94b506274bd4a4bf243a43b5353b5c90d11d))

### [17.13.7](https://github.com/mojaloop/quoting-service/compare/v17.13.6...v17.13.7) (2025-10-31)


### Chore

* **sbom:** update sbom [skip ci] ([60ff730](https://github.com/mojaloop/quoting-service/commit/60ff7300a80985b763a2b7a7678887e269aa4ac9))


### Refactors

* update requests with http timeout ([#436](https://github.com/mojaloop/quoting-service/issues/436)) ([8d3efee](https://github.com/mojaloop/quoting-service/commit/8d3efee4e119545d814fc975a2982e012a56cd65))

### [17.13.6](https://github.com/mojaloop/quoting-service/compare/v17.13.5...v17.13.6) (2025-10-06)


### Chore

* bump deps ([#435](https://github.com/mojaloop/quoting-service/issues/435)) ([d8ab43c](https://github.com/mojaloop/quoting-service/commit/d8ab43c4243234d7b4642e9866c670f49fea574f))
* **sbom:** update sbom [skip ci] ([63884dd](https://github.com/mojaloop/quoting-service/commit/63884dd1c44dd2d9faa02f537786c4333e946a75))

### [17.13.5](https://github.com/mojaloop/quoting-service/compare/v17.13.4...v17.13.5) (2025-09-10)


### Chore

* bump metrics for app critical metrics ([#430](https://github.com/mojaloop/quoting-service/issues/430)) ([fe92065](https://github.com/mojaloop/quoting-service/commit/fe92065730b0661bae435ed1265ce5fadcf912fc))
* **sbom:** update sbom [skip ci] ([22249ac](https://github.com/mojaloop/quoting-service/commit/22249ac12c270aaadb125520f3ec501850cf9802))

### [17.13.4](https://github.com/mojaloop/quoting-service/compare/v17.13.3...v17.13.4) (2025-09-08)


### Chore

* bump metrics for app critical metrics ([#429](https://github.com/mojaloop/quoting-service/issues/429)) ([664c6d2](https://github.com/mojaloop/quoting-service/commit/664c6d2bd879e93c4678b55b0302afd9457e4143))
* **sbom:** update sbom [skip ci] ([ff08330](https://github.com/mojaloop/quoting-service/commit/ff0833060dea601098b469d733f0421cb93c42b7))

### [17.13.3](https://github.com/mojaloop/quoting-service/compare/v17.13.2...v17.13.3) (2025-09-05)


### Bug Fixes

* rules engine regression ([#428](https://github.com/mojaloop/quoting-service/issues/428)) ([20c94f5](https://github.com/mojaloop/quoting-service/commit/20c94f5040f13fe50721179f9f27531f1a97360d))


### Chore

* **sbom:** update sbom [skip ci] ([b32df35](https://github.com/mojaloop/quoting-service/commit/b32df3588cee53898075f2a7029461e2054ce966))

### [17.13.2](https://github.com/mojaloop/quoting-service/compare/v17.13.1...v17.13.2) (2025-09-04)


### Bug Fixes

* issue 4198 by using the latest CS-Shared version ([#427](https://github.com/mojaloop/quoting-service/issues/427)) ([e965180](https://github.com/mojaloop/quoting-service/commit/e965180dd619159900fa5219459ea28d64ddc15f))


### Chore

* **sbom:** update sbom [skip ci] ([ed7fb3d](https://github.com/mojaloop/quoting-service/commit/ed7fb3d80d50e509fafe6be21031efd558898c14))

### [17.13.1](https://github.com/mojaloop/quoting-service/compare/v17.13.0...v17.13.1) (2025-09-03)


### Bug Fixes

* improve logging ([#426](https://github.com/mojaloop/quoting-service/issues/426)) ([84ea730](https://github.com/mojaloop/quoting-service/commit/84ea730d5bd186ea89fb570eeff7f28bee17dd18))


### Chore

* **sbom:** update sbom [skip ci] ([834ab15](https://github.com/mojaloop/quoting-service/commit/834ab15754ea7173e35cfa6c09bcd2a7c71e5e5c))

## [17.13.0](https://github.com/mojaloop/quoting-service/compare/v17.12.1...v17.13.0) (2025-08-26)


### Bug Fixes

* **csi-1676:** removed unneeded info from logs ([#424](https://github.com/mojaloop/quoting-service/issues/424)) ([798717c](https://github.com/mojaloop/quoting-service/commit/798717c244adc25305f143e0ebfd4be6bf07bb84))


### Chore

* **sbom:** update sbom [skip ci] ([38b45d0](https://github.com/mojaloop/quoting-service/commit/38b45d0d502bbf143f351f027dbfcf4f389089b5))

### [17.12.1](https://github.com/mojaloop/quoting-service/compare/v17.12.0...v17.12.1) (2025-07-25)


### Chore

* fix vuls and update deps ([#423](https://github.com/mojaloop/quoting-service/issues/423)) ([ccf485a](https://github.com/mojaloop/quoting-service/commit/ccf485ab6e44133f837ef1fe8e7108c3fecd369a))
* **sbom:** update sbom [skip ci] ([9efa253](https://github.com/mojaloop/quoting-service/commit/9efa2537d4716eecb5e9e2843eb88dd0729cec6c))

## [17.12.0](https://github.com/mojaloop/quoting-service/compare/v17.10.5...v17.12.0) (2025-07-17)


### Features

* added additional db options ([#417](https://github.com/mojaloop/quoting-service/issues/417)) ([0089f20](https://github.com/mojaloop/quoting-service/commit/0089f20912c020c1fedbafc7fd803d852a42cc91))


### Chore

* add initial sbom ([#418](https://github.com/mojaloop/quoting-service/issues/418)) ([a86e9f5](https://github.com/mojaloop/quoting-service/commit/a86e9f520c783b0e43aca991795059d1a2549f6d))
* version bump ([#419](https://github.com/mojaloop/quoting-service/issues/419)) ([c600c7f](https://github.com/mojaloop/quoting-service/commit/c600c7f2c45a3896d79a62fcccea4dcf2333f9c7))

### [17.10.5](https://github.com/mojaloop/quoting-service/compare/v17.10.4...v17.10.5) (2025-07-13)


### Chore

* switch to mysql2 client and fix tests ([#416](https://github.com/mojaloop/quoting-service/issues/416)) ([3512aeb](https://github.com/mojaloop/quoting-service/commit/3512aebd2738dee950942307d97927ebe05abb2c))

### [17.10.4](https://github.com/mojaloop/quoting-service/compare/v17.10.3...v17.10.4) (2025-07-11)


### Chore

* bump deps ([#415](https://github.com/mojaloop/quoting-service/issues/415)) ([c840661](https://github.com/mojaloop/quoting-service/commit/c840661aba640e194b6688ae0318aa601253bf01))

### [17.10.3](https://github.com/mojaloop/quoting-service/compare/v17.10.2...v17.10.3) (2025-07-08)


### Bug Fixes

* fix health endpoint of qs in handler mode ([#414](https://github.com/mojaloop/quoting-service/issues/414)) ([856111b](https://github.com/mojaloop/quoting-service/commit/856111bbd4404c4cb02e1955977a0b0216a3a26f))

### [17.10.2](https://github.com/mojaloop/quoting-service/compare/v17.10.1...v17.10.2) (2025-06-17)


### Chore

* bump deps for rdkafka ([#413](https://github.com/mojaloop/quoting-service/issues/413)) ([20852ed](https://github.com/mojaloop/quoting-service/commit/20852edb745c52cd4cb3374207d8efb770116c42))

### [17.10.1](https://github.com/mojaloop/quoting-service/compare/v17.10.0...v17.10.1) (2025-06-06)


### Bug Fixes

* added stopfn ([#411](https://github.com/mojaloop/quoting-service/issues/411)) ([3ee6d24](https://github.com/mojaloop/quoting-service/commit/3ee6d24b8a9938fd6e4eecb1d5cd27ae78a5a104))

## [17.10.0](https://github.com/mojaloop/quoting-service/compare/v17.9.0...v17.10.0) (2025-05-30)


### Features

* bump up the node version to v22.15.1 and fix dangling test ([#410](https://github.com/mojaloop/quoting-service/issues/410)) ([262100e](https://github.com/mojaloop/quoting-service/commit/262100e8df71cea66a27291cb2940d106b03ed88))

## [17.9.0](https://github.com/mojaloop/quoting-service/compare/v17.8.0...v17.9.0) (2025-04-15)


### Features

* **csi-1348:** use updated AxiosHttpRequester ([#409](https://github.com/mojaloop/quoting-service/issues/409)) ([1e7683a](https://github.com/mojaloop/quoting-service/commit/1e7683a15fbdfe4cd7ce7e6042fc4a5a49425bb6))

## [17.8.0](https://github.com/mojaloop/quoting-service/compare/v17.7.2...v17.8.0) (2025-04-10)


### Features

* **csi-422:** improved logging;  added BaseQuotesModel ([#407](https://github.com/mojaloop/quoting-service/issues/407)) ([999c204](https://github.com/mojaloop/quoting-service/commit/999c2047a97c7194cc5422232ff14bfb566ac4be))

### [17.7.2](https://github.com/mojaloop/quoting-service/compare/v17.7.1...v17.7.2) (2025-04-10)


### Bug Fixes

* preserve trace context during batch handling ([#408](https://github.com/mojaloop/quoting-service/issues/408)) ([44dab8f](https://github.com/mojaloop/quoting-service/commit/44dab8f6c61d5acbe01e6c2e7abcea34a64be33c))

### [17.7.1](https://github.com/mojaloop/quoting-service/compare/v17.7.0...v17.7.1) (2025-03-27)


### Chore

* **csi-1321:** update deps ([#403](https://github.com/mojaloop/quoting-service/issues/403)) ([a81ef20](https://github.com/mojaloop/quoting-service/commit/a81ef20f776e45211f87d09ccddb000b1ee458b3))

## [17.7.0](https://github.com/mojaloop/quoting-service/compare/v17.6.0...v17.7.0) (2025-03-26)


### Features

* update dependencies to latest versions ([#404](https://github.com/mojaloop/quoting-service/issues/404)) ([80e1966](https://github.com/mojaloop/quoting-service/commit/80e19662f08a2ab1c5fd9cb266a7f4629536133b))

## [17.6.0](https://github.com/mojaloop/quoting-service/compare/v17.5.0...v17.6.0) (2025-03-18)


### Features

* rethrow with context ([#402](https://github.com/mojaloop/quoting-service/issues/402)) ([28a9537](https://github.com/mojaloop/quoting-service/commit/28a95379248d5943c4e6f86726b2d2ade06412fa))

## [17.5.0](https://github.com/mojaloop/quoting-service/compare/v17.4.0...v17.5.0) (2025-03-14)


### Features

* add config option to self heal fxp proxy mappings ([#401](https://github.com/mojaloop/quoting-service/issues/401)) ([d03744e](https://github.com/mojaloop/quoting-service/commit/d03744ebd7b0d031a1c86eef72333ee40841d952))

## [17.4.0](https://github.com/mojaloop/quoting-service/compare/v17.3.1...v17.4.0) (2025-03-07)


### Features

* **csi-1252:** updated central-services-shared to log request error details  ([#400](https://github.com/mojaloop/quoting-service/issues/400)) ([3402778](https://github.com/mojaloop/quoting-service/commit/3402778f666e9b62661b90e2322d1db46b28d452))

### [17.3.1](https://github.com/mojaloop/quoting-service/compare/v17.3.0...v17.3.1) (2025-03-06)


### Build System

* configure grype image scanning ([#398](https://github.com/mojaloop/quoting-service/issues/398)) ([be0c5f2](https://github.com/mojaloop/quoting-service/commit/be0c5f25827256d9636a20bd2604be391637e38b))

## [17.3.0](https://github.com/mojaloop/quoting-service/compare/v17.2.1...v17.3.0) (2025-03-03)


### Features

* align audit messages ([#397](https://github.com/mojaloop/quoting-service/issues/397)) ([3f7c1d2](https://github.com/mojaloop/quoting-service/commit/3f7c1d276db97be043794f661e9b1430e706e5e9))

### [17.2.1](https://github.com/mojaloop/quoting-service/compare/v17.2.0...v17.2.1) (2025-02-25)


### Chore

* maintenance updates ([#396](https://github.com/mojaloop/quoting-service/issues/396)) ([455e90b](https://github.com/mojaloop/quoting-service/commit/455e90ba38970b61535140f08d225875e68ee23c))

## [17.2.0](https://github.com/mojaloop/quoting-service/compare/v17.1.3...v17.2.0) (2025-02-21)


### Features

* **csi-1161:** update streaming lib to use otel ([#394](https://github.com/mojaloop/quoting-service/issues/394)) ([25e0aa8](https://github.com/mojaloop/quoting-service/commit/25e0aa8546086c731ac9c406c9c7d3db00b809cf))

### [17.1.3](https://github.com/mojaloop/quoting-service/compare/v17.1.2...v17.1.3) (2025-02-20)


### Chore

* update build orb to version 1.0.50 and add context to workflow ([#393](https://github.com/mojaloop/quoting-service/issues/393)) ([ae2d487](https://github.com/mojaloop/quoting-service/commit/ae2d4879177d5e8b18e9ca644a1fe94a988644ab))

### [17.1.2](https://github.com/mojaloop/quoting-service/compare/v17.1.1...v17.1.2) (2025-02-04)


### Chore

* maintenance updates ([#392](https://github.com/mojaloop/quoting-service/issues/392)) ([77522c9](https://github.com/mojaloop/quoting-service/commit/77522c96556f5ffbc4d85ef8cfa4b797a7d16ceb))

### [17.1.1](https://github.com/mojaloop/quoting-service/compare/v17.1.0...v17.1.1) (2025-01-30)


### Chore

* fixed merge to main issue ([#391](https://github.com/mojaloop/quoting-service/issues/391)) ([f54d215](https://github.com/mojaloop/quoting-service/commit/f54d215419149f7cbe3b1d058ac4fad815f08263))

## [17.1.0](https://github.com/mojaloop/quoting-service/compare/v17.0.5...v17.1.0) (2025-01-30)


### Features

* **csi-927:** fixed db error - ER_BAD_FIELD_ERROR: Unknown column 'NaN' in 'field list' ([#390](https://github.com/mojaloop/quoting-service/issues/390)) ([c9fb641](https://github.com/mojaloop/quoting-service/commit/c9fb64148a626890a973ce6b47515c1b61931196))

### [17.0.5](https://github.com/mojaloop/quoting-service/compare/v17.0.4...v17.0.5) (2025-01-29)


### Tests

* **csi-1130:** api and db lib tests ([#389](https://github.com/mojaloop/quoting-service/issues/389)) ([d57e428](https://github.com/mojaloop/quoting-service/commit/d57e4284b523def6970d8688ad57280502de9b4a))

### [17.0.4](https://github.com/mojaloop/quoting-service/compare/v17.0.3...v17.0.4) (2025-01-28)


### Bug Fixes

* **fix/csi-1130:** metrics and test coverage fixes ([#388](https://github.com/mojaloop/quoting-service/issues/388)) ([590d83f](https://github.com/mojaloop/quoting-service/commit/590d83f4645400c8a1bd0e4b091112b9a765f4cf))

### [17.0.3](https://github.com/mojaloop/quoting-service/compare/v17.0.2...v17.0.3) (2025-01-22)


### Tests

* **csi-1130:** add date validation test for get quotes ([#387](https://github.com/mojaloop/quoting-service/issues/387)) ([bbd7e91](https://github.com/mojaloop/quoting-service/commit/bbd7e91a407ee9fdee184f06c3c1a1c7371f4f13))

### [17.0.2](https://github.com/mojaloop/quoting-service/compare/v17.0.1...v17.0.2) (2025-01-21)


### Chore

* update licensing and dependencies ([#384](https://github.com/mojaloop/quoting-service/issues/384)) ([fe8cfdd](https://github.com/mojaloop/quoting-service/commit/fe8cfdd61eac94fc70a2e29d15e7f7e702eacb5c)), closes [mojaloop/#3689](https://github.com/mojaloop/project/issues/3689)

### [17.0.1](https://github.com/mojaloop/quoting-service/compare/v17.0.0...v17.0.1) (2025-01-20)


### Chore

* address follow up iso comments ([#385](https://github.com/mojaloop/quoting-service/issues/385)) ([012907e](https://github.com/mojaloop/quoting-service/commit/012907e206059636126d392a843c87669afc372c))

## [17.0.0](https://github.com/mojaloop/quoting-service/compare/v16.0.1...v17.0.0) (2025-01-18)


### ⚠ BREAKING CHANGES

* add iso 20022 compatibility (#383)

### Features

* add iso 20022 compatibility ([#383](https://github.com/mojaloop/quoting-service/issues/383)) ([8406c75](https://github.com/mojaloop/quoting-service/commit/8406c75ffce52890e874c9349e7e40363e5e4f6b)), closes [mojaloop/#3689](https://github.com/mojaloop/project/issues/3689)

### [16.0.1](https://github.com/mojaloop/quoting-service/compare/v16.0.0...v16.0.1) (2024-12-18)


### Refactors

* **csi-944:** refactor code for maintainability ([#379](https://github.com/mojaloop/quoting-service/issues/379)) ([80beb3f](https://github.com/mojaloop/quoting-service/commit/80beb3f04fc106903a88b01ea9aa78b5f45fff0c))

## [16.0.0](https://github.com/mojaloop/quoting-service/compare/v15.7.3...v16.0.0) (2024-12-17)


### ⚠ BREAKING CHANGES

* fx and interscheme implementation (#353)

### Features

* fx and interscheme implementation ([#353](https://github.com/mojaloop/quoting-service/issues/353)) ([bc4e126](https://github.com/mojaloop/quoting-service/commit/bc4e126041180178ea69369b52b7f441526dbbd2))


### Chore

* **moja-tools-bot:** update license md ([#363](https://github.com/mojaloop/quoting-service/issues/363)) ([bad3fd9](https://github.com/mojaloop/quoting-service/commit/bad3fd959a31a8ef60f124ae6795e825a507aafe))

### [15.7.3](https://github.com/mojaloop/quoting-service/compare/v15.7.2...v15.7.3) (2024-06-17)


### Chore

* dependency upgrades and minor maintenance ([#337](https://github.com/mojaloop/quoting-service/issues/337)) ([51c9ad9](https://github.com/mojaloop/quoting-service/commit/51c9ad95cb0dfae8cb406a4da7a3762fba9d86d2))

### [15.7.2](https://github.com/mojaloop/quoting-service/compare/v15.7.1...v15.7.2) (2024-05-16)


### Bug Fixes

* logging issues ([#331](https://github.com/mojaloop/quoting-service/issues/331)) ([3d4cba6](https://github.com/mojaloop/quoting-service/commit/3d4cba6601a94221348be359e07182ab40080414))

### [15.7.1](https://github.com/mojaloop/quoting-service/compare/v15.7.0...v15.7.1) (2024-04-19)


### Bug Fixes

* enable keep alive for HTTP requests made by the quoting service ([#330](https://github.com/mojaloop/quoting-service/issues/330)) ([4d393b4](https://github.com/mojaloop/quoting-service/commit/4d393b4b557556cc83fde1bcc314a80cffb91ef3))

## [15.7.0](https://github.com/mojaloop/quoting-service/compare/v15.6.0...v15.7.0) (2024-02-23)


### Features

* **iprod/#379:** added integration tests; updated docker-compose ([#324](https://github.com/mojaloop/quoting-service/issues/324)) ([66b7158](https://github.com/mojaloop/quoting-service/commit/66b7158dbb157cde1b6fdfa0ad4cd9a8a4814ae9)), closes [iprod/#379](https://github.com/iprod/quoting-service/issues/379)

## [15.6.0](https://github.com/mojaloop/quoting-service/compare/v15.5.0...v15.6.0) (2024-02-02)


### Features

* **3666:** refactor quoting service into an event driven solution to improve performance ([#321](https://github.com/mojaloop/quoting-service/issues/321)) ([29036d5](https://github.com/mojaloop/quoting-service/commit/29036d5aa9e64be66d3d06b38f67174289b20e27)), closes [mojaloop/#3739](https://github.com/mojaloop/project/issues/3739)

## [15.5.0](https://github.com/mojaloop/quoting-service/compare/v15.4.0...v15.5.0) (2023-11-02)


### Bug Fixes

* **mojaloop/#3604:** update dependencies ([#320](https://github.com/mojaloop/quoting-service/issues/320)) ([c0ae7bd](https://github.com/mojaloop/quoting-service/commit/c0ae7bd2a2462fd63ef801154bc00a0ea02ede53)), closes [mojaloop/#3604](https://github.com/mojaloop/project/issues/3604)

## [15.4.0](https://github.com/mojaloop/quoting-service/compare/v15.3.0...v15.4.0) (2023-10-17)


### Features

* **mojaloop/#3564:** multi insert quote party extensions ([#319](https://github.com/mojaloop/quoting-service/issues/319)) ([b413ffd](https://github.com/mojaloop/quoting-service/commit/b413ffdd7614e2280452fada120deb1df569ec84)), closes [mojaloop/#3564](https://github.com/mojaloop/project/issues/3564)

## [15.3.0](https://github.com/mojaloop/quoting-service/compare/v15.2.2...v15.3.0) (2023-10-13)


### Features

* **mojaloop/#3565:** database and cache optimizations  ([#318](https://github.com/mojaloop/quoting-service/issues/318)) ([da15567](https://github.com/mojaloop/quoting-service/commit/da155678bdebb35375a5f1db5fac5c25e9bf2c60)), closes [mojaloop/#3565](https://github.com/mojaloop/project/issues/3565)

### [15.2.2](https://github.com/mojaloop/quoting-service/compare/v15.2.1...v15.2.2) (2023-10-10)


### Chore

* **mojaloop/#3565:** fix logger statements ([#312](https://github.com/mojaloop/quoting-service/issues/312)) ([47fa7f3](https://github.com/mojaloop/quoting-service/commit/47fa7f321235276209ad2d5acdad3e0a69669280))

### [15.2.1](https://github.com/mojaloop/quoting-service/compare/v15.2.0...v15.2.1) (2023-10-05)


### Bug Fixes

* **mojaloop/#3537:** add mitigation for req obj mutation in handler async functions ([#315](https://github.com/mojaloop/quoting-service/issues/315)) ([250a2fe](https://github.com/mojaloop/quoting-service/commit/250a2fec96aeac544219fd64c544739842b67550)), closes [mojaloop/#3537](https://github.com/mojaloop/project/issues/3537)

## [15.2.0](https://github.com/mojaloop/quoting-service/compare/v15.1.0...v15.2.0) (2023-10-05)


### Features

* **mojaloop/#3537:** add metrics for cache hits and duplicate result ([#314](https://github.com/mojaloop/quoting-service/issues/314)) ([05708ac](https://github.com/mojaloop/quoting-service/commit/05708acbda137415ec0ca0b277aab584fdd58770)), closes [mojaloop/#3537](https://github.com/mojaloop/project/issues/3537)


### Chore

* **mojaloop/#3537:** add missing histgram ending ([#313](https://github.com/mojaloop/quoting-service/issues/313)) ([0ae94d7](https://github.com/mojaloop/quoting-service/commit/0ae94d7a97fb354cc3cd35a5a43598e2e2cafe0b)), closes [mojaloop/#3537](https://github.com/mojaloop/project/issues/3537)

## [15.1.0](https://github.com/mojaloop/quoting-service/compare/v15.0.4...v15.1.0) (2023-10-02)


### Features

* **mojaloop/#3432:** add metrics for quote handlers and models ([#311](https://github.com/mojaloop/quoting-service/issues/311)) ([de37e1e](https://github.com/mojaloop/quoting-service/commit/de37e1e8aa660151a3b42a3f50475414feeb0b80)), closes [mojaloop/#3432](https://github.com/mojaloop/project/issues/3432)

### [15.0.4](https://github.com/mojaloop/quoting-service/compare/v15.0.3...v15.0.4) (2023-09-07)


### CI

* fix docker build ([#310](https://github.com/mojaloop/quoting-service/issues/310)) ([cd13eec](https://github.com/mojaloop/quoting-service/commit/cd13eecc9cf9dce88ce5e353a29c00bc054a9bed))

### [15.0.3](https://github.com/mojaloop/quoting-service/compare/v15.0.2...v15.0.3) (2023-09-06)


### Chore

* **mojaloop/#3438:** nodejs upgrade ([#309](https://github.com/mojaloop/quoting-service/issues/309)) ([d3aba52](https://github.com/mojaloop/quoting-service/commit/d3aba52c26ecbe207fc544e0f125865c2888e2ad)), closes [mojaloop/#3438](https://github.com/mojaloop/project/issues/3438)

### [15.0.2](https://github.com/mojaloop/quoting-service/compare/v15.0.1...v15.0.2) (2022-06-16)


### Bug Fixes

* handle unhandled promise rejections ([#303](https://github.com/mojaloop/quoting-service/issues/303)) ([802e627](https://github.com/mojaloop/quoting-service/commit/802e6276ced1754f7f6cc70861149b80d6558e2d))

### [15.0.1](https://github.com/mojaloop/quoting-service/compare/v15.0.0...v15.0.1) (2022-06-09)


### Bug Fixes

* dockerfile typo fix ([938bf65](https://github.com/mojaloop/quoting-service/commit/938bf65ed781f7c8b950b310a366d06ed0a72781))

## [15.0.0](https://github.com/mojaloop/quoting-service/compare/v14.0.0...v15.0.0) (2022-06-09)


### ⚠ BREAKING CHANGES

* Major version bump for node v16 LTS support, re-structuring of project directories to align to core Mojaloop repositories and docker image now uses /opt/app instead of /opt/quoting-service which will impact config mounts.

### Features

* upgrade to node LTS v16 ([#302](https://github.com/mojaloop/quoting-service/issues/302)) ([bc11b7c](https://github.com/mojaloop/quoting-service/commit/bc11b7cef03d34662e58fab06911ecb82566c3bc)), closes [mojaloop/#2767](https://github.com/mojaloop/project/issues/2767)

## [14.0.0](https://github.com/mojaloop/quoting-service/compare/v13.0.1...v14.0.0) (2022-03-04)


### ⚠ BREAKING CHANGES

* **mojaloop/#2704:** - Config PROTOCOL_VERSIONS.CONTENT has now been modified to support backward compatibility for minor versions (i.e. v1.0 & 1.1) as follows:

> ```
>   "PROTOCOL_VERSIONS": {
>     "CONTENT": "1.1", <-- used when generating messages from the "SWITCH", and validate incoming FSPIOP API requests/callbacks CONTENT-TYPE headers
>     "ACCEPT": {
>       "DEFAULT": "1", <-- used when generating messages from the "SWITCH"
>       "VALIDATELIST": [ <-- used to validate incoming FSPIOP API requests/callbacks ACCEPT headers
>         "1",
>         "1.0",
>         "1.1"
>       ]
>     }
>   },
> ```
> 
> to be consistent with the ACCEPT structure as follows:
> 
> ```
>   "PROTOCOL_VERSIONS": {
>     "CONTENT": {
>       "DEFAULT": "1.1", <-- used when generating messages from the "SWITCH"
>       "VALIDATELIST": [ <-- used to validate incoming FSPIOP API requests/callbacks CONTENT-TYPE headers
>         "1.1",
>         "1.0"
>       ]
>     },
>     "ACCEPT": {
>       "DEFAULT": "1", <-- used when generating messages from the "SWITCH"
>       "VALIDATELIST": [ <-- used to validate incoming FSPIOP API requests/callbacks ACCEPT headers
>         "1",
>         "1.0",
>         "1.1"
>       ]
>     }
>   },
> ```

### Features

* merge mowali branch ([#286](https://github.com/mojaloop/quoting-service/issues/286)) ([f92299b](https://github.com/mojaloop/quoting-service/commit/f92299bb2ad66bd89c00a04c382183b7845d881c)), closes [#100](https://github.com/mojaloop/quoting-service/issues/100) [#101](https://github.com/mojaloop/quoting-service/issues/101) [#102](https://github.com/mojaloop/quoting-service/issues/102) [#127](https://github.com/mojaloop/quoting-service/issues/127)
* **mojaloop/#2704:** core-services support for non-breaking backward api compatibility ([#295](https://github.com/mojaloop/quoting-service/issues/295)) ([812b75d](https://github.com/mojaloop/quoting-service/commit/812b75d616c87792bab7c80b6552ac894424ec5d)), closes [mojaloop/#2704](https://github.com/mojaloop/project/issues/2704)


### Bug Fixes

* [#2704](https://github.com/mojaloop/quoting-service/issues/2704) core services support for non breaking backward api compatibility ([#297](https://github.com/mojaloop/quoting-service/issues/297)) ([acf48a5](https://github.com/mojaloop/quoting-service/commit/acf48a5ba7b482c126bc345df121e5b0044921b1))

### [13.0.1](https://github.com/mojaloop/quoting-service/compare/v13.0.0...v13.0.1) (2021-11-16)


### Bug Fixes

* **mojaloop/#2535:** fspiop api version negotiation not handled by quoting service ([#289](https://github.com/mojaloop/quoting-service/issues/289)) ([#290](https://github.com/mojaloop/quoting-service/issues/290)) ([d4d48c1](https://github.com/mojaloop/quoting-service/commit/d4d48c179391ba956d9555432d4738652788190c)), closes [mojaloop/#2535](https://github.com/mojaloop/project/issues/2535)

## [13.0.0](https://github.com/mojaloop/quoting-service/compare/v12.0.10...v13.0.0) (2021-11-05)


### ⚠ BREAKING CHANGES

* **mojaloop/#2535:** Forcing a major version change for awareness of the config changes. The `LIB_RESOURCE_VERSIONS` env var is now deprecated, and this is now also controlled by the PROTOCOL_VERSIONS config in the default.json. This has been done for consistency between all API services going forward and unifies the config for both inbound and outbound Protocol API validation/transformation features.

### Bug Fixes

* **mojaloop/#2535:** fspiop api version negotiation not handled by quoting service ([#289](https://github.com/mojaloop/quoting-service/issues/289)) ([737c7b4](https://github.com/mojaloop/quoting-service/commit/737c7b48e5ba0b80cef3e6b5ae701df1cb3440b6)), closes [mojaloop/#2535](https://github.com/mojaloop/project/issues/2535)

### [12.0.10](https://github.com/mojaloop/quoting-service/compare/v12.0.9...v12.0.10) (2021-09-01)

### [12.0.9](https://github.com/mojaloop/quoting-service/compare/v12.0.8...v12.0.9) (2021-09-01)


### Bug Fixes

* circleci slack webhook typo fix ([#282](https://github.com/mojaloop/quoting-service/issues/282)) ([3e6ac84](https://github.com/mojaloop/quoting-service/commit/3e6ac841727ffc5c133fee35387e4781c8253779))

### [12.0.8](https://github.com/mojaloop/quoting-service/compare/v12.0.7...v12.0.8) (2021-09-01)


### Bug Fixes

* **mojaloop/#2439:** quoting-service-model.validatequoterequest-doesnt-perform-correct-validation ([#280](https://github.com/mojaloop/quoting-service/issues/280)) ([b0c2cdc](https://github.com/mojaloop/quoting-service/commit/b0c2cdc42422ecf604a58d48e9e5e9c2402d4341)), closes [mojaloop/#2439](https://github.com/mojaloop/project/issues/2439)
* updated circleci config to use the SHA1 hash of the last commit of the current build ([#281](https://github.com/mojaloop/quoting-service/issues/281)) ([9ee10d7](https://github.com/mojaloop/quoting-service/commit/9ee10d72b5941b973e15e97633835aa6d34d20eb))
