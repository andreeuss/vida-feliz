import fs from 'node:fs';

const config = fs.readFileSync(new URL('./data/instante-config.js', import.meta.url), 'utf8');
const manifest = fs.readFileSync(new URL('./data/instante-catalog-manifest.js', import.meta.url), 'utf8');
for (const [name, text] of [["configuración", config], ["manifiesto", manifest]]) {
  if (/baseDate:\s*["']YYYY-MM-DD["']/.test(text)) throw new Error(`La fecha oficial sigue pendiente en ${name}.`);
  if (!/baseDate:\s*["']2026-07-28["']/.test(text)) throw new Error(`La fecha oficial no coincide en ${name}.`);
}
console.log('Validación de producción aprobada: baseDate 2026-07-28.');
