import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve('.');
const listeners = new Map();
const nodes = new Map();

function makeNode(id = '') {
  return {
    id,
    hidden: true,
    innerHTML: '',
    textContent: '',
    dataset: {},
    style: {},
    classList: { toggle() {}, add() {}, remove() {} },
    setAttribute() {},
    removeAttribute() {},
    hasAttribute() { return false; },
    addEventListener(type, callback) { listeners.set(`${id}:${type}`, callback); },
    querySelector() { return null; },
    getBoundingClientRect() { return { top: 0 }; },
    focus() {},
    setSelectionRange() {},
    closest() { return null; },
    matches() { return false; }
  };
}
for (const id of ['app', 'toast', 'update-banner', 'serene-exit', 'local-notice']) nodes.set(id, makeNode(id));

const documentListeners = new Map();
const windowListeners = new Map();
const local = new Map();
const session = new Map();

const context = {
  console,
  Date,
  Intl,
  URL,
  File: class File {},
  Blob,
  Set,
  Map,
  Math,
  JSON,
  Object,
  Array,
  String,
  Number,
  Boolean,
  RegExp,
  Promise,
  Error,
  encodeURIComponent,
  decodeURIComponent,
  setTimeout(fn) { return 1; },
  clearTimeout() {},
  setInterval() { return 1; },
  clearInterval() {},
  requestAnimationFrame(fn) { fn(); },
  confirm() { return true; },
  location: {
    protocol: 'file:', hostname: '', hash: '#hoy', href: 'file:///app/index.html#hoy',
    replace(value) { this.href = value; this.hash = value.includes('#') ? '#' + value.split('#')[1] : ''; },
    reload() {}
  },
  navigator: { onLine: true },
  localStorage: {
    getItem(key) { return local.has(key) ? local.get(key) : null; },
    setItem(key, value) { local.set(key, String(value)); },
    removeItem(key) { local.delete(key); }
  },
  sessionStorage: {
    getItem(key) { return session.has(key) ? session.get(key) : null; },
    setItem(key, value) { session.set(key, String(value)); },
    removeItem(key) { session.delete(key); }
  },
  document: {
    title: '',
    documentElement: { dataset: {}, style: {} },
    body: { classList: { toggle() {} }, appendChild() {} },
    getElementById(id) { if (!nodes.has(id)) nodes.set(id, makeNode(id)); return nodes.get(id); },
    querySelectorAll() { return []; },
    querySelector(selector) {
      if (selector === 'meta[name="theme-color"]') return { setAttribute() {} };
      return null;
    },
    addEventListener(type, callback) { documentListeners.set(type, callback); },
    createElement() { return makeNode('created'); },
    execCommand() { return true; }
  },
  window: {
    MENSAJES_VIDA_FELIZ: undefined,
    INSTANTES_ESPIRITAS: undefined,
    INSTANTE_CONFIG: undefined,
    INSTANTE_THEMES: undefined,
    addEventListener(type, callback) { windowListeners.set(type, callback); },
    setInterval() { return 1; },
    scrollY: 0,
    scrollTo() {},
    scrollBy() {},
    open() {},
    confirm() { return true; },
    isSecureContext: false
  }
};
context.window.window = context.window;
context.window.document = context.document;
context.window.location = context.location;
context.window.navigator = context.navigator;
context.window.localStorage = context.localStorage;
context.window.sessionStorage = context.sessionStorage;
context.window.requestAnimationFrame = context.requestAnimationFrame;
context.window.setTimeout = context.setTimeout;
context.window.clearTimeout = context.clearTimeout;
context.window.setInterval = context.setInterval;
context.window.Intl = Intl;
context.window.Date = Date;
context.window.URL = URL;
context.window.File = context.File;
context.globalThis = context;

vm.createContext(context);
for (const file of ['data/mensajes.js', 'data/instante-config.js', 'data/instante-index.js', 'data/instante-themes.js', 'app.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}

const ready = documentListeners.get('DOMContentLoaded');
if (!ready) throw new Error('No se registró DOMContentLoaded.');
ready();

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const app = nodes.get('app');
assert(app.innerHTML.includes('Vida Feliz · Mensaje N.º'), 'Hoy no muestra la atribución de Vida Feliz.');
assert(app.innerHTML.includes('Instante espírita'), 'Hoy no muestra Instante espírita.');
assert(context.window.MENSAJES_VIDA_FELIZ.length === 200, 'No hay 200 mensajes.');
assert(context.window.INSTANTES_ESPIRITAS.length === 263, 'No hay 263 instantes.');
assert(context.window.INSTANTE_THEMES.length === 263, 'No hay 263 registros temáticos internos.');
assert(context.window.INSTANTE_CONFIG.intervalDays === 3, 'El intervalo destacado no es de tres días.');
assert(context.window.INSTANTE_CONFIG.featuredCycleIds.length === 263, 'El ciclo congelado no tiene 263 IDs.');

const hashChange = windowListeners.get('hashchange');
assert(hashChange, 'No se registró hashchange.');

for (const [hash, expected] of [
  ['#explorar', 'Dos caminos para acompañar tu día'],
  ['#favoritos', 'Tus favoritos'],
  ['#instantes', '263 imágenes'],
  ['#instantes/IE-0001', 'Una pausa para contemplar'],
  ['#fuentes', 'Trazabilidad'],
  ['#acerca', 'Un momento para tu camino'],
  ['#configuracion', 'Hazlo más cercano a ti'],
  ['#vida-feliz/mensaje/20', 'Vida Feliz · Mensaje N.º 20']
]) {
  context.location.hash = hash;
  hashChange();
  assert(app.innerHTML.includes(expected), `${hash} no contiene ${expected}`);
}

const full = fs.readdirSync(path.join(root, 'assets/images/instantes/full')).filter(name => name.endsWith('.webp'));
const thumb = fs.readdirSync(path.join(root, 'assets/images/instantes/thumb')).filter(name => name.endsWith('.webp'));
assert(full.length === 263, 'No hay 263 imágenes completas.');
assert(thumb.length === 263, 'No hay 263 miniaturas.');

console.log('Validación correcta', {
  mensajes: 200,
  instantes: 263,
  webpCompletas: full.length,
  miniaturas: thumb.length,
  rutasProbadas: 8
});
