import assert from "node:assert/strict";
import test from "node:test";
import { loadApp } from "./helpers.mjs";

const app = loadApp();
const records = app.window.INSTANTE_THEMES;
const allowed = new Set([
  "Amor y fraternidad", "Caridad y servicio", "Fe y confianza",
  "Esperanza y consuelo", "Paz y serenidad", "Perdón y reconciliación",
  "Oración y conexión espiritual", "Reforma íntima", "Autoconocimiento",
  "Familia y relaciones", "Perseverancia y disciplina", "Gratitud",
  "Pruebas y dificultades", "Vida espiritual", "Responsabilidad y libre albedrío"
]);

test("integra 263 clasificaciones con los conteos oficiales", () => {
  assert.equal(records.length, 263);
  assert.equal(new Set(records.map(item => item.id)).size, 263);
  const counts = Object.fromEntries(["Aprobado", "Propuesto", "Pendiente", "Observado"].map(status => [status, records.filter(item => item.status === status).length]));
  assert.deepEqual(counts, { Aprobado: 109, Propuesto: 107, Pendiente: 44, Observado: 3 });
});

test("solo temas controlados y máximo dos secundarios", () => {
  for (const item of records) {
    if (item.primaryTheme) assert.ok(allowed.has(item.primaryTheme), `${item.id}: tema principal`);
    assert.ok(Array.isArray(item.secondaryThemes));
    assert.ok(item.secondaryThemes.length <= 2);
    for (const theme of item.secondaryThemes) assert.ok(allowed.has(theme), `${item.id}: tema secundario`);
  }
});

test("la capa pública solo devuelve temas aprobados", () => {
  for (const item of records) {
    const publicThemes = app.api.approvedInstantThemes(item.id);
    if (item.status === "Aprobado") assert.ok(publicThemes.length >= 1);
    else assert.equal(publicThemes.length, 0);
  }
});
