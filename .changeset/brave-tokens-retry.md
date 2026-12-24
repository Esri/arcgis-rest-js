---
"@esri/arcgis-rest-request": patch
---

A failed token request is no longer kept as the pending request, so the next call to `getToken()` asks again instead of failing with the old error. The same applies to `getPortal()` and `getUser()`. A server that answered that it is not federated is still checked only once.
