---
"@esri/arcgis-rest-portal": patch
---

`nextPage()` on a search result no longer writes `start` into the options object the search was called with, so searching again with the same object starts at the first page
