"use strict";

const VERSION = "4.1.0-final";
const CACHE_PREFIX = "vida-feliz-";
const CACHE_NAMES = Object.freeze({
  shell: `${CACHE_PREFIX}shell-${VERSION}`,
  data: `${CACHE_PREFIX}data-${VERSION}`,
  imageThumbs: `${CACHE_PREFIX}image-thumbs-v4.1-final`,
  imageFull: `${CACHE_PREFIX}image-full-v4.1-final`
});

const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./offline.html",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png"
];

const DATA = [
  "./data/mensajes.js",
  "./data/instante-catalog-manifest.js",
  "./data/instante-config.js",
  "./data/instante-index.js",
  "./data/instante-themes.js"
];

let favoriteInstantIds = new Set();
let featuredInstantId = null;

self.addEventListener("install", event => {
  event.waitUntil(Promise.all([
    caches.open(CACHE_NAMES.shell).then(cache => cache.addAll(SHELL)),
    caches.open(CACHE_NAMES.data).then(cache => cache.addAll(DATA))
  ]));
});

self.addEventListener("activate", event => {
  const keep = new Set(Object.values(CACHE_NAMES));
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith(CACHE_PREFIX) && !keep.has(key))
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

function validInstantId(value) {
  return /^IE-\d{4}$/.test(String(value || ""));
}

self.addEventListener("message", event => {
  if (!event.data) return;
  if (event.data.type === "SKIP_WAITING") self.skipWaiting();
  if (event.data.type === "FAVORITE_INSTANTS" && Array.isArray(event.data.ids)) {
    favoriteInstantIds = new Set(event.data.ids.map(String).filter(validInstantId));
  }
  if (event.data.type === "FEATURED_INSTANT") {
    featuredInstantId = validInstantId(event.data.id) ? String(event.data.id) : null;
  }
  if (event.data.type === "CACHE_INSTANT" && validInstantId(event.data.id)) {
    event.waitUntil(cacheInstantAssets(String(event.data.id)));
  }
});

function protectedImage(request) {
  const url = typeof request === "string" ? request : request.url;
  const match = String(url).match(/IE-\d{4}/);
  if (!match) return false;
  const id = match[0];
  return id === featuredInstantId || favoriteInstantIds.has(id);
}

async function trimCache(cacheName, maximum, protect) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  const removable = keys.filter(key => !(protect && protectedImage(key)));
  while (keys.length > maximum && removable.length) {
    const key = removable.shift();
    await cache.delete(key);
    const index = keys.findIndex(item => item.url === key.url);
    if (index >= 0) keys.splice(index, 1);
  }
}

async function putResponse(cacheName, request, response) {
  const cache = await caches.open(cacheName);
  await cache.put(request, response.clone());
}

async function safePut(cacheName, request, response, maximum, protect) {
  if (!response || response.status !== 200 || response.type === "opaque") return false;
  try {
    await putResponse(cacheName, request, response);
  } catch (error) {
    if (!error || error.name !== "QuotaExceededError") return false;
    await trimCache(CACHE_NAMES.imageFull, 20, true).catch(() => {});
    await trimCache(CACHE_NAMES.imageThumbs, 80, true).catch(() => {});
    try {
      await putResponse(cacheName, request, response);
    } catch (_) {
      return false;
    }
  }
  if (maximum) await trimCache(cacheName, maximum, protect).catch(() => {});
  return true;
}

async function fetchAndCache(request, cacheName, maximum, protect) {
  const response = await fetch(request);
  await safePut(cacheName, request, response, maximum, protect);
  return response;
}

async function cacheInstantAssets(id) {
  const entries = [
    {
      request: new Request(new URL(`./assets/images/instantes/thumb/${id}.webp`, self.registration.scope)),
      cacheName: CACHE_NAMES.imageThumbs,
      maximum: 120
    },
    {
      request: new Request(new URL(`./assets/images/instantes/full/${id}.webp`, self.registration.scope)),
      cacheName: CACHE_NAMES.imageFull,
      maximum: 36
    }
  ];
  await Promise.all(entries.map(async entry => {
    const cached = await caches.match(entry.request);
    if (cached) return;
    try {
      await fetchAndCache(entry.request, entry.cacheName, entry.maximum, true);
    } catch (_) {
      // El favorito continúa guardado aunque la red no esté disponible.
    }
  }));
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        const scopeUrl = new URL(self.registration.scope);
        const indexUrl = new URL("./index.html", scopeUrl);
        if (url.pathname === scopeUrl.pathname || url.pathname === indexUrl.pathname) {
          await safePut(CACHE_NAMES.shell, indexUrl, response);
        }
        return response;
      } catch (_) {
        return (await caches.match(new URL("./index.html", self.registration.scope))) ||
          caches.match(new URL("./offline.html", self.registration.scope));
      }
    })());
    return;
  }

  const isThumb = url.pathname.includes("/assets/images/instantes/thumb/");
  const isFull = url.pathname.includes("/assets/images/instantes/full/");
  const isData = url.pathname.includes("/data/");

  if (isThumb || isFull) {
    const cacheName = isThumb ? CACHE_NAMES.imageThumbs : CACHE_NAMES.imageFull;
    const maximum = isThumb ? 120 : 36;
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        return await fetchAndCache(request, cacheName, maximum, true);
      } catch (_) {
        return new Response("", { status: 504, statusText: "Offline" });
      }
    })());
    return;
  }

  if (isData) {
    const networkUpdate = fetchAndCache(request, CACHE_NAMES.data)
      .catch(() => null);
    event.waitUntil(networkUpdate.then(() => undefined));
    event.respondWith(caches.match(request).then(async cached => {
      if (cached) return cached;
      return (await networkUpdate) ||
        new Response("", { status: 504, statusText: "Offline" });
    }));
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      return await fetchAndCache(request, CACHE_NAMES.shell);
    } catch (_) {
      return new Response("", { status: 504, statusText: "Offline" });
    }
  })());
});
