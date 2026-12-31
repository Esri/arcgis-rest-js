---
"@esri/arcgis-rest-basemap-sessions": patch
---

`refreshCredentials()` and `getToken()` now request a new session after a failed refresh instead of rejecting with the error of the earlier, failed request
