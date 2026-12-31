---
"@esri/arcgis-rest-basemap-sessions": patch
---

Document `safetyMargin` in seconds, the unit the code uses, and throw from `BasemapStyleSession.start()` when `safetyMargin` is not less than `duration` instead of starting a session that is expired from the first moment
