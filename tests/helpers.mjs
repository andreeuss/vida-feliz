import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function makeNode(id = "") {
  return {
    id,
    hidden: true,
    innerHTML: "",
    textContent: "",
    value: "",
    dataset: {},
    style: {},
    classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
    setAttribute() {},
    removeAttribute() {},
    hasAttribute() { return false; },
    addEventListener() {},
    getBoundingClientRect() { return { top: 0 }; },
    focus() {},
    select() {},
    remove() {},
    setSelectionRange() {},
    closest() { return null; },
    matches() { return false; },
    querySelector() { return null; },
    querySelectorAll() { return []; }
  };
}

export function createLocalStorage(initial = {}, options = {}) {
  const values = new Map(Object.entries(initial).map(([key, value]) => [key, String(value)]));
  return {
    values,
    getItem(key) {
      if (options.throwOnGet) throw new Error("storage read denied");
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      if (options.throwOnSet) throw new Error("storage write denied");
      values.set(key, String(value));
    },
    removeItem(key) {
      if (options.throwOnRemove) throw new Error("storage remove denied");
      values.delete(key);
    }
  };
}

export function loadApp(options = {}) {
  const documentListeners = new Map();
  const windowListeners = new Map();
  const nodes = new Map();
  for (const id of ["app", "toast", "update-banner", "serene-exit", "local-notice"]) {
    nodes.set(id, makeNode(id));
  }
  const localStorage = options.localStorage || createLocalStorage();
  const sessionStorage = createLocalStorage();
  const location = {
    protocol: options.protocol || "https:",
    hostname: "example.test",
    hash: options.hash || "#hoy",
    href: "https://example.test/app/#hoy",
    replace(value) {
      this.href = value;
      this.hash = value.includes("#") ? "#" + value.split("#")[1] : "";
    },
    reload() {}
  };
  const navigator = {
    onLine: true,
    clipboard: undefined,
    ...options.navigator
  };
  const canvasFactory = options.createCanvas || (() => {
    const node = makeNode("canvas");
    node.getContext = () => ({ drawImage() {} });
    node.toBlob = callback => callback(new Blob(["jpeg"], { type: "image/jpeg" }));
    return node;
  });
  const document = {
    title: "",
    documentElement: { dataset: {}, style: {} },
    body: { classList: { toggle() {} }, appendChild() {} },
    getElementById(id) {
      if (!nodes.has(id)) nodes.set(id, makeNode(id));
      return nodes.get(id);
    },
    querySelectorAll() { return []; },
    querySelector(selector) {
      if (selector === 'meta[name="theme-color"]') return { setAttribute() {} };
      return null;
    },
    addEventListener(type, callback) { documentListeners.set(type, callback); },
    createElement(tag) {
      if (tag === "canvas") return canvasFactory();
      if (tag === "img" && options.createImage) return options.createImage();
      return makeNode(tag);
    },
    execCommand() { return true; }
  };
  const window = {
    MENSAJES_VIDA_FELIZ: undefined,
    INSTANTES_ESPIRITAS: undefined,
    INSTANTE_CONFIG: undefined,
    INSTANTE_THEMES: undefined,
    addEventListener(type, callback) { windowListeners.set(type, callback); },
    setInterval() { return 1; },
    setTimeout() { return 1; },
    clearTimeout() {},
    scrollY: 0,
    scrollTo() {},
    scrollBy() {},
    open() {},
    confirm() { return true; },
    isSecureContext: true,
    ...options.window
  };
  const FileClass = options.File || class TestFile extends Blob {
    constructor(parts, name, fileOptions = {}) {
      super(parts, fileOptions);
      this.name = name;
      this.lastModified = fileOptions.lastModified || 0;
    }
  };
  Object.assign(window, {
    window,
    document,
    location,
    navigator,
    localStorage,
    sessionStorage,
    requestAnimationFrame(callback) { callback(); },
    Date,
    Intl,
    URL,
    File: FileClass
  });
  const context = {
    console,
    Date,
    Intl,
    URL,
    File: FileClass,
    Blob,
    Image: options.Image || class {},
    Request,
    Response,
    Headers,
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
    fetch: options.fetch || (async () => new Response("", { status: 404 })),
    setTimeout() { return 1; },
    clearTimeout() {},
    setInterval() { return 1; },
    clearInterval() {},
    requestAnimationFrame(callback) { callback(); },
    confirm() { return true; },
    history: { scrollRestoration: "auto" },
    location,
    navigator,
    localStorage,
    sessionStorage,
    document,
    window
  };
  context.globalThis = context;
  vm.createContext(context);
  for (const file of [
    "data/mensajes.js",
    "data/instante-config.js",
    "data/instante-index.js",
    "data/instante-themes.js"
  ]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  let appSource = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const marker = '  document.addEventListener("DOMContentLoaded", init);';
  const exposed = `  window.__TEST__ = Object.freeze({
    STORAGE, state, migrateStorage, favoriteRecords, sanitizeFavoriteRecords,
    setFavoriteRecords, toggleFavorite, toggleInstantFavorite,
    validISODate, activeInstantBaseDate, bogotaCivilDate, civilDayNumber,
    instantCycleOrder, featuredInstantIdForDate, publicInstant, approvedInstantThemes,
    parseRoute, render, jpegFileFromWebpBlob, shareInstant, validateContent
  });
  ${options.initialize ? marker : ""}`;
  if (!appSource.includes(marker)) throw new Error("No se encontró el punto de inyección de pruebas.");
  appSource = appSource.replace(marker, exposed);
  vm.runInContext(appSource, context, { filename: "app.js" });
  if (options.initialize) {
    const ready = documentListeners.get("DOMContentLoaded");
    if (!ready) throw new Error("No se registró DOMContentLoaded.");
    ready();
  }
  return {
    context,
    window,
    document,
    location,
    navigator,
    localStorage,
    nodes,
    documentListeners,
    windowListeners,
    api: window.__TEST__
  };
}
