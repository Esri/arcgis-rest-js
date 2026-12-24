---
"@esri/arcgis-rest-request": patch
---

`ArcGISIdentityManager.fromCredential()` now uses the portal of a credential whose `scope` is `"portal"`, also when the `ServerInfo` has both `hasPortal: true` and `hasServer: true`. Before, the portal was set to ArcGIS Online.
