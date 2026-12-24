---
"@esri/arcgis-rest-request": patch
---

`Job` polling can be restarted: setting `pollingRate`, or calling `stopEventMonitoring()` and then `startEventMonitoring()`, no longer ends polling, and `waitForCompletion()` polls again after monitoring was stopped
