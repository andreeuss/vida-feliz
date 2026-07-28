import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { root } from "./helpers.mjs";

const read = relative => fs.readFileSync(path.join(root, relative), "utf8");
const appSource = read("app.js");
const swSource = read("service-worker.js");
const html = read("index.html");
const manifest = JSON.parse(read("manifest.webmanifest"));

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const absolute = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(absolute) : [absolute];
  });
}

test("el shell PWA y la política de caché usan la versión 4.1", () => {
  assert.match(swSource, /4\.1\.0-final/);
  assert.match(swSource, /CACHE_INSTANT/);
  assert.match(swSource, /await safePut/);
  assert.match(swSource, /key\.startsWith\(CACHE_PREFIX\)/);
  assert.doesNotMatch(swSource.match(/const SHELL = \[[\s\S]*?\];/)?.[0] || "", /instantes\/(full|thumb)/);
  assert.match(html, /Content-Security-Policy/);
  assert.match(html, /data\/instante-themes\.js/);
  assert.equal(manifest.start_url, "./#hoy");
  assert.equal(manifest.display, "standalone");
});

test("no reaparecen módulos descartados ni URLs externas de ejecución", () => {
  const combined = [appSource, swSource, html, read("manifest.webmanifest")].join("\n");
  assert.doesNotMatch(combined, /oraculo|ruleta|vibracion|respiracion-guiada/i);
  assert.doesNotMatch(combined, /\bhttps?:\/\//i);
  assert.doesNotMatch(combined, /firstMonday|devFirstMonday|semanal/i);
  const relativeNames = walk(root).map(file => path.relative(root, file).replaceAll("\\", "/"));
  assert.equal(relativeNames.filter(name => /preguntas-para-la-vida|meditaciones-del-evangelio|libro-de-los-espiritus|evangelio-segun-el-espiritismo/i.test(name)).length, 0);
});

test("los 263 IDs tienen miniatura y archivo completo íntegros y distintos", () => {
  const fullDir = path.join(root, "assets/images/instantes/full");
  const thumbDir = path.join(root, "assets/images/instantes/thumb");
  const full = fs.readdirSync(fullDir).filter(name => /\.webp$/i.test(name)).sort();
  const thumb = fs.readdirSync(thumbDir).filter(name => /\.webp$/i.test(name)).sort();
  assert.equal(full.length, 263);
  assert.equal(thumb.length, 263);
  assert.deepEqual(full, thumb);
  assert.equal(new Set(full).size, 263);
  for (const name of full) {
    assert.ok(fs.statSync(path.join(fullDir, name)).size > 0);
    assert.ok(fs.statSync(path.join(thumbDir, name)).size > 0);
  }
  const hashes = full.map(name => crypto.createHash("sha256").update(fs.readFileSync(path.join(fullDir, name))).digest("hex"));
  assert.equal(new Set(hashes).size, 263);
});

test("el diseño elimina el ancho mínimo y mantiene blancos táctiles", () => {
  const css = read("styles.css");
  assert.match(css, /body\s*\{[\s\S]*?min-width:\s*0/);
  assert.match(css, /\.segmented button\s*\{[^}]*min-height:\s*44px/);
  assert.match(css, /\.favorite-mini\s*\{[^}]*width:\s*44px;\s*height:\s*44px/);
  assert.match(css, /\.update-banner button\s*\{[^}]*min-height:\s*44px/);
});

test("las referencias estáticas esenciales existen y son relativas", () => {
  const references = [
    ...[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(match => match[1]),
    ...[...swSource.matchAll(/"\.\/([^"]+)"/g)].map(match => `./${match[1]}`),
    ...manifest.icons.map(icon => icon.src)
  ].filter(value => value.startsWith("./") && !value.includes("#"));
  for (const reference of new Set(references)) {
    const clean = reference.slice(2).split("?")[0];
    assert.ok(fs.existsSync(path.join(root, clean)), `referencia rota: ${reference}`);
  }
  assert.equal(references.some(value => value.startsWith("/")), false);
});

test("el manifiesto de integridad coincide con los archivos críticos", () => {
  const integrity = JSON.parse(read("INTEGRIDAD_DESPLIEGUE.json"));
  assert.equal(integrity.version, "4.1.0-final");
  for (const [relative, expected] of Object.entries(integrity.criticalFiles)) {
    const bytes = fs.readFileSync(path.join(root, relative));
    assert.equal(bytes.length, expected.bytes, `${relative}: tamaño`);
    assert.equal(crypto.createHash("sha256").update(bytes).digest("hex"), expected.sha256, `${relative}: sha256`);
  }
});
