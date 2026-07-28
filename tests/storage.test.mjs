import assert from "node:assert/strict";
import test from "node:test";
import { createLocalStorage, loadApp } from "./helpers.mjs";

const prefix = "vida-feliz:";

test("migra favoritos heredados con respaldo y de forma idempotente", () => {
  const storage = createLocalStorage({
    [`${prefix}favorites`]: JSON.stringify([1, 2, 2, 999, "x"]),
    [`${prefix}theme`]: "dark",
    [`${prefix}font`]: "normal"
  });
  const app = loadApp({ localStorage: storage });
  assert.equal(app.api.migrateStorage(), true);
  const first = app.api.favoriteRecords();
  assert.deepEqual(Array.from(first, item => Number(item.id)), [1, 2]);
  assert.ok(storage.getItem(`${prefix}migration-backup-v4.1`));
  assert.equal(storage.getItem(`${prefix}appearance-v2`), "noche");
  assert.equal(storage.getItem(`${prefix}font-v2`), "comfortable");
  const serialized = storage.getItem(`${prefix}favorites-v4`);
  assert.equal(app.api.migrateStorage(), true);
  assert.equal(storage.getItem(`${prefix}favorites-v4`), serialized);
});

test("sanea tipos, IDs, duplicados y campos ajenos", () => {
  const app = loadApp();
  const clean = app.api.sanitizeFavoriteRecords([
    { type: "vida-feliz", id: "3", savedAt: "2026-01-02T00:00:00Z", secret: "no" },
    { type: "vida-feliz", id: 3 },
    { type: "instante-espirita", id: "IE-0001", savedAt: "mala" },
    { type: "instante-espirita", id: "IE-9999" },
    { type: "otro", id: 1 },
    null
  ]);
  assert.equal(clean.length, 2);
  assert.deepEqual(Object.keys(clean[0]).sort(), ["id", "savedAt", "type"]);
  assert.deepEqual(Object.keys(clean[1]).sort(), ["id", "savedAt", "type"]);
  assert.equal(clean[0].id, 3);
  assert.equal(clean[1].id, "IE-0001");
});

test("la lectura sigue siendo segura si localStorage no está disponible", () => {
  const app = loadApp({ localStorage: createLocalStorage({}, { throwOnGet: true, throwOnSet: true }) });
  assert.doesNotThrow(() => app.api.favoriteRecords());
  assert.deepEqual(Array.from(app.api.favoriteRecords()), []);
});

test("añade y quita mensajes e imágenes sin duplicar ni guardar contenido completo", () => {
  const app = loadApp();
  app.api.toggleFavorite(10);
  assert.deepEqual(Array.from(app.api.favoriteRecords(), item => `${item.type}:${item.id}`), ["vida-feliz:10"]);
  app.api.toggleFavorite(10);
  assert.equal(app.api.favoriteRecords().length, 0);
  app.api.toggleInstantFavorite("IE-0010");
  assert.deepEqual(Array.from(app.api.favoriteRecords(), item => `${item.type}:${item.id}`), ["instante-espirita:IE-0010"]);
  app.api.toggleInstantFavorite("IE-0010");
  assert.equal(app.api.favoriteRecords().length, 0);
  assert.equal(app.api.setFavoriteRecords([
    { type: "vida-feliz", id: 10, savedAt: "2026-01-01T00:00:00Z", texto: "no guardar" },
    { type: "vida-feliz", id: 10, savedAt: "2026-01-01T00:00:00Z" },
    { type: "instante-espirita", id: "IE-0010", savedAt: "2026-01-02T00:00:00Z", full: "no guardar" }
  ]), true);
  const records = app.api.favoriteRecords();
  assert.equal(records.length, 2);
  for (const record of records) {
    assert.deepEqual(Object.keys(record).sort(), ["id", "savedAt", "type"]);
  }
});
