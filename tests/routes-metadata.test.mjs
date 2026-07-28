import assert from "node:assert/strict";
import test from "node:test";
import { loadApp } from "./helpers.mjs";

const app = loadApp({ initialize: true });

test("las rutas públicas y heredadas se resuelven sin excepciones", () => {
  const cases = new Map([
    ["#hoy", "hoy"],
    ["#explorar", "explore"],
    ["#favoritos", "favoritos"],
    ["#instantes", "instants"],
    ["#instantes/IE-0001", "instant"],
    ["#fuentes", "sources"],
    ["#acerca", "about"],
    ["#configuracion", "mas"],
    ["#temas", "redirect-explore"],
    ["#instantes/%E0%A4%A", "instant"],
    ["#ruta-inexistente", "not-found"]
  ]);
  for (const [hash, name] of cases) {
    app.location.hash = hash;
    assert.equal(app.api.parseRoute().name, name);
    assert.doesNotThrow(() => app.api.render());
  }
});

test("los metadatos internos pendientes no se publican", () => {
  const source = app.window.INSTANTES_ESPIRITAS[0];
  const dto = app.api.publicInstant(source);
  assert.equal(dto.id, "IE-0001");
  assert.equal(dto.author, null);
  assert.equal(dto.work, null);
  assert.equal(dto.text, null);
  assert.deepEqual(Array.from(dto.themes), []);
  assert.match(dto.altText, /Instante espírita número/);
  assert.equal("internalNotes" in dto, false);
});

test("la configuración y el contenido completo son coherentes", () => {
  assert.equal(app.window.INSTANTE_CONFIG.intervalDays, 3);
  assert.equal(app.window.INSTANTE_CONFIG.timeZone, "America/Bogota");
  assert.equal(Object.isFrozen(app.window.INSTANTE_CONFIG.featuredCycleIds), true);
  assert.equal(app.window.INSTANTE_CONFIG.featuredCycleIds.length, 263);
  assert.equal(app.api.validateContent(), true);
});

