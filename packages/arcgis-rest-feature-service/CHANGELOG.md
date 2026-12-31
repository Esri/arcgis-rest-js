# @esri/arcgis-rest-feature-service Changelog

## 5.1.1

### Patch Changes

- f0d9d2b: `queryFeatures()` and `queryAllFeatures()` no longer throw for `pbf-as-geojson` and `pbf-as-arcgis` when a server returns no features and omits the fields

## 5.1.0

### Patch Changes

- 3bec40c: `getService()` now parses the service URL before making the request, so passing a layer URL (e.g. `.../FeatureServer/0`) requests the service instead of the layer

## 5.0.0

### Major Changes

- Removed support for `rawResponse` from REST JS.
- Removed support for non-JSON `f` query types from `request()`.
- Removed `arcgis-rest-fetch` and `arcgis-rest-form-data` compatibility packages. Upgraded REST JS to support Node version 22 and above.
- Removed `withOptions()` from `arcgis-rest-request`.
- Deprecated `rawResponse` from `request()`
- Deprecated `hideToken` from `request()`.
- Deprecated `maxUrlLength` from `request()`.
- Deprecated and removed `request` property from `IRequestOptions`.
- Deprecated `appendCustomParams()` utility method.
- Added `rawRequest()` to fetch the native `Response` object or non-JSON data that users can process for custom behavior.
- Added `processOptions()` to replace `appendCustomParams()`.
- Added `queryFeaturesRaw()` and `getItemDataRaw()` to provide `rawResponse` functional equivalence.

Added `IRequestFlags` to customize the `request()` method:

- Removed `maxUrlLength` behavior. Migrate to `requestFlags.ignoreMaxUrlLength` which will allow user to enforce custom limits within fetch.
- Removed `hideToken` behavior. Use `requestFlags.useAuthorizationHeader` or `requestFlags.useXEsriAuthorizationHeader`
- Deprecated `suppressWarnings`. Use `requestFlags.suppressWarnings`.
- Added `useAuthorizationHeader` property to `IRequestFlags`.
- Added `useXEsriAuthorizationHeader` property to `IRequestFlags`.

Web API Fetch options are moved under `fetchOptions`:

- `httpMethod` is deprecated. Use `fetchOptions.method`.
- `credentials` is deprecated. Use `fetchOptions.credentials`.
- `headers` is deprecated. Use `fetchOptions.headers`.
- `signal` is deprecated. Use `fetchOptions.signal`.

### Bugfixes

- Fixed issue with `findElevationAtManyPoints` where coordinates were not being passed consistently.

For more complete information and full migration guide to REST JS v5 go to https://developers.arcgis.com/arcgis-rest-js/release-notes/v5-release-notes/

### Patch Changes

- Updated dependencies [d9dc227]
  - @esri/arcgis-rest-request@5.0.0
  - @esri/arcgis-rest-portal@5.0.0

## 4.11.1

### Patch Changes

- 1c0d7e5: Added native `FormData` support for Node versions 22 and 24.

## 4.11.0

### Minor Changes

- 7923ffe: queryAttachments update

## 4.10.3

## 4.10.2

## 4.10.1

### Patch Changes

- 48b7f8d: Add support for `maxRecordCountFactor` in `queryFeatures()` and `queryAllFeatures()`. Fix a bug in `queryAllFeatures()` could end up requesting too few features per page.

## 4.10.0

### Minor Changes

- c10b39e: change queryAllFeatures fallback order to prefer user defined record count without querying service metadata

### Patch Changes

- 43d2733: added error handling for missing object id fields

## 4.9.1

### Patch Changes

- eb06bff: added pbf package to feature service

## 4.9.0

### Minor Changes

- 51e8144: Added query params where user can query a pbf request and get back geojson or arcgis features.
  - User can request features from feature service using "f: pbf-as-geojson" or "f: pbf-as-arcgis" in request options
  - Added EsriFeatureCollection proto spec and modular pbf decoder
  - Added pbfToGeoJSON parser and pbfToArcGIS parser
  - Added Live Tests
- 51e8144: Added pbf types to request RequestFormats types.

## 4.8.0

### Minor Changes

- 93db38b: Initial bump to migrate to changesets.

## @esri/arcgis-rest-feature-service [4.4.1](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.4.0...@esri/arcgis-rest-feature-service@4.4.1) (2025-09-25)

### Bug Fixes

- **arcgis-rest-feature-service:** add support for authenticated layers to queryAllFeatures() ([#1263](https://github.com/Esri/arcgis-rest-js/issues/1263)) ([cfdb644](https://github.com/Esri/arcgis-rest-js/commit/cfdb644520c780fec1e89cd6e94a531de3b1b22c))

## @esri/arcgis-rest-feature-service [4.4.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.3.0...@esri/arcgis-rest-feature-service@4.4.0) (2025-08-20)

### Features

- **arcgis-rest-basemap-styles:** improve method names, edge cases and error handling ([d866803](https://github.com/Esri/arcgis-rest-js/commit/d8668032510f76d16d034f6e93d5347465d57e44))

## @esri/arcgis-rest-feature-service [4.3.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.2.0...@esri/arcgis-rest-feature-service@4.3.0) (2025-08-20)

### Features

- **arcgis-rest-feature-service:** add support for f=geojson to queryAllFeatures() ([#1247](https://github.com/Esri/arcgis-rest-js/issues/1247)) ([5b4f4e1](https://github.com/Esri/arcgis-rest-js/commit/5b4f4e127dd91a2911c348bb29a691c484659ff4))

## @esri/arcgis-rest-feature-service [4.2.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.1.1...@esri/arcgis-rest-feature-service@4.2.0) (2025-08-14)

### Features

- **arcgis-rest-feature-service:** initial implementation for querying all features ([effd58f](https://github.com/Esri/arcgis-rest-js/commit/effd58fa19d9116aee165ddca0384359f22809f2))

## @esri/arcgis-rest-feature-service [4.1.1](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.1.0...@esri/arcgis-rest-feature-service@4.1.1) (2025-08-13)

### Bug Fixes

- Add typings for IAddItem, GetItemResources, and ILayerDefinition ([#1241](https://github.com/Esri/arcgis-rest-js/issues/1241)) ([604c2d9](https://github.com/Esri/arcgis-rest-js/commit/604c2d97a50ff6512112bdfbc01007b821225b19))

## @esri/arcgis-rest-feature-service [4.1.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.0.6...@esri/arcgis-rest-feature-service@4.1.0) (2024-12-17)

### Features

- add overwrite and isView options ([#1175](https://github.com/Esri/arcgis-rest-js/issues/1175)) ([949e341](https://github.com/Esri/arcgis-rest-js/commit/949e34102b0bedc4b0d8f4ac1741ecdc3b883bd4))

## @esri/arcgis-rest-feature-service [4.0.6](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.0.5...@esri/arcgis-rest-feature-service@4.0.6) (2024-06-15)

### Bug Fixes

- small change to trigger a catch-up release ([#1165](https://github.com/Esri/arcgis-rest-js/issues/1165)) ([73aa677](https://github.com/Esri/arcgis-rest-js/commit/73aa677da71f534bc8dcf6ae04c95b1d1491c4d2))

## @esri/arcgis-rest-feature-service [4.0.5](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.0.4...@esri/arcgis-rest-feature-service@4.0.5) (2023-09-06)

### Bug Fixes

- **arcgis-rest-feature-service:** add additional statistic types ([#1114](https://github.com/Esri/arcgis-rest-js/issues/1114)) ([37e6e8e](https://github.com/Esri/arcgis-rest-js/commit/37e6e8e97b279397fb7da5cc0b5faadb66b7f50d))

## @esri/arcgis-rest-feature-service [4.0.4](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.0.3...@esri/arcgis-rest-feature-service@4.0.4) (2022-12-19)

### Bug Fixes

- add error parameter to IEditFeatureResult ([#1038](https://github.com/Esri/arcgis-rest-js/issues/1038)) ([36f78e5](https://github.com/Esri/arcgis-rest-js/commit/36f78e5d5ee98674af942b79338cd5a9427ea259))

## @esri/arcgis-rest-feature-service [4.0.3](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.0.2...@esri/arcgis-rest-feature-service@4.0.3) (2022-05-11)

### Bug Fixes

- change all in-repo dep and peerDeps to use ranges ([8091910](https://github.com/Esri/arcgis-rest-js/commit/809191013b56dd71c394db13e6657301fce9f30f))

## @esri/arcgis-rest-feature-service [4.0.2](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.0.1...@esri/arcgis-rest-feature-service@4.0.2) (2022-04-20)

### Bug Fixes

- update package versions post v4 launch ([2560c34](https://github.com/Esri/arcgis-rest-js/commit/2560c34b77e718ed2dd95411d1aabcf2a9d9cb57))

### Dependencies

- **@esri/arcgis-rest-portal:** upgraded to 4.0.2
- **@esri/arcgis-rest-request:** upgraded to 4.0.1

## @esri/arcgis-rest-feature-service [4.0.1](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.0.0...@esri/arcgis-rest-feature-service@4.0.1) (2022-04-18)

### Bug Fixes

- **arcgis-rest-feature-service:** use correct path for unpkg ([7585ce7](https://github.com/Esri/arcgis-rest-js/commit/7585ce73201d0a7b47f7f533db2fc07e45c36b9a))

### Dependencies

- **@esri/arcgis-rest-portal:** upgraded to 4.0.1

## @esri/arcgis-rest-feature-service [4.0.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@3.4.3...@esri/arcgis-rest-feature-service@4.0.0) (2022-04-18)

### Bug Fixes

- add package.json files to builds for individual build types ([#955](https://github.com/Esri/arcgis-rest-js/issues/955)) ([c162125](https://github.com/Esri/arcgis-rest-js/commit/c16212594f0b914425548be5d61d7435d54a2718))

### Features

- add breaking change ([8205840](https://github.com/Esri/arcgis-rest-js/commit/8205840d81106173fdb1fe3750822e1754611c3b))
- **arcgis-rest-request:** rewrite oauth 2 functions to use PKCE ([e49f88c](https://github.com/Esri/arcgis-rest-js/commit/e49f88c700694aed472733527124c4d0d54e45d6))

### BREAKING CHANGES

- force 4.x release

### Dependencies

- **@esri/arcgis-rest-portal:** upgraded to 4.0.0
- **@esri/arcgis-rest-request:** upgraded to 4.0.0

## @esri/arcgis-rest-feature-service [4.0.0-beta.3](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.0.0-beta.2...@esri/arcgis-rest-feature-service@4.0.0-beta.3) (2022-03-10)

### Bug Fixes

- add package.json files to builds for individual build types ([#955](https://github.com/Esri/arcgis-rest-js/issues/955)) ([c162125](https://github.com/Esri/arcgis-rest-js/commit/c16212594f0b914425548be5d61d7435d54a2718))

### Dependencies

- **@esri/arcgis-rest-portal:** upgraded to 4.0.0-beta.3
- **@esri/arcgis-rest-request:** upgraded to 4.0.0-beta.3

## @esri/arcgis-rest-feature-service [4.0.0-beta.2](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-feature-service@4.0.0-beta.1...@esri/arcgis-rest-feature-service@4.0.0-beta.2) (2022-03-02)

### Features

- **arcgis-rest-request:** rewrite oauth 2 functions to use PKCE ([e49f88c](https://github.com/Esri/arcgis-rest-js/commit/e49f88c700694aed472733527124c4d0d54e45d6))

### Dependencies

- **@esri/arcgis-rest-portal:** upgraded to 4.0.0-beta.2
- **@esri/arcgis-rest-request:** upgraded to 4.0.0-beta.2

## @esri/arcgis-rest-feature-service 1.0.0-beta.1 (2022-02-17)

### Bug Fixes

- **:basecamp::** ensure decodeValues() isnt derailled by attributes not present in metadata ([e9b4581](https://github.com/Esri/arcgis-rest-js/commit/e9b4581fe803757d146fb1b63a5fa51d74a3b8a9))
- **:bathtub::** ensure add/update/deleteFeatures dont pass extraneous parameters ([8566860](https://github.com/Esri/arcgis-rest-js/commit/8566860554beb32e87c4b9b28b40138b7ac70b80))
- **enterprise:** fetch fresh token manually when u/pw are provided ([299f3c0](https://github.com/Esri/arcgis-rest-js/commit/299f3c0da043b74113310cba9a3e9a0f77afa921)), closes [#161](https://github.com/Esri/arcgis-rest-js/issues/161)
- **query features:** add count and extent to IQueryFeaturesResponse ([2ab9f33](https://github.com/Esri/arcgis-rest-js/commit/2ab9f339f746e79beb06301e2c5e967d8c5135a2))

### Code Refactoring

- deprecate common-types package (in favor of common) ([6ab2e75](https://github.com/Esri/arcgis-rest-js/commit/6ab2e75a3b57ce77391da7f2a16ab57a3e781000))
- deprecate feature-service-admin package (and bundle code in feature-service) ([f5a17b1](https://github.com/Esri/arcgis-rest-js/commit/f5a17b1c93e1e5d2efd62c957bba0203088aa57a))
- rename esriGeometryType interface GeometryType ([1057850](https://github.com/Esri/arcgis-rest-js/commit/1057850012203f38def46568b1cad20ed5568f2b))
- replace items, groups, sharing and user packages with single portal package ([64a3fd9](https://github.com/Esri/arcgis-rest-js/commit/64a3fd9a8a6824d388acb773ca0ffe8900e476f8))
- stop reexporting appendCustomParams from feature-service package ([c0852cb](https://github.com/Esri/arcgis-rest-js/commit/c0852cbe9eb43e0a872498f639a0f3276ad7c5be))

### Features

- **:angola::** start with utility function to format cvd codes ([717404f](https://github.com/Esri/arcgis-rest-js/commit/717404f9827ebe4282fb43ace7df048a6ab679b1))
- **all packages:** start shipping an unminified UMD for each package ([52043f5](https://github.com/Esri/arcgis-rest-js/commit/52043f5b702aca699f62abf8054582286e258ba5)), closes [#135](https://github.com/Esri/arcgis-rest-js/issues/135)
- **request:** adds option to return the raw fetch response ([6fb7c79](https://github.com/Esri/arcgis-rest-js/commit/6fb7c792f4aab585a06bb1178b41a8687eabc419)), closes [#462](https://github.com/Esri/arcgis-rest-js/issues/462)
- by default fetch metadata and make query response readable ([3c96fce](https://github.com/Esri/arcgis-rest-js/commit/3c96fce874f82d0cf56294b7b665cc87980ef5f8)), closes [#375](https://github.com/Esri/arcgis-rest-js/issues/375)

### BREAKING CHANGES

- replace items, groups, sharing and user packages with single portal package
- deprecate feature-service-admin package (and bundle code in feature-service)
- deprecate common-types package (in favor of common)
- rename esriGeometryType interface GeometryType
- appendCustomParams is no longer exported by feature-service package

### Dependencies

- **@esri/arcgis-rest-portal:** upgraded to 1.0.0-beta.1
- **@esri/arcgis-rest-request:** upgraded to 1.0.0-beta.1
