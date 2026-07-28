"use strict";

window.INSTANTE_CONFIG = Object.freeze({
  contentReleaseId: "instantes-v1",
  catalogVersion: "1.0.0",
  baseDate: "2026-07-28",
    intervalDays: 3,
  timeZone: "America/Bogota",
  namespace: "interval:instantes",
  featuredCycleIds: Object.freeze(Array.from({ length: 263 }, function (_, index) {
    return "IE-" + String(index + 1).padStart(4, "0");
  }))
});
