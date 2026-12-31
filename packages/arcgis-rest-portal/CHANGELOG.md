# @esri/arcgis-rest-portal Changelog

## 5.1.1

No changes in this release.

## 5.1.0

### Minor Changes

- 8d9a541: Adds `getUserFolders()` to get a listing of a user's folders

### Patch Changes

- 8300e9a: Fixes `isItemSharedWithGroup()` resolving with `undefined` instead of `false` when the item is not found in the group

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

## 4.11.1

### Patch Changes

- 1c0d7e5: Added native `FormData` support for Node versions 22 and 24.

## 4.11.0

### Patch Changes

- 05b9926: Updates documentation to reflect correct addItemData parameters.

## 4.10.3

## 4.10.2

### Patch Changes

- 4cce28a: Fix a bug in `getItem()` when using LDAP or cookie-based auth.

## 4.10.1

## 4.10.0

## 4.9.1

## 4.9.0

## 4.8.0

### Minor Changes

- 93db38b: Initial bump to migrate to changesets.

## @esri/arcgis-rest-portal [4.7.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.6.2...@esri/arcgis-rest-portal@4.7.0) (2025-09-22)

### Features

- **arcgis-rest-portal:** add support for uploading thumbnail and decorate items will full thumbnail url ([#1250](https://github.com/Esri/arcgis-rest-js/issues/1250)) ([6bf9885](https://github.com/Esri/arcgis-rest-js/commit/6bf988525a2e1333a071ae9888b90d7087696bfc))

## @esri/arcgis-rest-portal [4.6.2](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.6.1...@esri/arcgis-rest-portal@4.6.2) (2025-08-13)

### Bug Fixes

- Add typings for IAddItem, GetItemResources, and ILayerDefinition ([#1241](https://github.com/Esri/arcgis-rest-js/issues/1241)) ([604c2d9](https://github.com/Esri/arcgis-rest-js/commit/604c2d97a50ff6512112bdfbc01007b821225b19))

## @esri/arcgis-rest-portal [4.6.1](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.6.0...@esri/arcgis-rest-portal@4.6.1) (2025-04-30)

### Bug Fixes

- restore IUserRequestOptions.authentication to a ArcGISIdentityManager ([4c528ba](https://github.com/Esri/arcgis-rest-js/commit/4c528ba15446017d1697f1371b4dd2827831b133))

## @esri/arcgis-rest-portal [4.6.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.5.0...@esri/arcgis-rest-portal@4.6.0) (2025-04-07)

### Features

- **arcgis-rest-portal:** add removeItemThumbnail() to delete item thumbnails ([#1202](https://github.com/Esri/arcgis-rest-js/issues/1202)) ([a1b51f3](https://github.com/Esri/arcgis-rest-js/commit/a1b51f33a00a5b1acc4f749a837792700594aacc))

## @esri/arcgis-rest-portal [4.5.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.4.1...@esri/arcgis-rest-portal@4.5.0) (2025-01-23)

### Features

- make API keys work with all portal methods ([#1186](https://github.com/Esri/arcgis-rest-js/issues/1186)) ([1972413](https://github.com/Esri/arcgis-rest-js/commit/1972413e1511593aff53a88b4cf2d987fd2af2a6))

## @esri/arcgis-rest-portal [4.4.1](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.4.0...@esri/arcgis-rest-portal@4.4.1) (2024-06-15)

### Bug Fixes

- small change to trigger a catch-up release ([#1168](https://github.com/Esri/arcgis-rest-js/issues/1168)) ([5417fa7](https://github.com/Esri/arcgis-rest-js/commit/5417fa7b466779e8987ba67da801bef7cff2fe21))

## @esri/arcgis-rest-portal [4.4.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.3.0...@esri/arcgis-rest-portal@4.4.0) (2023-09-06)

### Features

- **arcgis-rest-portal:** add searchCommunityUsers method to allow for searching outside user's org ([2695a75](https://github.com/Esri/arcgis-rest-js/commit/2695a75d972c68fc0d240920f92367335965dc27))

## @esri/arcgis-rest-portal [4.3.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.2.0...@esri/arcgis-rest-portal@4.3.0) (2023-07-28)

### Features

- **arcgis-rest-developer-credentials:** Initial package release ([68e1249](https://github.com/Esri/arcgis-rest-js/commit/68e12493f730d3836357a6b32cdff7532d5a9a12))

## @esri/arcgis-rest-portal [4.2.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.1.0...@esri/arcgis-rest-portal@4.2.0) (2023-03-02)

### Features

- **arcgis-rest-portal:** add documentation ([826e7fd](https://github.com/Esri/arcgis-rest-js/commit/826e7fd42c4207fddbf120819bded92835923509))
- **arcgis-rest-portal:** add user properties functions ([a9e7352](https://github.com/Esri/arcgis-rest-js/commit/a9e7352c8485970da499b5fd27f0e5a38a62c066))
- **arcgis-rest-portal:** code coverage ([b668b15](https://github.com/Esri/arcgis-rest-js/commit/b668b15cd079380799c3127f6c3aa9b7e03de433))
- **arcgis-rest-portal:** export functions ([92831f2](https://github.com/Esri/arcgis-rest-js/commit/92831f23ffcd9e8c9a997951382f728effc8c9ba))
- **arcgis-rest-portal:** pr feedback ([9f0c721](https://github.com/Esri/arcgis-rest-js/commit/9f0c721be5a7608ca0a77d51cc27ef020dfb509d))
- **arcgis-rest-portal:** pr feedback ([2e26348](https://github.com/Esri/arcgis-rest-js/commit/2e26348ddc43e30c561ba646149422dcd12c846d))
- **arcgis-rest-portal:** remove console statement ([4981383](https://github.com/Esri/arcgis-rest-js/commit/4981383f32fbc310379f35d92b23c7a24192ea29))
- **arcgis-rest-portal:** split set user properties ([46e15fb](https://github.com/Esri/arcgis-rest-js/commit/46e15fb94b2a04241da2f89bc0df3fed59303677))
- **arcgis-rest-portal:** update comment ([96be4bd](https://github.com/Esri/arcgis-rest-js/commit/96be4bd1727f5c90a2809ee5ea63a38f6ad6a15c))
- **arcgis-rest-portal:** v4 updates ([6332675](https://github.com/Esri/arcgis-rest-js/commit/6332675f3140c7e31dd5a0950412c493b96fe12f))

## @esri/arcgis-rest-portal [4.1.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.0.6...@esri/arcgis-rest-portal@4.1.0) (2022-09-28)

### Features

- **arcgis-rest-request:** add a new Job class to support asynchronous long running tasks. ([9c222aa](https://github.com/Esri/arcgis-rest-js/commit/9c222aa7a4e70a4b0951438ebb83c10de1d0912e))

## @esri/arcgis-rest-portal [4.0.6](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.0.5...@esri/arcgis-rest-portal@4.0.6) (2022-09-22)

### Bug Fixes

- encode item extent prior to calling request ([135600c](https://github.com/Esri/arcgis-rest-js/commit/135600c64dd7184ddf7425f5dd96296e4cc94b8a))

## @esri/arcgis-rest-portal [4.0.5](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.0.4...@esri/arcgis-rest-portal@4.0.5) (2022-09-15)

### Bug Fixes

- **arcgis-rest-portal:** add supported search fields ([#1017](https://github.com/Esri/arcgis-rest-js/issues/1017)) ([2be361a](https://github.com/Esri/arcgis-rest-js/commit/2be361abcdbc806027b074d70e9444e8780811ec))

## @esri/arcgis-rest-portal [4.0.4](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.0.3...@esri/arcgis-rest-portal@4.0.4) (2022-08-22)

### Bug Fixes

- resolve cross-org sharing as admin bug ([1ae4f1a](https://github.com/Esri/arcgis-rest-js/commit/1ae4f1a17b9e0510f0f28ea0e49ad18e2576e133))

## @esri/arcgis-rest-portal [4.0.3](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.0.2...@esri/arcgis-rest-portal@4.0.3) (2022-05-11)

### Bug Fixes

- change all in-repo dep and peerDeps to use ranges ([8091910](https://github.com/Esri/arcgis-rest-js/commit/809191013b56dd71c394db13e6657301fce9f30f))

## @esri/arcgis-rest-portal [4.0.2](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.0.1...@esri/arcgis-rest-portal@4.0.2) (2022-04-20)

### Bug Fixes

- update package versions post v4 launch ([2560c34](https://github.com/Esri/arcgis-rest-js/commit/2560c34b77e718ed2dd95411d1aabcf2a9d9cb57))

### Dependencies

- **@esri/arcgis-rest-request:** upgraded to 4.0.1

## @esri/arcgis-rest-portal [4.0.1](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.0.0...@esri/arcgis-rest-portal@4.0.1) (2022-04-18)

### Bug Fixes

- **arcgis-rest-portal:** use correct path for unpkg ([6e24c1d](https://github.com/Esri/arcgis-rest-js/commit/6e24c1dde15856fa8f7507cbc0bf78e371a12a7a))

## @esri/arcgis-rest-portal [4.0.0](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@3.4.3...@esri/arcgis-rest-portal@4.0.0) (2022-04-18)

### Bug Fixes

- **arcgis-rest-request:** add support for server credentials ([#965](https://github.com/Esri/arcgis-rest-js/issues/965)) ([b063bcc](https://github.com/Esri/arcgis-rest-js/commit/b063bcca1780cd671e6b4f25532e4122903dc8b2))
- **arcgis-rest-request:** adds test to issue with append custom params ([2b9060f](https://github.com/Esri/arcgis-rest-js/commit/2b9060fdadc31e5165e1d676125fbcca1a7cacbd))
- add package.json files to builds for individual build types ([#955](https://github.com/Esri/arcgis-rest-js/issues/955)) ([c162125](https://github.com/Esri/arcgis-rest-js/commit/c16212594f0b914425548be5d61d7435d54a2718))

### Features

- add breaking change ([8205840](https://github.com/Esri/arcgis-rest-js/commit/8205840d81106173fdb1fe3750822e1754611c3b))
- **arcgis-rest-request:** add demo and code for ability to share session between client and server ([ee9ac4c](https://github.com/Esri/arcgis-rest-js/commit/ee9ac4c5a0de48d8820c15d661b544ed38a7abf7))
- **arcgis-rest-request:** refresh session and retry with new token for invalid token errors ([54df4ca](https://github.com/Esri/arcgis-rest-js/commit/54df4caef91c8a07f7080badefead4131628e1b5))
- **arcgis-rest-request:** rewrite oauth 2 functions to use PKCE ([e49f88c](https://github.com/Esri/arcgis-rest-js/commit/e49f88c700694aed472733527124c4d0d54e45d6))

### BREAKING CHANGES

- force 4.x release

### Dependencies

- **@esri/arcgis-rest-request:** upgraded to 4.0.0

## @esri/arcgis-rest-portal [4.0.0-beta.5](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.0.0-beta.4...@esri/arcgis-rest-portal@4.0.0-beta.5) (2022-03-22)

### Bug Fixes

- **arcgis-rest-request:** add support for server credentials ([#965](https://github.com/Esri/arcgis-rest-js/issues/965)) ([b063bcc](https://github.com/Esri/arcgis-rest-js/commit/b063bcca1780cd671e6b4f25532e4122903dc8b2))

### Dependencies

- **@esri/arcgis-rest-request:** upgraded to 4.0.0-beta.6

## @esri/arcgis-rest-portal [4.0.0-beta.4](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.0.0-beta.3...@esri/arcgis-rest-portal@4.0.0-beta.4) (2022-03-14)

### Features

- **arcgis-rest-request:** add demo and code for ability to share session between client and server ([ee9ac4c](https://github.com/Esri/arcgis-rest-js/commit/ee9ac4c5a0de48d8820c15d661b544ed38a7abf7))

### Dependencies

- **@esri/arcgis-rest-request:** upgraded to 4.0.0-beta.4

## @esri/arcgis-rest-portal [4.0.0-beta.3](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.0.0-beta.2...@esri/arcgis-rest-portal@4.0.0-beta.3) (2022-03-10)

### Bug Fixes

- add package.json files to builds for individual build types ([#955](https://github.com/Esri/arcgis-rest-js/issues/955)) ([c162125](https://github.com/Esri/arcgis-rest-js/commit/c16212594f0b914425548be5d61d7435d54a2718))

### Features

- **arcgis-rest-request:** refresh session and retry with new token for invalid token errors ([54df4ca](https://github.com/Esri/arcgis-rest-js/commit/54df4caef91c8a07f7080badefead4131628e1b5))

### Dependencies

- **@esri/arcgis-rest-request:** upgraded to 4.0.0-beta.3

## @esri/arcgis-rest-portal [4.0.0-beta.2](https://github.com/Esri/arcgis-rest-js/compare/@esri/arcgis-rest-portal@4.0.0-beta.1...@esri/arcgis-rest-portal@4.0.0-beta.2) (2022-03-02)

### Features

- **arcgis-rest-request:** rewrite oauth 2 functions to use PKCE ([e49f88c](https://github.com/Esri/arcgis-rest-js/commit/e49f88c700694aed472733527124c4d0d54e45d6))

### Dependencies

- **@esri/arcgis-rest-request:** upgraded to 4.0.0-beta.2

## @esri/arcgis-rest-portal 1.0.0-beta.1 (2022-02-17)

### Bug Fixes

- switch to eslint, fix minor issues, disable other rules ([ab47412](https://github.com/Esri/arcgis-rest-js/commit/ab474123d3a056dcd52a8898f39f287893626f35))
- **aggs counts should be array:** aggs counts should be array ([72b3bf7](https://github.com/Esri/arcgis-rest-js/commit/72b3bf74a33d16d89b357556a80eb32d5e70b25b))
- **arcgis-rest-portal:** add fetchMock setup for intermittent failing tests ([5384984](https://github.com/Esri/arcgis-rest-js/commit/53849842f8a0c6192faa36f5634c171721a45903))
- **arcgis-rest-portal:** do not do any membership adjustments if the group is the user's favorites g ([6fc8ada](https://github.com/Esri/arcgis-rest-js/commit/6fc8ada666e2ac6388418d3416db13a40c299757))
- **arcgis-rest-portal:** make \`layers\` parameter of \`IExportParameters\` optional ([0b584e6](https://github.com/Esri/arcgis-rest-js/commit/0b584e66396a9559248e597ec44b256f95fc58e7))
- **arcgis-rest-portal:** share as admin uses content/users/:ownername/items/:id/share end-point ([fd1a960](https://github.com/Esri/arcgis-rest-js/commit/fd1a960cab22e3c1810dc4760a007d409b7f59f1))
- **arcgis-rest-portal:** use deleteRelationship not removeRelationship ([890e485](https://github.com/Esri/arcgis-rest-js/commit/890e4859dc45ce1588b5ba3573c881c227267bf9)), closes [#739](https://github.com/Esri/arcgis-rest-js/issues/739)
- **arcgis-rest-portal:** wrong parameters for file upload APIs ([#761](https://github.com/Esri/arcgis-rest-js/issues/761)) ([cbfef7d](https://github.com/Esri/arcgis-rest-js/commit/cbfef7d6bd669d323dab5299966217a956fc5cfb)), closes [#693](https://github.com/Esri/arcgis-rest-js/issues/693) [#694](https://github.com/Esri/arcgis-rest-js/issues/694) [#700](https://github.com/Esri/arcgis-rest-js/issues/700)
- **getItemResources:** allow user to override paging ([97cbec0](https://github.com/Esri/arcgis-rest-js/commit/97cbec0b918e0ec914beb60abdb36d1265ce5645))
- **getItemResources:** do not mutate requestOptions in getItemResources ([cac63e8](https://github.com/Esri/arcgis-rest-js/commit/cac63e8090b81a6fe2258529060bc6f3f0611fb0))
- **portal:** searchGroupUsers will now respect joined and memberType parameters ([79b15b5](https://github.com/Esri/arcgis-rest-js/commit/79b15b5a00ec3efed2193d3d16f61417bfcc933d))
- **portal:** setting item access to public shares correctly ([6a2b115](https://github.com/Esri/arcgis-rest-js/commit/6a2b11593643a1c760052d844e6346c4f7345149))
- **removeItemResource:** support correct parameters ([#835](https://github.com/Esri/arcgis-rest-js/issues/835)) ([96798fe](https://github.com/Esri/arcgis-rest-js/commit/96798fe01a890514eacd268ef8e2f429fda1be4a))
- **search:** add support for untyped, grouped search strings ([39fc213](https://github.com/Esri/arcgis-rest-js/commit/39fc21379a3e78a27636d62cf46d86e23ad666a0)), closes [#544](https://github.com/Esri/arcgis-rest-js/issues/544)
- **search:** allow NOT as a standalone modifier ([36a6bca](https://github.com/Esri/arcgis-rest-js/commit/36a6bca771dd4282af71dcf454828f58047b525b)), closes [#542](https://github.com/Esri/arcgis-rest-js/issues/542)
- **search:** ensure no space is inserted between search fields and terms ([ff90f51](https://github.com/Esri/arcgis-rest-js/commit/ff90f5132b0cfa7bf9f083ee54996dda5412be4e)), closes [#545](https://github.com/Esri/arcgis-rest-js/issues/545)
- **search:** sortOrder is a valid search param, searchDir is not ([9caeafd](https://github.com/Esri/arcgis-rest-js/commit/9caeafdea4568252b792606dcd485486c4e1f5c8)), closes [#540](https://github.com/Esri/arcgis-rest-js/issues/540)
- **searchGroupUsers func:** searchOptions is now an optional parameter ([d54bddb](https://github.com/Esri/arcgis-rest-js/commit/d54bddb69f003109aac7a3b27be420b465e4f59f)), closes [#615](https://github.com/Esri/arcgis-rest-js/issues/615)
- **sharing:** correct the item sharing logic to reflect what the api actually allows ([48b67e5](https://github.com/Esri/arcgis-rest-js/commit/48b67e542ed41dda798ebfd51321d51729af2b5b))
- **sharing:** only item owner, group owner or group admin can unshare ([d264137](https://github.com/Esri/arcgis-rest-js/commit/d264137cbc51955320c48bad0bd868116832de79))
- **updateItemResources:** support item resource prefix ([98be7a7](https://github.com/Esri/arcgis-rest-js/commit/98be7a74b8362cb20170c3f62d4a61c842a1f8d5)), closes [#824](https://github.com/Esri/arcgis-rest-js/issues/824)
- ensure JSON and binary data are both handled consistently ([9f85087](https://github.com/Esri/arcgis-rest-js/commit/9f8508720cf17e94d26a9516a02e761931408043))

### Code Refactoring

- **portal interfaces:** renames portal request/response interfaces to match their functions ([faa5b3d](https://github.com/Esri/arcgis-rest-js/commit/faa5b3dd5b51800db4931735f05a367c8fcd42e2))
- replace items, groups, sharing and user packages with single portal package ([64a3fd9](https://github.com/Esri/arcgis-rest-js/commit/64a3fd9a8a6824d388acb773ca0ffe8900e476f8))

### Features

- **search:** allows use of the newly added but undocumented searchUserAccess and searchUserName par ([279ef9e](https://github.com/Esri/arcgis-rest-js/commit/279ef9e2dbee9ada0bb2d319aec027c85886cd0e))
- service name and service info fns ([bb5f90d](https://github.com/Esri/arcgis-rest-js/commit/bb5f90d3fd0cbe594a687fa4ddcb59863756a8ce))
- **arcgis-rest-portal:** add getPortalSettings function ([e956dc5](https://github.com/Esri/arcgis-rest-js/commit/e956dc56e2fb925478767d989e4cf42cb8ac1a1c))
- **arcgis-rest-portal:** add searchUsers function ([235766c](https://github.com/Esri/arcgis-rest-js/commit/235766c7eb7a55276f89e107cee8c4b4f8b64a84))
- **getItemBaseUrl:** add function to get the base REST API URL for an item ([d6ec9fc](https://github.com/Esri/arcgis-rest-js/commit/d6ec9fcafbdeafc2a33d38787baa3a1d7fb1ec69))
- **getItemInfo:** add a function to fetch an info file for an item ([a9dd7d6](https://github.com/Esri/arcgis-rest-js/commit/a9dd7d64834424ca348fb92818d616bb74e29a6e)), closes [#738](https://github.com/Esri/arcgis-rest-js/issues/738)
- **getItemMetadata:** add a function to fetch the metadata XML for an item ([c263e1b](https://github.com/Esri/arcgis-rest-js/commit/c263e1bd7c13cb1ee65e5c23f994650820c023a6))
- **getJsonResource and scrubControlChars:** add getJsonResource and scrubControlChars ([6bb9215](https://github.com/Esri/arcgis-rest-js/commit/6bb921512eeed9374ab35c03577fd3bfb8ea1e11))
- add resourcesPrefix parameter to addItemResource ([c368232](https://github.com/Esri/arcgis-rest-js/commit/c3682322f7aca69c0dd3907a603304d232d8b43c))
- **group:** refactor searchGroups to make use of SearchQueryBuilder ([72f2898](https://github.com/Esri/arcgis-rest-js/commit/72f28985bde12b44cca0180dd52e33f660f2ad9a)), closes [#104](https://github.com/Esri/arcgis-rest-js/issues/104)
- **portal:** a new function to add members to a given group ([998d3a7](https://github.com/Esri/arcgis-rest-js/commit/998d3a705aac0ebdd59bacdbae2f48924cad86ff)), closes [#584](https://github.com/Esri/arcgis-rest-js/issues/584)
- **portal:** add reassignItem ([1756cc4](https://github.com/Esri/arcgis-rest-js/commit/1756cc48f43436f3041e44ed14827f415b106a90))
- **portal:** add the function to get user tags ([#614](https://github.com/Esri/arcgis-rest-js/issues/614)) ([d49159f](https://github.com/Esri/arcgis-rest-js/commit/d49159f91b3236feaf6dfb5df202672faae82797))
- **portal:** add updateGroupMembership, isItemSharedWithGroup ([14848db](https://github.com/Esri/arcgis-rest-js/commit/14848dbd6034362628ef99c8d57d445c8ed37776))
- **portal:** searchGroupUsers searches the users in the given group ([d9151a1](https://github.com/Esri/arcgis-rest-js/commit/d9151a15fb34ae0ddc551f350e877ff7dd10405e))

### Reverts

- Revert "aggs counts should be an array" ([55a1e27](https://github.com/Esri/arcgis-rest-js/commit/55a1e27c3d84383bceac86442987806249f4a6b3))

### BREAKING CHANGES

- deprecated addItemJsonData
- **portal interfaces:** removes "Request" from portal option interfaces & renames response interfaces
- **group:** searchGroups signature change
- replace items, groups, sharing and user packages with single portal package

### Dependencies

- **@esri/arcgis-rest-request:** upgraded to 1.0.0-beta.1
