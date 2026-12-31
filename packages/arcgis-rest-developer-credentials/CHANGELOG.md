# @esri/arcgis-rest-developer-credentials Changelog

## 5.1.1

### Patch Changes

- @esri/arcgis-rest-portal@5.1.1
  - @esri/arcgis-rest-request@5.1.1

## 5.1.0

### Patch Changes

- Updated dependencies [8300e9a]
- Updated dependencies [024d56c]
- Updated dependencies [8d9a541]
  - @esri/arcgis-rest-portal@5.1.0
  - @esri/arcgis-rest-request@5.1.0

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
- Updated dependencies [1c0d7e5]
  - @esri/arcgis-rest-portal@4.11.1
  - @esri/arcgis-rest-request@4.11.1

## 4.11.0

### Patch Changes

- Updated dependencies [05b9926]
  - @esri/arcgis-rest-portal@4.11.0
  - @esri/arcgis-rest-request@4.11.0

## 4.10.3

### Patch Changes

- Updated dependencies [412188c]
  - @esri/arcgis-rest-request@4.10.3
  - @esri/arcgis-rest-portal@4.10.3

## 4.10.2

### Patch Changes

- Updated dependencies [4cce28a]
  - @esri/arcgis-rest-portal@4.10.2
  - @esri/arcgis-rest-request@4.10.2

## 4.10.1

### Patch Changes

- @esri/arcgis-rest-portal@4.10.1
- @esri/arcgis-rest-request@4.10.1

## 4.10.0

### Patch Changes

- @esri/arcgis-rest-portal@4.10.0
- @esri/arcgis-rest-request@4.10.0

## 4.9.1

### Patch Changes

- @esri/arcgis-rest-portal@4.9.1
- @esri/arcgis-rest-request@4.9.1

## 4.9.0

### Patch Changes

- Updated dependencies [052ff8e]
- Updated dependencies [51e8144]
  - @esri/arcgis-rest-request@4.9.0
  - @esri/arcgis-rest-portal@4.9.0

## 4.8.0

### Minor Changes

- 93db38b: Initial bump to migrate to changesets.

### Patch Changes

- Updated dependencies [93db38b]
  - @esri/arcgis-rest-request@4.8.0
  - @esri/arcgis-rest-portal@4.8.0

## @esri/arcgis-rest-developer-credentials [2.1.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-developer-credentials@2.0.0...@esri/arcgis-rest-developer-credentials@2.1.0) (2025-02-26)

### Features

- **arcgis-rest-developer-credentials:** add invalidateApiKey, fix generate API key bug ([b1458a2](https://github.com/Esri/arcgis-rest-js/commit/b1458a2b91c4c4b44254600e54d72a040b8bcf4e))

## @esri/arcgis-rest-developer-credentials [2.0.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-developer-credentials@1.1.0...@esri/arcgis-rest-developer-credentials@2.0.0) (2025-02-20)

- feat(arcgis-rest-developer-credentials)!: export slot helper ([ba33510](https://github.com/Esri/arcgis-rest-js/commit/ba335105a3e22a2666a172f801198be13f9e1c58))

### BREAKING CHANGES

- requires additional changes to API key method

## @esri/arcgis-rest-developer-credentials [1.1.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-developer-credentials@1.0.1...@esri/arcgis-rest-developer-credentials@1.1.0) (2025-01-23)

### Features

- make API keys work with all portal methods ([#1186](https://github.com/Esri/arcgis-rest-js/issues/1186)) ([1972413](https://github.com/Esri/arcgis-rest-js/commit/1972413e1511593aff53a88b4cf2d987fd2af2a6))

## @esri/arcgis-rest-developer-credentials [1.0.1](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-developer-credentials@1.0.0...@esri/arcgis-rest-developer-credentials@1.0.1) (2024-06-15)

### Bug Fixes

- change to trigger a catch-up release ([#1164](https://github.com/Esri/arcgis-rest-js/issues/1164)) ([c3a70f1](https://github.com/Esri/arcgis-rest-js/commit/c3a70f1d70dcb3dc2d97c721df91157e6eb2e62a))

## @esri/arcgis-rest-developer-credentials 1.0.0 (2023-07-28)

### Features

- **arcgis-rest-developer-credentials:** Initial package release ([68e1249](https://github.com/Esri/arcgis-rest-js/commit/68e12493f730d3836357a6b32cdff7532d5a9a12))
