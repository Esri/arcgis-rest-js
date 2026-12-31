---
"@esri/arcgis-rest-feature-service": patch
---

`queryFeatures()` and `queryAllFeatures()` no longer throw for `pbf-as-geojson` and `pbf-as-arcgis` when a server returns no features and omits the fields
