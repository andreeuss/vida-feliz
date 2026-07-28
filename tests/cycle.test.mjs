import assert from "node:assert/strict";
import test from "node:test";
import { loadApp } from "./helpers.mjs";

const app = loadApp();
const { api } = app;

test("el ciclo destacado cambia exactamente cada tres días en Bogotá", () => {
  const dates = [
    new Date("2026-07-28T05:00:00Z"),
    new Date("2026-07-29T17:00:00Z"),
    new Date("2026-07-30T23:59:59Z")
  ];
  const ids = dates.map(api.featuredInstantIdForDate);
  assert.equal(new Set(ids).size, 1);
  assert.notEqual(api.featuredInstantIdForDate(new Date("2026-07-31T05:00:00Z")), ids[0]);
});

test("la frontera civil usa America/Bogota, incluso cerca de medianoche", () => {
  assert.equal(api.bogotaCivilDate(new Date("2026-07-31T04:59:59Z")), "2026-07-30");
  assert.equal(api.bogotaCivilDate(new Date("2026-07-31T05:00:00Z")), "2026-07-31");
  assert.equal(api.featuredInstantIdForDate(new Date("2026-07-31T04:59:59Z")),
    api.featuredInstantIdForDate(new Date("2026-07-28T12:00:00Z")));
  assert.notEqual(api.featuredInstantIdForDate(new Date("2026-07-31T05:00:00Z")),
    api.featuredInstantIdForDate(new Date("2026-07-28T12:00:00Z")));
});

test("cada bloque de 263 períodos usa todos los IDs sin repetir y sin repetir la frontera", () => {
  const cycle0 = api.instantCycleOrder(0);
  const cycle1 = api.instantCycleOrder(1);
  const cycleMinus1 = api.instantCycleOrder(-1);
  assert.equal(cycle0.length, 263);
  assert.equal(new Set(cycle0).size, 263);
  assert.equal(new Set(cycle1).size, 263);
  assert.equal(new Set(cycleMinus1).size, 263);
  assert.notEqual(cycle0.at(-1), cycle1[0]);
  assert.notEqual(cycleMinus1.at(-1), cycle0[0]);
  assert.deepEqual(api.instantCycleOrder(0), cycle0);
});

test("recorre 526 períodos reales de tres días en dos ciclos completos", () => {
  const base = Date.UTC(2026, 6, 28, 17, 0, 0);
  const ids = Array.from({ length: 526 }, (_, period) =>
    api.featuredInstantIdForDate(new Date(base + period * 3 * 86400000))
  );
  assert.equal(new Set(ids.slice(0, 263)).size, 263);
  assert.equal(new Set(ids.slice(263)).size, 263);
  assert.notEqual(ids[262], ids[263]);
  const repeated = Array.from({ length: 526 }, (_, period) =>
    api.featuredInstantIdForDate(new Date(base + period * 3 * 86400000))
  );
  assert.deepEqual(repeated, ids);
});

test("el cálculo acepta fechas previas, cambio de año y año bisiesto", () => {
  for (const value of [
    "2025-12-31T23:30:00Z",
    "2026-01-01T05:00:00Z",
    "2028-02-29T12:00:00Z",
    "2028-03-01T12:00:00Z",
    "2030-01-01T12:00:00Z"
  ]) {
    assert.match(api.featuredInstantIdForDate(new Date(value)), /^IE-\d{4}$/);
  }
  assert.equal(api.validISODate("2028-02-29"), true);
  assert.equal(api.validISODate("2026-02-29"), false);
  assert.equal(api.validISODate("2026-02-31"), false);
});
