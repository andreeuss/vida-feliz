(function () {
  "use strict";

  const CONFIG = Object.freeze({
    fechaBase: "2026-07-16",
    version: "4.1.0 Final",
    totalMensajes: 200,
    semillaBase: "vida-feliz-mensaje-diario",
    pageSize: 18,
    instantPageSize: 24,
    storagePrefix: "vida-feliz:"
  });

  const TOPICS = Object.freeze([
    { name: "Amor y fraternidad", icon: "heart", description: "Amistad, solidaridad, bondad y servicio al prójimo." },
    { name: "Paz y serenidad", icon: "leaf", description: "Calma, prudencia, silencio y equilibrio interior." },
    { name: "Fe y oración", icon: "spark", description: "Confianza en Dios, esperanza y vida espiritual." },
    { name: "Perdón y reconciliación", icon: "hands", description: "Tolerancia, reparación y liberación del resentimiento." },
    { name: "Autoconocimiento", icon: "compass", description: "Conciencia, identidad y transformación íntima." },
    { name: "Disciplina y voluntad", icon: "target", description: "Hábitos, orden, perseverancia y responsabilidad." },
    { name: "Trabajo y servicio", icon: "work", description: "Deber, compromiso, utilidad y construcción del bien." },
    { name: "Pensamientos y emociones", icon: "mind", description: "Optimismo, ansiedad, tristeza y educación emocional." },
    { name: "Familia y convivencia", icon: "home", description: "Hogar, hijos, respeto y relaciones cercanas." },
    { name: "Salud y bienestar", icon: "wellness", description: "Cuidado del cuerpo, descanso y vida saludable." },
    { name: "Sabiduría y aprendizaje", icon: "book", description: "Estudio, escucha, reflexión y experiencia." },
    { name: "Propósito y evolución", icon: "path", description: "Sentido de vida, crecimiento y progreso espiritual." }
  ]);

  const APPEARANCES = Object.freeze({
    luz: { label: "Luz", themeColor: "#58745f" },
    naturaleza: { label: "Naturaleza", themeColor: "#52735b" },
    amanecer: { label: "Amanecer", themeColor: "#9a7046" },
    bosque: { label: "Bosque", themeColor: "#203329" },
    noche: { label: "Noche", themeColor: "#1b2227" }
  });

  const FONT_LABELS = Object.freeze({ small: "Pequeño", comfortable: "Cómodo", large: "Grande" });
  const RATE_OPTIONS = Object.freeze({ slow: { label: "Pausada", value: 0.82 }, normal: { label: "Normal", value: 0.94 }, fast: { label: "Ligeramente rápida", value: 1.08 } });

  const messages = Array.isArray(window.MENSAJES_VIDA_FELIZ) ? window.MENSAJES_VIDA_FELIZ : [];
  const instants = Array.isArray(window.INSTANTES_ESPIRITAS) ? window.INSTANTES_ESPIRITAS : [];
  const instantThemes = Array.isArray(window.INSTANTE_THEMES) ? window.INSTANTE_THEMES : [];
  const instantConfig = window.INSTANTE_CONFIG || {
    contentReleaseId: "instantes-v1",
    catalogVersion: "1.0.0",
    baseDate: "2026-07-28",
        intervalDays: 3,
    timeZone: "America/Bogota",
    namespace: "interval:instantes",
    featuredCycleIds: []
  };
  const app = document.getElementById("app");
  const toast = document.getElementById("toast");
  const updateBanner = document.getElementById("update-banner");
  const sereneExit = document.getElementById("serene-exit");
  const featuredCycleIds = Object.freeze(
    (Array.isArray(instantConfig.featuredCycleIds) ? instantConfig.featuredCycleIds : [])
      .map(String)
      .filter(function (id, index, values) {
        return /^IE-\d{4}$/.test(id) && values.indexOf(id) === index && instants.some(function (item) { return item.id === id; });
      })
  );
  const instantCycleCache = new Map();

  const state = {
    explore: { query: "", sort: "asc", page: 1 },
    instantExplore: { query: "", theme: "all" },
    instantPage: 1,
    favoriteFilter: "all",
    updateReloading: false,
    speakingMessageId: null,
    speakingPreview: false,
    speechPaused: false,
    currentUtterance: null,
    voices: [],
    installingWorker: null,
    sharingInstantId: null,
    toastTimer: null,
    midnightTimer: null,
    searchTimer: null,
    serene: false,
    scrollPositions: new Map(),
    currentRouteKey: location.hash || "#hoy"
  };

  const STORAGE = Object.freeze({
    favorites: CONFIG.storagePrefix + "favorites",
    read: CONFIG.storagePrefix + "read",
    appearance: CONFIG.storagePrefix + "appearance-v2",
    font: CONFIG.storagePrefix + "font-v2",
    voice: CONFIG.storagePrefix + "voice-v2",
    rate: CONFIG.storagePrefix + "rate-v2",
    favoritesV4: CONFIG.storagePrefix + "favorites-v4",
    instantSeen: CONFIG.storagePrefix + "instant-seen-v1",
    catalogNotice: CONFIG.storagePrefix + "instant-anchor-notice-v1",
    migrationMarker: CONFIG.storagePrefix + "migration-v4.1-complete",
    migrationBackup: CONFIG.storagePrefix + "migration-backup-v4.1"
  });

  function icon(name, filled) {
    const attrs = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    const icons = {
      sun: `<svg ${attrs}><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"></path></svg>`,
      grid: `<svg ${attrs}><rect x="3" y="3" width="7" height="7" rx="2"></rect><rect x="14" y="3" width="7" height="7" rx="2"></rect><rect x="3" y="14" width="7" height="7" rx="2"></rect><rect x="14" y="14" width="7" height="7" rx="2"></rect></svg>`,
      book: `<svg ${attrs}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5Z"></path><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5Z"></path></svg>`,
      heart: filled ? `<svg ${attrs} fill="currentColor" stroke="currentColor"><path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 1 0-7.6 7.6l1.2 1.2L12 21l7.6-7.6 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z"></path></svg>` : `<svg ${attrs}><path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 1 0-7.6 7.6l1.2 1.2L12 21l7.6-7.6 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z"></path></svg>`,
      more: `<svg ${attrs}><circle cx="5" cy="12" r="1"></circle><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle></svg>`,
      share: `<svg ${attrs}><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"></path></svg>`,
      volume: `<svg ${attrs}><path d="M11 5 6 9H3v6h3l5 4Z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"></path></svg>`,
      stop: `<svg ${attrs}><rect x="6" y="6" width="12" height="12" rx="2"></rect></svg>`,
      arrowLeft: `<svg ${attrs}><path d="m15 18-6-6 6-6"></path></svg>`,
      arrowRight: `<svg ${attrs}><path d="m9 18 6-6-6-6"></path></svg>`,
      search: `<svg ${attrs}><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg>`,
      leaf: `<svg ${attrs}><path d="M20 4c-8 0-14 4-14 10 0 3 2 5 5 5 6 0 9-7 9-15Z"></path><path d="M4 21c2-5 6-9 12-12"></path></svg>`,
      spark: `<svg ${attrs}><path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6Z"></path><path d="m18.5 15 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"></path></svg>`,
      hands: `<svg ${attrs}><path d="M7 11V5a2 2 0 1 1 4 0v5"></path><path d="M11 9V4a2 2 0 1 1 4 0v6"></path><path d="M15 8V6a2 2 0 1 1 4 0v7c0 5-3 8-8 8-4 0-7-2-8-5l-1-3a2 2 0 0 1 3.7-1.5L7 14"></path></svg>`,
      compass: `<svg ${attrs}><circle cx="12" cy="12" r="9"></circle><path d="m15.5 8.5-2 5-5 2 2-5Z"></path></svg>`,
      target: `<svg ${attrs}><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.5"></circle></svg>`,
      work: `<svg ${attrs}><rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"></path></svg>`,
      mind: `<svg ${attrs}><path d="M9.5 4.5A3.5 3.5 0 0 0 6 8v1a3 3 0 0 0-2 2.8A3.2 3.2 0 0 0 7.2 15H8v2a3 3 0 0 0 3 3V4a3 3 0 0 0-1.5.5Z"></path><path d="M14.5 4.5A3.5 3.5 0 0 1 18 8v1a3 3 0 0 1 2 2.8 3.2 3.2 0 0 1-3.2 3.2H16v2a3 3 0 0 1-3 3V4a3 3 0 0 1 1.5.5Z"></path></svg>`,
      home: `<svg ${attrs}><path d="m3 11 9-8 9 8"></path><path d="M5 10v10h14V10M9 20v-6h6v6"></path></svg>`,
      wellness: `<svg ${attrs}><path d="M20 12a8 8 0 1 1-16 0"></path><path d="M12 2v10M8 6h8"></path><path d="M7 17c1.5-1 3.2-1.5 5-1.5s3.5.5 5 1.5"></path></svg>`,
      path: `<svg ${attrs}><circle cx="6" cy="18" r="2"></circle><circle cx="18" cy="6" r="2"></circle><path d="M8 18c5 0 2-8 7-8h1M6 16V5h6"></path></svg>`,
      trash: `<svg ${attrs}><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"></path></svg>`,
      info: `<svg ${attrs}><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5M12 8h.01"></path></svg>`,
      close: `<svg ${attrs}><path d="m6 6 12 12M18 6 6 18"></path></svg>`,
      eye: `<svg ${attrs}><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg>`,
      palette: `<svg ${attrs}><path d="M12 3a9 9 0 0 0 0 18h1.2a2 2 0 0 0 1.7-3 2 2 0 0 1 1.7-3H18a3 3 0 0 0 3-3 9 9 0 0 0-9-9Z"></path><circle cx="7.5" cy="10" r=".8" fill="currentColor"></circle><circle cx="10" cy="6.8" r=".8" fill="currentColor"></circle><circle cx="14" cy="6.8" r=".8" fill="currentColor"></circle><circle cx="16.5" cy="10" r=".8" fill="currentColor"></circle></svg>`,
      play: `<svg ${attrs}><path d="m9 7 8 5-8 5Z"></path></svg>`,
      pause: `<svg ${attrs}><path d="M8 6v12M16 6v12"></path></svg>`,
      image: `<svg ${attrs}><rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="m21 15-5-5L5 21"></path></svg>`
    };
    return icons[name] || icons.info;
  }

  function fillStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach(function (node) {
      node.innerHTML = icon(node.dataset.icon);
    });
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>'"]/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char];
    });
  }

  function normalizeText(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }

  function showToast(message) {
    clearTimeout(state.toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    state.toastTimer = setTimeout(function () { toast.hidden = true; }, 3000);
  }

  function getStoredValue(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value == null ? fallback : value;
    } catch (_) {
      return fallback;
    }
  }

  function setStoredValue(key, value) {
    try { localStorage.setItem(key, value); } catch (_) { /* almacenamiento no disponible */ }
  }

  function getStoredArray(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed.map(Number).filter(Number.isFinite) : [];
    } catch (_) {
      return [];
    }
  }

  function setStoredArray(key, values) {
    try { localStorage.setItem(key, JSON.stringify(Array.from(new Set(values)))); } catch (_) { /* almacenamiento no disponible */ }
  }

  function validFavoriteRecord(record) {
    if (!record || !["vida-feliz", "instante-espirita"].includes(record.type)) return false;
    if (record.type === "vida-feliz") {
      return Number.isInteger(Number(record.id)) && Boolean(messageById(Number(record.id)));
    }
    return /^IE-\d{4}$/.test(String(record.id)) && Boolean(instantById(String(record.id)));
  }

  function sanitizeFavoriteRecords(records) {
    const clean = [];
    const seen = new Set();
    (Array.isArray(records) ? records : []).forEach(function (record) {
      if (!validFavoriteRecord(record)) return;
      const normalizedId = record.type === "vida-feliz" ? Number(record.id) : String(record.id);
      const key = record.type + ":" + normalizedId;
      if (seen.has(key)) return;
      seen.add(key);
      clean.push({
        type: record.type,
        id: normalizedId,
        savedAt: Number.isFinite(Date.parse(record.savedAt)) ? record.savedAt : new Date().toISOString()
      });
    });
    return clean;
  }

  function persistFavoriteRecords(records) {
    const clean = sanitizeFavoriteRecords(records);
    const serialized = JSON.stringify(clean);
    localStorage.setItem(STORAGE.favoritesV4, serialized);
    if (localStorage.getItem(STORAGE.favoritesV4) !== serialized) throw new Error("No fue posible verificar los favoritos.");
    setStoredArray(STORAGE.favorites, clean.filter(function (item) { return item.type === "vida-feliz"; }).map(function (item) { return Number(item.id); }));
    return clean;
  }

  function migrationSnapshot() {
    const keys = [
      STORAGE.favorites,
      STORAGE.favoritesV4,
      STORAGE.read,
      CONFIG.storagePrefix + "theme",
      STORAGE.appearance,
      CONFIG.storagePrefix + "font",
      STORAGE.font,
      STORAGE.voice,
      STORAGE.rate
    ];
    const values = {};
    keys.forEach(function (key) { values[key] = localStorage.getItem(key); });
    return { version: "4.1", createdAt: new Date().toISOString(), values: values };
  }

  function migrateStorage() {
    try {
      if (localStorage.getItem(STORAGE.migrationMarker) === "1") return true;
      if (!localStorage.getItem(STORAGE.migrationBackup)) {
        localStorage.setItem(STORAGE.migrationBackup, JSON.stringify(migrationSnapshot()));
      }

      let current = [];
      try {
        const parsed = JSON.parse(localStorage.getItem(STORAGE.favoritesV4) || "[]");
        if (Array.isArray(parsed)) current = parsed;
      } catch (_) { /* se recupera desde favoritos heredados */ }

      const migrated = getStoredArray(STORAGE.favorites).map(function (id) {
        return { type: "vida-feliz", id: Number(id), savedAt: new Date().toISOString() };
      });
      persistFavoriteRecords(current.concat(migrated));

      const oldTheme = localStorage.getItem(CONFIG.storagePrefix + "theme");
      if (!localStorage.getItem(STORAGE.appearance) && oldTheme) {
        localStorage.setItem(STORAGE.appearance, oldTheme === "dark" ? "noche" : "luz");
      }
      const oldFont = localStorage.getItem(CONFIG.storagePrefix + "font");
      if (!localStorage.getItem(STORAGE.font) && oldFont) {
        localStorage.setItem(STORAGE.font, oldFont === "normal" ? "comfortable" : oldFont);
      }
      localStorage.setItem(STORAGE.migrationMarker, "1");
      return true;
    } catch (_) {
      return false;
    }
  }

  function recoverFavoriteRecords() {
    try {
      const backup = JSON.parse(localStorage.getItem(STORAGE.migrationBackup) || "null");
      if (!backup || !backup.values) return [];
      const v4Raw = backup.values[STORAGE.favoritesV4];
      if (v4Raw) {
        const v4Records = JSON.parse(v4Raw);
        if (Array.isArray(v4Records)) return sanitizeFavoriteRecords(v4Records);
      }
      const legacyRaw = backup.values[STORAGE.favorites];
      const legacy = JSON.parse(legacyRaw || "[]");
      return sanitizeFavoriteRecords((Array.isArray(legacy) ? legacy : []).map(function (id) {
        return { type: "vida-feliz", id: Number(id), savedAt: backup.createdAt };
      }));
    } catch (_) {
      return [];
    }
  }

  function favoriteRecords() {
    migrateStorage();
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE.favoritesV4) || "null");
      if (Array.isArray(existing)) return sanitizeFavoriteRecords(existing);
    } catch (_) { /* recuperar desde el respaldo */ }
    const recovered = recoverFavoriteRecords();
    try { persistFavoriteRecords(recovered); } catch (_) { /* lectura disponible aun sin escritura */ }
    return recovered;
  }

  function setFavoriteRecords(records) {
    try {
      persistFavoriteRecords(records);
      return true;
    } catch (_) {
      return false;
    }
  }

  function favorites() {
    return favoriteRecords().filter(function (item) { return item.type === "vida-feliz"; }).map(function (item) { return Number(item.id); });
  }

  function instantFavorites() {
    return favoriteRecords().filter(function (item) { return item.type === "instante-espirita"; }).map(function (item) { return String(item.id); });
  }

  function readMessages() { return getStoredArray(STORAGE.read); }
  function isFavorite(id) { return favorites().includes(Number(id)); }
  function isInstantFavorite(id) { return instantFavorites().includes(String(id)); }

  function markRead(id) {
    const values = readMessages();
    if (!values.includes(Number(id))) {
      values.push(Number(id));
      setStoredArray(STORAGE.read, values);
    }
  }

  function toggleFavorite(id) {
    const keyId = Number(id);
    const records = favoriteRecords();
    const index = records.findIndex(function (item) { return item.type === "vida-feliz" && Number(item.id) === keyId; });
    const removing = index >= 0;
    if (index >= 0) {
      records.splice(index, 1);
    } else {
      records.push({ type: "vida-feliz", id: keyId, savedAt: new Date().toISOString() });
    }
    if (!setFavoriteRecords(records)) {
      showToast("No fue posible actualizar los favoritos.");
      return;
    }
    showToast(removing ? "Mensaje retirado de favoritos." : "Mensaje guardado en favoritos.");
    render({ preserveScroll: true });
  }

  function toggleInstantFavorite(id) {
    const keyId = String(id);
    const records = favoriteRecords();
    const index = records.findIndex(function (item) { return item.type === "instante-espirita" && String(item.id) === keyId; });
    const removing = index >= 0;
    if (index >= 0) {
      records.splice(index, 1);
    } else {
      records.push({ type: "instante-espirita", id: keyId, savedAt: new Date().toISOString() });
    }
    if (!setFavoriteRecords(records)) {
      showToast("No fue posible actualizar los favoritos.");
      return;
    }
    showToast(removing ? "Instante retirado de favoritos." : "Instante guardado en favoritos.");
    if (!removing) cacheInstantForOffline(keyId);
    syncInstantCachePreferences();
    render({ preserveScroll: true });
  }

  function localDayNumber(date) {
    return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  }

  function parseBaseDate() {
    const parts = CONFIG.fechaBase.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function elapsedDays(date) {
    return localDayNumber(date || new Date()) - localDayNumber(parseBaseDate());
  }

  function hashSeed(value) {
    let hash = 2166136261;
    const text = String(value);
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededRandom(seed) {
    let stateValue = seed >>> 0;
    return function () {
      stateValue += 0x6D2B79F5;
      let value = stateValue;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffledMessageIds(cycleNumber) {
    const ids = Array.from({ length: CONFIG.totalMensajes }, function (_, index) { return index + 1; });
    const random = seededRandom(hashSeed(CONFIG.semillaBase + ":" + cycleNumber));
    for (let index = ids.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      const current = ids[index];
      ids[index] = ids[swapIndex];
      ids[swapIndex] = current;
    }
    if (cycleNumber > 0) {
      const previous = shuffledMessageIds(cycleNumber - 1);
      if (previous[previous.length - 1] === ids[0]) {
        const swapIndex = ids.length > 1 ? 1 : 0;
        const current = ids[0];
        ids[0] = ids[swapIndex];
        ids[swapIndex] = current;
      }
    }
    return ids;
  }

  function dailyMessageId(date) {
    const days = elapsedDays(date || new Date());
    const cycleNumber = Math.floor(days / CONFIG.totalMensajes);
    const position = ((days % CONFIG.totalMensajes) + CONFIG.totalMensajes) % CONFIG.totalMensajes;
    return shuffledMessageIds(cycleNumber)[position];
  }

  function dailyMessage(date) { return messageById(dailyMessageId(date || new Date())); }


  function validISODate(value) {
    const text = String(value || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
    const parts = text.split("-").map(Number);
    const parsed = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    return parsed.getUTCFullYear() === parts[0] &&
      parsed.getUTCMonth() === parts[1] - 1 &&
      parsed.getUTCDate() === parts[2];
  }

  function activeInstantBaseDate() {
    if (validISODate(instantConfig.baseDate)) return instantConfig.baseDate;
    return validISODate(instantConfig.devBaseDate) ? instantConfig.devBaseDate : "2026-07-20";
  }

  function bogotaCivilDate(date) {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: instantConfig.timeZone || "America/Bogota",
      year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(date || new Date());
    const values = {};
    parts.forEach(function (part) { values[part.type] = part.value; });
    return values.year + "-" + values.month + "-" + values.day;
  }

  function civilDayNumber(isoDate) {
    const parts = String(isoDate).split("-").map(Number);
    return Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000);
  }

  function shuffledInstantIds(cycleNumber, retry) {
    const ids = featuredCycleIds.slice();
    const seedText = (instantConfig.namespace || "featured:instantes:v1") + ":" + cycleNumber + ":" + (retry || 0);
    const random = seededRandom(hashSeed(seedText));
    for (let index = ids.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      const current = ids[index];
      ids[index] = ids[swapIndex];
      ids[swapIndex] = current;
    }
    return ids;
  }

  function instantCycleOrder(cycleNumber) {
    if (instantCycleCache.has(cycleNumber)) return instantCycleCache.get(cycleNumber).slice();
    const adjacent = cycleNumber > 0 ? instantCycleOrder(cycleNumber - 1) : (cycleNumber < 0 ? instantCycleOrder(cycleNumber + 1) : null);
    for (let retry = 0; retry < 5; retry += 1) {
      const candidate = shuffledInstantIds(cycleNumber, retry);
      const boundarySafe = !adjacent || (cycleNumber > 0
        ? candidate[0] !== adjacent[adjacent.length - 1]
        : candidate[candidate.length - 1] !== adjacent[0]);
      const orderSafe = !adjacent || candidate.join("|") !== adjacent.join("|");
      if (boundarySafe && orderSafe) {
        instantCycleCache.set(cycleNumber, candidate.slice());
        return candidate;
      }
    }
    const order = shuffledInstantIds(cycleNumber, 5);
    if (adjacent && order.length > 1) {
      if (cycleNumber > 0 && order[0] === adjacent[adjacent.length - 1]) order.push(order.shift());
      if (cycleNumber < 0 && order[order.length - 1] === adjacent[0]) order.unshift(order.pop());
    }
    instantCycleCache.set(cycleNumber, order.slice());
    return order;
  }

  function featuredInstantIdForDate(date) {
    if (!featuredCycleIds.length) return null;
    const today = bogotaCivilDate(date || new Date());
    const intervalDays = Number(instantConfig.intervalDays);
    const elapsed = civilDayNumber(today) - civilDayNumber(activeInstantBaseDate());
    const period = Math.floor(elapsed / intervalDays);
    const cycleLength = featuredCycleIds.length;
    const cycleNumber = Math.floor(period / cycleLength);
    const position = ((period % cycleLength) + cycleLength) % cycleLength;
    return instantCycleOrder(cycleNumber)[position];
  }

  function instantById(id) {
    return instants.find(function (item) { return item.id === String(id); });
  }

  function featuredInstant(date) {
    return instantById(featuredInstantIdForDate(date || new Date()));
  }

  function instantAlt(item) {
    return item && item.metadataComplete && item.altText ? item.altText : "Imagen de Instante espírita número " + (item ? item.sourceFileNumber : "");
  }

  function approvedInstantThemes(id) {
    const record = instantThemes.find(function (item) { return item && item.id === String(id); });
    if (!record || record.status !== "Aprobado") return [];
    return Array.from(new Set([record.primaryTheme].concat(record.secondaryThemes || []).filter(Boolean))).slice(0, 3);
  }

  function publicInstant(item) {
    if (!item) return null;
    const verifiedMetadata = item.metadataComplete === true;
    return {
      id: item.id,
      sourceFileNumber: item.sourceFileNumber,
      thumbnail: item.thumbnail,
      full: item.full,
      author: verifiedMetadata ? item.author || null : null,
      work: verifiedMetadata ? item.work || null : null,
      text: verifiedMetadata ? item.text || null : null,
      themes: approvedInstantThemes(item.id),
      altText: instantAlt(item)
    };
  }

  function scheduleMidnightRefresh() {
    clearTimeout(state.midnightTimer);
    const now = new Date();
    const civil = bogotaCivilDate(now).split("-").map(Number);
    const next = new Date(Date.UTC(civil[0], civil[1] - 1, civil[2] + 1, 5, 0, 2));
    state.midnightTimer = setTimeout(function () {
      render({ preserveScroll: true });
      scheduleMidnightRefresh();
    }, Math.max(1000, next.getTime() - now.getTime()));
  }

  function getGreeting(date) {
    const hour = (date || new Date()).getHours();
    if (hour >= 5 && hour < 12) return "Bendecido día";
    if (hour >= 12 && hour < 19) return "Bendecida tarde";
    return "Bendecida noche";
  }

  function scheduleGreetingRefresh() {
    window.setInterval(function () {
      const eyebrow = document.querySelector(".hero .eyebrow");
      if (eyebrow && parseRoute().name === "hoy") eyebrow.textContent = getGreeting();
    }, 60000);
  }

  function formatDate(date) {
    const value = new Intl.DateTimeFormat("es-CO", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(date || new Date());
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  function paragraphs(text) {
    return String(text || "").split(/\n\s*\n/).filter(Boolean).map(function (paragraph) {
      return "<p>" + escapeHtml(paragraph.trim()) + "</p>";
    }).join("");
  }

  function messageById(id) {
    return messages.find(function (message) { return Number(message.numeroOriginal) === Number(id); });
  }

  function topicSlug(value) {
    return normalizeText(value).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function topicFromSlug(slug) {
    if (slug === "todos") return "__all__";
    const topic = TOPICS.find(function (item) { return topicSlug(item.name) === slug; });
    return topic ? topic.name : null;
  }

  function linkedTopics(message) {
    const all = [message.temaPrincipal].concat(message.temasSecundarios || []).filter(Boolean);
    return Array.from(new Set(all));
  }

  function messageActions(message, includeSerene) {
    const favorite = isFavorite(message.numeroOriginal);
    const speaking = state.speakingMessageId === message.numeroOriginal;
    return `
      <div class="message-actions" aria-label="Acciones del mensaje">
        <button class="action-button ${favorite ? "active" : ""}" type="button" data-action="favorite" data-id="${message.numeroOriginal}" aria-pressed="${favorite}">
          ${icon("heart", favorite)}<span>${favorite ? "Guardado" : "Guardar"}</span>
        </button>
        <button class="action-button ${speaking ? "active" : ""}" type="button" data-action="${speaking ? "stop-speech" : "speak"}" data-id="${message.numeroOriginal}">
          ${icon(speaking ? "stop" : "volume")}<span>${speaking ? "Detener" : "Escuchar"}</span>
        </button>
        <button class="action-button" type="button" data-action="share" data-id="${message.numeroOriginal}">
          ${icon("share")}<span>Compartir</span>
        </button>
        ${includeSerene ? `<button class="action-button" type="button" data-action="enter-serene">${icon("eye")}<span>Lectura serena</span></button>` : ""}
      </div>`;
  }

  function messageReader(message, options) {
    const opts = options || {};
    markRead(message.numeroOriginal);
    const secondaryTopics = linkedTopics(message).filter(function (topic) { return topic !== message.temaPrincipal; });
    const previous = message.numeroOriginal === 1 ? CONFIG.totalMensajes : message.numeroOriginal - 1;
    const next = message.numeroOriginal === CONFIG.totalMensajes ? 1 : message.numeroOriginal + 1;
    return `
      <article class="message-reader" aria-labelledby="message-title-${message.numeroOriginal}">
        <header class="message-meta">
          <h2 id="message-title-${message.numeroOriginal}" class="message-number">Mensaje N.º ${message.numeroOriginal}</h2>
          <a class="theme-pill" href="#vida-feliz/tema/${topicSlug(message.temaPrincipal)}">${escapeHtml(message.temaPrincipal)}</a>
        </header>
        <div class="message-text">${paragraphs(message.textoRevisado || message.textoOriginal)}</div>
        ${secondaryTopics.length ? `<div class="secondary-themes" aria-label="Temas relacionados">${secondaryTopics.map(function (topic) { return `<span>${escapeHtml(topic)}</span>`; }).join("")}</div>` : ""}
        ${messageActions(message, opts.serene !== false)}
        <aside class="reflection">
          <h3>Reflexión para tu día</h3>
          <p>${escapeHtml(message.reflexion || message.preguntaReflexion || "¿Qué enseñanza de este mensaje puedes llevar hoy a tu vida?")}</p>
        </aside>
        <p class="source-note">
          <strong>Vida Feliz · Mensaje N.º ${message.numeroOriginal}</strong>
          <span>Espíritu: Joanna de Ângelis · Psicografía: Divaldo Pereira Franco</span>
        </p>
      </article>
      ${opts.navigation ? `
        <nav class="day-navigation" aria-label="Navegación entre mensajes">
          <a href="#vida-feliz/mensaje/${previous}">${icon("arrowLeft")}<span>Mensaje ${previous}</span></a>
          <a class="today-link" href="#hoy">Volver a hoy</a>
          <a class="next" href="#vida-feliz/mensaje/${next}"><span>Mensaje ${next}</span>${icon("arrowRight")}</a>
        </nav>` : ""}`;
  }

  function messageCard(message, favoriteView) {
    const favorite = isFavorite(message.numeroOriginal);
    const excerpt = String(message.textoRevisado || message.textoOriginal).replace(/\s+/g, " ").trim();
    return `
      <article class="message-card">
        <div class="card-top">
          <span class="card-number">Mensaje N.º ${message.numeroOriginal}</span>
          <button class="favorite-mini ${favorite ? "active" : ""}" type="button" data-action="favorite" data-id="${message.numeroOriginal}" aria-label="${favorite ? "Quitar" : "Guardar"} mensaje ${message.numeroOriginal} ${favorite ? "de" : "en"} favoritos" aria-pressed="${favorite}">${icon("heart", favorite)}</button>
        </div>
        <p class="card-excerpt">${escapeHtml(excerpt)}</p>
        <footer class="card-footer">
          <span class="card-theme">${escapeHtml(message.temaPrincipal)}</span>
          <a class="open-link" href="#vida-feliz/mensaje/${message.numeroOriginal}">Leer completo →</a>
        </footer>
        ${favoriteView ? `<div class="favorite-actions">
          <button class="action-button" type="button" data-action="share" data-id="${message.numeroOriginal}">${icon("share")}<span>Compartir</span></button>
          <button class="action-button" type="button" data-action="speak" data-id="${message.numeroOriginal}">${icon("volume")}<span>Escuchar</span></button>
        </div>` : ""}
      </article>`;
  }

  function emptyState(iconName, title, description, buttonText, action) {
    return `<div class="empty-state"><span class="empty-icon">${icon(iconName)}</span><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p><button class="secondary-button" type="button" data-action="${action}">${escapeHtml(buttonText)}</button></div>`;
  }

  function topicCount(topicName) {
    return messages.filter(function (message) { return linkedTopics(message).includes(topicName); }).length;
  }

  function searchMessages(source) {
    const query = normalizeText(state.explore.query);
    return source.filter(function (message) {
      if (!query) return true;
      const haystack = normalizeText([
        message.numeroOriginal,
        message.textoRevisado || message.textoOriginal,
        message.temaPrincipal,
        ...(message.temasSecundarios || []),
        ...(message.palabrasClave || [])
      ].join(" "));
      return haystack.includes(query);
    }).sort(function (a, b) {
      return state.explore.sort === "asc" ? a.numeroOriginal - b.numeroOriginal : b.numeroOriginal - a.numeroOriginal;
    });
  }

  function exploreForm(compact) {
    return `
      <form id="explore-form" class="explore-panel" role="search">
        <div class="explore-form">
          <div class="field">
            <label for="explore-query">¿Qué deseas encontrar?</label>
            <div class="input-wrap">${icon("search")}<input id="explore-query" name="query" type="search" value="${escapeHtml(state.explore.query)}" placeholder="Ejemplo: paciencia, oración o 112" autocomplete="off"></div>
          </div>
          <div class="field">
            <label for="explore-sort">Orden</label>
            <select id="explore-sort" name="sort"><option value="asc" ${state.explore.sort === "asc" ? "selected" : ""}>1 → 200</option><option value="desc" ${state.explore.sort === "desc" ? "selected" : ""}>200 → 1</option></select>
          </div>
          <button class="secondary-button" type="button" data-action="clear-search">Limpiar</button>
        </div>
        ${compact ? "" : `<p class="explore-help">Puedes buscar por palabra, frase, número o tema. No importa si escribes con o sin tildes.</p>`}
      </form>`;
  }

  function bindExploreForm(rerenderFunction) {
    const form = document.getElementById("explore-form");
    if (!form) return;
    form.addEventListener("input", function (event) {
      if (event.target.name !== "query") return;
      clearTimeout(state.searchTimer);
      const value = event.target.value;
      state.searchTimer = setTimeout(function () {
        state.explore.query = value;
        state.explore.page = 1;
        rerenderFunction(true);
        const input = document.getElementById("explore-query");
        if (input) {
          input.focus();
          input.setSelectionRange(input.value.length, input.value.length);
        }
      }, 170);
    });
    form.addEventListener("change", function (event) {
      if (event.target.name === "sort") {
        state.explore.sort = event.target.value;
        state.explore.page = 1;
        rerenderFunction(true);
      }
    });
    form.addEventListener("submit", function (event) { event.preventDefault(); });
  }

  function syncInstantCachePreferences() {
    if (!("serviceWorker" in navigator)) return;
    const payloads = [
      { type: "FAVORITE_INSTANTS", ids: instantFavorites() },
      { type: "FEATURED_INSTANT", id: featuredInstantIdForDate() }
    ];
    const send = function (worker) {
      if (!worker) return;
      payloads.forEach(function (payload) { worker.postMessage(payload); });
    };
    if (navigator.serviceWorker.controller) send(navigator.serviceWorker.controller);
    if (navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(function (registration) { send(registration.active); }).catch(function () {});
  }

  function cacheInstantForOffline(id) {
    if (!("serviceWorker" in navigator) || !/^IE-\d{4}$/.test(String(id))) return;
    const payload = { type: "CACHE_INSTANT", id: String(id) };
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage(payload);
      return;
    }
    navigator.serviceWorker.ready.then(function (registration) {
      if (registration.active) registration.active.postMessage(payload);
    }).catch(function () {});
  }

  function instantActions(item) {
    const favorite = isInstantFavorite(item.id);
    const sharing = state.sharingInstantId === item.id;
    return `
      <div class="message-actions" aria-label="Acciones de Instante espírita">
        <button class="action-button ${favorite ? "active" : ""}" type="button" data-action="instant-favorite" data-id="${item.id}" aria-pressed="${favorite}">
          ${icon("heart", favorite)}<span>${favorite ? "Guardado" : "Guardar"}</span>
        </button>
        <button class="action-button" type="button" data-action="instant-share" data-id="${item.id}" ${sharing ? 'disabled aria-busy="true"' : ""}>
          ${icon("share")}<span>${sharing ? "Preparando…" : "Compartir"}</span>
        </button>
      </div>`;
  }

  function instantMetadata(item) {
    const lines = [];
    if (item.author) lines.push(`<span><strong>Autor o Espíritu:</strong> ${escapeHtml(item.author)}</span>`);
    if (item.work) lines.push(`<span><strong>Obra:</strong> ${escapeHtml(item.work)}</span>`);
    return lines.length ? `<p class="instant-meta">${lines.join("")}</p>` : "";
  }

  function featuredInstantCard(item) {
    if (!item) return "";
    const instant = publicInstant(item);
    return `
      <section class="featured-instant" aria-labelledby="featured-instant-title">
        <div class="section-row instant-heading">
          <div>
            <p class="eyebrow">Una imagen para tres días</p>
            <h2 id="featured-instant-title" class="section-title">Instante espírita</h2>
            <p>Una pausa visual compartida por toda la comunidad que cambia cada tres días.</p>
          </div>
          <a class="text-button" href="#instantes">Ver galería</a>
        </div>
        <a class="featured-instant-image" href="#instantes/${instant.id}" aria-label="Ampliar ${escapeHtml(instant.altText)}">
          <img src="./${escapeHtml(instant.full)}" alt="${escapeHtml(instant.altText)}" loading="lazy" decoding="async" width="1080" height="1080">
        </a>
        ${instantMetadata(instant)}
        ${instantActions(instant)}
      </section>`;
  }

  function instantCard(item) {
    const instant = publicInstant(item);
    const favorite = isInstantFavorite(instant.id);
    return `
      <article class="instant-card">
        <a href="#instantes/${instant.id}" class="instant-thumb-link" aria-label="Abrir ${escapeHtml(instant.altText)}">
          <img src="./${escapeHtml(instant.thumbnail)}" alt="${escapeHtml(instant.altText)}" loading="lazy" decoding="async" width="360" height="360">
        </a>
        <div class="instant-card-footer">
          <span>Instante ${escapeHtml(String(instant.sourceFileNumber))}</span>
          <button class="favorite-mini ${favorite ? "active" : ""}" type="button" data-action="instant-favorite" data-id="${instant.id}" aria-label="${favorite ? "Quitar" : "Guardar"} ${escapeHtml(instant.altText)}" aria-pressed="${favorite}">${icon("heart", favorite)}</button>
        </div>
      </article>`;
  }

  function publicInstantThemeNames() {
    return Array.from(new Set(instants.flatMap(function (item) {
      return approvedInstantThemes(item.id);
    }))).sort(function (a, b) { return a.localeCompare(b, "es"); });
  }

  function filteredInstants() {
    const query = normalizeText(state.instantExplore.query);
    return instants.filter(function (item) {
      const instant = publicInstant(item);
      if (state.instantExplore.theme === "favorites" && !isInstantFavorite(instant.id)) return false;
      if (state.instantExplore.theme !== "all" && state.instantExplore.theme !== "favorites" && !instant.themes.includes(state.instantExplore.theme)) return false;
      if (!query) return true;
      const haystack = normalizeText([
        instant.id,
        instant.sourceFileNumber,
        instant.author,
        instant.work,
        instant.text,
        ...instant.themes
      ].filter(Boolean).join(" "));
      return haystack.includes(query);
    });
  }

  function instantGalleryForm(themeNames) {
    return `
      <form id="instant-explore-form" class="explore-panel instant-filter-panel" role="search">
        <div class="explore-form">
          <div class="field">
            <label for="instant-query">Buscar en Instante espírita</label>
            <div class="input-wrap">${icon("search")}<input id="instant-query" name="instant-query" type="search" value="${escapeHtml(state.instantExplore.query)}" placeholder="Ejemplo: IE-0042 o 42" autocomplete="off"></div>
          </div>
          ${themeNames.length ? `<div class="field">
            <label for="instant-theme">Tema validado</label>
            <select id="instant-theme" name="instant-theme">
              <option value="all">Todos</option>
              <option value="favorites" ${state.instantExplore.theme === "favorites" ? "selected" : ""}>Favoritos</option>
              ${themeNames.map(function (theme) { return `<option value="${escapeHtml(theme)}" ${state.instantExplore.theme === theme ? "selected" : ""}>${escapeHtml(theme)}</option>`; }).join("")}
            </select>
          </div>` : ""}
          <button class="secondary-button" type="button" data-action="clear-instant-search">Limpiar</button>
        </div>
        <p class="explore-help">${themeNames.length ? "Solo se ofrecen filtros respaldados por una clasificación aprobada." : "La colección completa permanece disponible. No hay filtros temáticos validados en la matriz suministrada."}</p>
      </form>`;
  }

  function bindInstantGalleryForm() {
    const form = document.getElementById("instant-explore-form");
    if (!form) return;
    form.addEventListener("input", function (event) {
      if (event.target.name !== "instant-query") return;
      clearTimeout(state.searchTimer);
      const value = event.target.value;
      state.searchTimer = setTimeout(function () {
        state.instantExplore.query = value;
        state.instantPage = 1;
        renderInstantGallery(true);
      }, 170);
    });
    form.addEventListener("change", function (event) {
      if (event.target.name !== "instant-theme") return;
      state.instantExplore.theme = event.target.value;
      state.instantPage = 1;
      renderInstantGallery(false);
    });
    form.addEventListener("submit", function (event) { event.preventDefault(); });
  }

  function renderInstantGallery(preserveFocus) {
    document.title = "Instante espírita · Vida Feliz";
    const themeNames = publicInstantThemeNames();
    if (!["all", "favorites"].includes(state.instantExplore.theme) && !themeNames.includes(state.instantExplore.theme)) state.instantExplore.theme = "all";
    const results = filteredInstants();
    const visible = results.slice(0, state.instantPage * CONFIG.instantPageSize);
    app.innerHTML = `
      <section class="page">
        <header class="page-header">
          <p class="eyebrow">Colección visual</p>
          <h1>Instante espírita</h1>
          <p>Recorre las 263 imágenes autorizadas. La información de autoría se mostrará únicamente cuando haya sido verificada.</p>
        </header>
        <div class="section-row" style="margin-top:0">
          <a class="text-button" href="#explorar">${icon("arrowLeft")}Volver a Explorar</a>
          <span class="result-count">${results.length} imagen${results.length === 1 ? "" : "es"}</span>
        </div>
        ${instantGalleryForm(themeNames)}
        ${visible.length ? `<div class="instant-grid">${visible.map(instantCard).join("")}</div>` : emptyState("search", "No encontramos imágenes", "Prueba con otro ID, número o filtro.", "Limpiar búsqueda", "clear-instant-search")}
        ${visible.length < results.length ? `<button class="primary-button load-more" type="button" data-action="load-more-instants">Mostrar más imágenes</button>` : ""}
      </section>`;
    bindInstantGalleryForm();
    if (preserveFocus) requestAnimationFrame(function () {
      const input = document.getElementById("instant-query");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    });
  }

  function renderInstantDetail(id) {
    const item = instantById(id);
    if (!item) return renderNotFound();
    const instant = publicInstant(item);
    const index = instants.findIndex(function (candidate) { return candidate.id === item.id; });
    const previous = instants[(index - 1 + instants.length) % instants.length];
    const next = instants[(index + 1) % instants.length];
    document.title = "Instante " + instant.sourceFileNumber + " · Vida Feliz";
    app.innerHTML = `
      <section class="page narrow">
        <header class="page-header">
          <p class="eyebrow">Instante espírita</p>
          <h1>Una pausa para contemplar</h1>
          <p>La imagen se presenta sin modificaciones ni atribuciones no verificadas.</p>
        </header>
        <article class="instant-detail">
          <img src="./${escapeHtml(instant.full)}" alt="${escapeHtml(instant.altText)}" decoding="async" width="1080" height="1080">
          ${instantMetadata(instant)}
          ${instantActions(instant)}
        </article>
        <nav class="day-navigation" aria-label="Navegación entre imágenes">
          <a href="#instantes/${previous.id}">${icon("arrowLeft")}<span>Anterior</span></a>
          <a class="today-link" href="#instantes">Galería</a>
          <a class="next" href="#instantes/${next.id}"><span>Siguiente</span>${icon("arrowRight")}</a>
        </nav>
      </section>`;
  }

  function setInstantShareBusy(id, busy) {
    document.querySelectorAll('[data-action="instant-share"][data-id="' + String(id) + '"]').forEach(function (button) {
      button.disabled = busy;
      if (busy) button.setAttribute("aria-busy", "true"); else button.removeAttribute("aria-busy");
      const label = button.querySelector("span");
      if (label) label.textContent = busy ? "Preparando…" : "Compartir";
    });
  }

  function imageElementSource(blob) {
    return new Promise(function (resolve, reject) {
      const objectUrl = URL.createObjectURL(blob);
      const image = document.createElement("img");
      image.decoding = "async";
      image.onload = function () {
        resolve({
          source: image,
          width: image.naturalWidth,
          height: image.naturalHeight,
          cleanup: function () { URL.revokeObjectURL(objectUrl); }
        });
      };
      image.onerror = function () {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("No fue posible decodificar la imagen WebP."));
      };
      image.src = objectUrl;
    });
  }

  async function jpegFileFromWebpBlob(id, blob) {
    let decoded = null;
    try {
      if (typeof window.createImageBitmap === "function") {
        const bitmap = await window.createImageBitmap(blob);
        decoded = {
          source: bitmap,
          width: bitmap.width,
          height: bitmap.height,
          cleanup: function () { if (typeof bitmap.close === "function") bitmap.close(); }
        };
      } else {
        decoded = await imageElementSource(blob);
      }
      if (!decoded.width || !decoded.height) throw new Error("La imagen no tiene dimensiones válidas.");

      const canvas = document.createElement("canvas");
      canvas.width = decoded.width;
      canvas.height = decoded.height;
      const context = canvas.getContext("2d", { alpha: false });
      if (!context) throw new Error("Canvas 2D no está disponible.");
      context.drawImage(decoded.source, 0, 0, decoded.width, decoded.height);
      const jpegBlob = await new Promise(function (resolve, reject) {
        try {
          canvas.toBlob(function (result) {
            if (result) resolve(result); else reject(new Error("El navegador no pudo generar el JPEG."));
          }, "image/jpeg", 0.92);
        } catch (error) {
          reject(error);
        }
      });
      return new File([jpegBlob], String(id) + ".jpg", { type: "image/jpeg" });
    } finally {
      if (decoded && decoded.cleanup) decoded.cleanup();
    }
  }

  async function shareInstant(id) {
    const item = instantById(id);
    if (!item || state.sharingInstantId) return;
    const instant = publicInstant(item);
    const relativeUrl = "./" + instant.full;
    const absoluteUrl = new URL(relativeUrl, location.href).href;
    state.sharingInstantId = instant.id;
    setInstantShareBusy(instant.id, true);
    try {
      if (navigator.share && location.protocol !== "file:") {
        let webpBlob = null;
        try {
          const response = await fetch(relativeUrl);
          if (!response.ok) throw new Error("No fue posible cargar la imagen completa.");
          webpBlob = await response.blob();
        } catch (_) {
          webpBlob = null;
        }

        if (webpBlob) {
          let jpegFile = null;
          try {
            jpegFile = await jpegFileFromWebpBlob(instant.id, webpBlob);
          } catch (_) {
            jpegFile = null;
          }
          if (jpegFile && typeof navigator.canShare === "function" && navigator.canShare({ files: [jpegFile] })) {
            await navigator.share({ title: "Instante espírita", text: "Instante espírita", files: [jpegFile] });
            showToast("Imagen JPEG compartida.");
            return;
          }

          const webpFile = new File([webpBlob], instant.id + ".webp", { type: webpBlob.type || "image/webp" });
          if (typeof navigator.canShare === "function" && navigator.canShare({ files: [webpFile] })) {
            await navigator.share({ title: "Instante espírita", text: "Instante espírita", files: [webpFile] });
            showToast("Imagen WebP compartida.");
            return;
          }
        }

        await navigator.share({ title: "Instante espírita", text: "Instante espírita", url: absoluteUrl });
        showToast("Enlace compartido.");
        return;
      }
      if (location.protocol !== "file:") {
        await copyText(absoluteUrl);
        showToast("Enlace de la imagen copiado.");
      } else {
        window.open(relativeUrl, "_blank", "noopener");
        showToast("Se abrió la imagen completa para que puedas guardarla o compartirla.");
      }
    } catch (error) {
      if (error && error.name === "AbortError") return;
      window.open(relativeUrl, "_blank", "noopener");
      showToast("Se abrió la imagen completa para que puedas guardarla o compartirla.");
    } finally {
      state.sharingInstantId = null;
      setInstantShareBusy(instant.id, false);
    }
  }

  function renderHome() {
    const message = dailyMessage();
    const instant = featuredInstant();
    document.title = "Hoy · Vida Feliz";
    app.innerHTML = `
      <section class="page narrow">
        <header class="hero">
          <p class="eyebrow">${escapeHtml(getGreeting())}</p>
          <h1>Una pausa para el alma</h1>
          <p class="intro">Lee con calma. Permite que el mensaje acompañe tus pensamientos y tus acciones durante el día.</p>
          <p class="date">${escapeHtml(formatDate(new Date()))}</p>
        </header>
        <div class="daily-message-reveal">${messageReader(message, { navigation: false, serene: true })}</div>
        ${featuredInstantCard(instant)}
      </section>`;
  }

  function renderTopics(preserveFocus) {
    document.title = "Explorar · Vida Feliz";
    const results = state.explore.query ? searchMessages(messages) : [];
    const visible = results.slice(0, state.explore.page * CONFIG.pageSize);
    const instantPreview = instants.slice(0, 12);
    app.innerHTML = `
      <section class="page">
        <header class="page-header">
          <p class="eyebrow">Explora con calma</p>
          <h1>Dos caminos para acompañar tu día</h1>
          <p>Busca mensajes de Vida Feliz o recorre la colección visual de Instante espírita.</p>
        </header>
        <section class="explore-collection" aria-labelledby="vida-feliz-explore-title">
          <div class="section-row">
            <div><h2 id="vida-feliz-explore-title" class="section-title">Vida Feliz</h2><p>Encuentra un mensaje por palabra, número o tema.</p></div>
          </div>
          ${exploreForm(false)}
          ${state.explore.query ? `
            <section aria-labelledby="search-results-title">
              <div class="section-row"><div><h3 id="search-results-title" class="section-title small-title">Resultados</h3></div><span class="result-count">${results.length} resultado${results.length === 1 ? "" : "s"}</span></div>
              ${visible.length ? `<div class="message-grid">${visible.map(function (message) { return messageCard(message, false); }).join("")}</div>${visible.length < results.length ? `<button class="primary-button load-more" type="button" data-action="load-more">Mostrar más</button>` : ""}` : emptyState("search", "No encontramos mensajes", "Prueba con otra palabra, un tema o el número de un mensaje.", "Limpiar búsqueda", "clear-search")}
            </section>` : ""}
          <div class="theme-grid">
            <a class="theme-card all-card" href="#vida-feliz/tema/todos">
              <span class="theme-icon">${icon("book")}</span>
              <span><h3>Todos los mensajes</h3><p>Recorre los 200 mensajes en el orden que prefieras.</p></span>
              <small>${messages.length} mensajes</small>
            </a>
            ${TOPICS.map(function (topic) { return `
              <a class="theme-card" href="#vida-feliz/tema/${topicSlug(topic.name)}">
                <span class="theme-icon">${icon(topic.icon)}</span>
                <span><h3>${escapeHtml(topic.name)}</h3><p>${escapeHtml(topic.description)}</p></span>
                <small>${topicCount(topic.name)} mensajes</small>
              </a>`; }).join("")}
          </div>
        </section>
        <section class="explore-collection instant-explore" aria-labelledby="instant-explore-title">
          <div class="section-row">
            <div><h2 id="instant-explore-title" class="section-title">Instante espírita</h2><p>Una colección visual para contemplar con serenidad.</p></div>
            <a class="text-button" href="#instantes">Ver las 263 imágenes</a>
          </div>
          <div class="instant-grid preview-grid">${instantPreview.map(instantCard).join("")}</div>
        </section>
      </section>`;
    bindExploreForm(function (keepFocus) { renderTopics(keepFocus); });
    if (preserveFocus) preserveSearchFocus();
  }

  function renderTopicDetail(topicName, preserveFocus) {
    const showAll = topicName === "__all__";
    const topic = TOPICS.find(function (item) { return item.name === topicName; });
    if (!showAll && !topic) return renderNotFound();
    const source = showAll ? messages.slice() : messages.filter(function (message) { return linkedTopics(message).includes(topicName); });
    const results = searchMessages(source);
    const visible = results.slice(0, state.explore.page * CONFIG.pageSize);
    const title = showAll ? "Todos los mensajes" : topic.name;
    const description = showAll ? "Recorre los mensajes a tu ritmo y abre aquel que desees llevar a la reflexión." : topic.description;
    document.title = title + " · Vida Feliz";
    app.innerHTML = `
      <section class="page">
        <header class="page-header">
          <p class="eyebrow">Un camino de reflexión</p>
          <h1>${escapeHtml(title)}</h1>
          <p>${escapeHtml(description)}</p>
        </header>
        <div class="section-row" style="margin-top:0">
          <a class="text-button" href="#explorar">${icon("arrowLeft")}Volver a Explorar</a>
          <span class="result-count">${results.length} mensaje${results.length === 1 ? "" : "s"}</span>
        </div>
        ${exploreForm(true)}
        ${visible.length ? `<div class="message-grid">${visible.map(function (message) { return messageCard(message, false); }).join("")}</div>${visible.length < results.length ? `<button class="primary-button load-more" type="button" data-action="load-more">Mostrar más</button>` : ""}` : emptyState("search", "No encontramos mensajes", "Prueba con otra palabra o limpia la búsqueda para continuar.", "Limpiar búsqueda", "clear-search")}
      </section>`;
    bindExploreForm(function (keepFocus) { renderTopicDetail(topicName, keepFocus); });
    if (preserveFocus) preserveSearchFocus();
  }

  function preserveSearchFocus() {
    requestAnimationFrame(function () {
      const input = document.getElementById("explore-query");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    });
  }

  function renderFavorites() {
    document.title = "Favoritos · Vida Feliz";
    const orderedRecords = favoriteRecords().slice().sort(function (a, b) {
      return Date.parse(b.savedAt) - Date.parse(a.savedAt);
    });
    const messageItems = orderedRecords
      .filter(function (record) { return record.type === "vida-feliz"; })
      .map(function (record) { return messageById(record.id); })
      .filter(Boolean);
    const instantItems = orderedRecords
      .filter(function (record) { return record.type === "instante-espirita"; })
      .map(function (record) { return instantById(record.id); })
      .filter(Boolean);
    const hasAny = messageItems.length || instantItems.length;
    app.innerHTML = `
      <section class="page">
        <header class="page-header">
          <p class="eyebrow">Contenidos para volver</p>
          <h1>Tus favoritos</h1>
          <p>Aquí permanecen los mensajes y las imágenes que decidiste guardar.</p>
        </header>
        ${hasAny ? `
          <section aria-labelledby="favorite-messages-title">
            <div class="section-row"><div><h2 id="favorite-messages-title" class="section-title">Vida Feliz</h2><p>${messageItems.length} mensaje${messageItems.length === 1 ? "" : "s"} guardado${messageItems.length === 1 ? "" : "s"}.</p></div></div>
            ${messageItems.length ? `<div class="message-grid">${messageItems.map(function (message) { return messageCard(message, true); }).join("")}</div>` : `<p class="quiet-empty">Aún no has guardado mensajes de Vida Feliz.</p>`}
          </section>
          <section aria-labelledby="favorite-instants-title" class="favorites-section">
            <div class="section-row"><div><h2 id="favorite-instants-title" class="section-title">Instante espírita</h2><p>${instantItems.length} imagen${instantItems.length === 1 ? "" : "es"} guardada${instantItems.length === 1 ? "" : "s"}.</p></div></div>
            ${instantItems.length ? `<div class="instant-grid">${instantItems.map(instantCard).join("")}</div>` : `<p class="quiet-empty">Aún no has guardado imágenes.</p>`}
          </section>` : emptyState("heart", "Aún no tienes favoritos", "Guarda un mensaje o una imagen para volver a ellos con calma.", "Explorar", "go-topics")}
      </section>`;
  }

  function renderMessageDetail(id) {
    const message = messageById(id);
    if (!message) return renderNotFound();
    document.title = "Mensaje " + message.numeroOriginal + " · Vida Feliz";
    app.innerHTML = `
      <section class="page narrow">
        <header class="page-header">
          <p class="eyebrow">Lee y reflexiona</p>
          <h1>Un mensaje para este momento</h1>
          <p>Detente sin prisa y permite que sus palabras encuentren un lugar en tu vida.</p>
        </header>
        ${messageReader(message, { navigation: true, serene: true })}
      </section>`;
  }

  function voiceKey(voice) {
    return [voice.voiceURI || voice.name, voice.lang, voice.name].join("|");
  }

  function selectedVoice() {
    const stored = getStoredValue(STORAGE.voice, "");
    if (!stored) return chooseAutomaticVoice();
    return state.voices.find(function (voice) { return voiceKey(voice) === stored; }) || chooseAutomaticVoice();
  }

  function chooseAutomaticVoice() {
    return state.voices.slice().sort(function (a, b) {
      return voicePriority(a) - voicePriority(b);
    })[0] || null;
  }

  function voicePriority(voice) {
    const lang = String(voice && voice.lang || "").replace("_", "-").toLowerCase();
    if (lang === "es-co") return 0;
    if (lang === "es-419") return 1;
    if (lang.indexOf("es-") === 0 || lang === "es") return 2;
    return 3;
  }

  function voiceOptions() {
    const selected = getStoredValue(STORAGE.voice, "");
    const spanish = state.voices.filter(function (voice) { return /^es(-|_)/i.test(voice.lang) || /español|spanish/i.test(voice.name); });
    const other = state.voices.filter(function (voice) { return !spanish.includes(voice); });
    function options(list) {
      return list.map(function (voice) {
        const key = voiceKey(voice);
        return `<option value="${escapeHtml(key)}" ${selected === key ? "selected" : ""}>${escapeHtml(voice.name)} · ${escapeHtml(voice.lang || "Idioma no indicado")}</option>`;
      }).join("");
    }
    return `<option value="" ${selected === "" ? "selected" : ""}>Automática</option>${spanish.length ? `<optgroup label="Voces en español">${options(spanish)}</optgroup>` : ""}${other.length ? `<optgroup label="Otras voces disponibles">${options(other)}</optgroup>` : ""}`;
  }

  function appearanceOptions(current) {
    return Object.keys(APPEARANCES).map(function (key) {
      return `<button class="appearance-option ${current === key ? "active" : ""}" type="button" data-action="set-appearance" data-value="${key}" aria-pressed="${current === key}"><span class="appearance-preview" aria-hidden="true"></span><strong>${APPEARANCES[key].label}</strong></button>`;
    }).join("");
  }

  function renderMore() {
    document.title = "Más · Vida Feliz";
    const appearance = document.documentElement.dataset.appearance || "luz";
    const font = document.documentElement.dataset.font || "comfortable";
    const rate = getStoredValue(STORAGE.rate, "normal");
    app.innerHTML = `
      <section class="page narrow">
        <header class="page-header">
          <p class="eyebrow">Tu momento de lectura</p>
          <h1>Hazlo más cercano a ti</h1>
          <p>Elige el ambiente, el tamaño y la voz que te ayuden a leer con calma.</p>
        </header>
        <div class="settings-stack">
          <section class="settings-card">
            <h2>Apariencia</h2>
            <p class="setting-intro">Elige el ambiente que te ayude a detenerte y respirar.</p>
            <div class="appearance-grid" role="group" aria-label="Ambientes visuales">${appearanceOptions(appearance)}</div>
          </section>

          <section class="settings-card">
            <h2>Tamaño del texto</h2>
            <p class="setting-intro">Ajusta la lectura a la forma que resulte más cómoda para ti.</p>
            <div class="segmented" role="group" aria-label="Tamaño del texto">
              ${Object.keys(FONT_LABELS).map(function (key) { return `<button type="button" class="${font === key ? "active" : ""}" data-action="set-font" data-value="${key}" aria-pressed="${font === key}">${FONT_LABELS[key]}</button>`; }).join("")}
            </div>
            <p class="text-sample">La serenidad permite escuchar con mayor claridad la voz de la conciencia.</p>
          </section>

          <section class="settings-card">
            <h2>Voz para la lectura</h2>
            <p class="setting-intro">Escoge la voz que prefieras entre las disponibles en tu dispositivo.</p>
            <div class="voice-grid">
              <div class="field"><label for="voice-select">Voz</label><select id="voice-select" data-setting="voice">${voiceOptions()}</select></div>
              <div class="field"><label for="rate-select">Velocidad</label><select id="rate-select" data-setting="rate">${Object.keys(RATE_OPTIONS).map(function (key) { return `<option value="${key}" ${rate === key ? "selected" : ""}>${RATE_OPTIONS[key].label}</option>`; }).join("")}</select></div>
            </div>
            <div class="voice-actions">
              <button class="secondary-button" type="button" data-action="test-voice">${icon("play")}Probar voz</button>
              <button class="secondary-button" type="button" data-action="pause-speech" ${state.currentUtterance && !state.speechPaused ? "" : "disabled"}>${icon("pause")}Pausar</button>
              <button class="secondary-button" type="button" data-action="resume-speech" ${state.currentUtterance && state.speechPaused ? "" : "disabled"}>${icon("play")}Reanudar</button>
              <button class="secondary-button" type="button" data-action="stop-speech">${icon("stop")}Detener lectura</button>
            </div>
            ${state.voices.length ? "" : `<p class="explore-help">Las voces aparecerán cuando el navegador termine de cargarlas.</p>`}
          </section>

          <section class="info-card">
            <h2>Vida Feliz + Instante espírita</h2>
            <p>Mensajes para acompañar tu camino y una colección visual para detenerte con serenidad.</p>
            <ul class="meta-list">
              <li><span>Espíritu</span><strong>Joanna de Ângelis</strong></li>
              <li><span>Psicografía</span><strong>Divaldo Pereira Franco</strong></li>
              <li><span>Mensajes</span><strong>200</strong></li>
              <li><span>Instantes</span><strong>263</strong></li>
              <li><span>Versión de la aplicación</span><strong>${CONFIG.version}</strong></li>
            </ul>
          </section>

          <section class="settings-card about-links">
            <h2>Información</h2>
            <div class="setting-row"><span><strong>Fuentes</strong><small>Conoce la atribución de Vida Feliz y las reglas de Instante espírita.</small></span><a class="secondary-button" href="#fuentes">Ver fuentes</a></div>
            <div class="setting-row"><span><strong>Acerca de</strong><small>Propósito y alcance de esta aplicación.</small></span><a class="secondary-button" href="#acerca">Leer</a></div>
          </section>

          <section class="settings-card">
            <h2>Privacidad</h2>
            <p class="privacy-note">Tus favoritos, preferencias e historial permanecen en este dispositivo. La aplicación no solicita cuentas ni envía tu información.</p>
            <div class="setting-row"><span><strong>Historial de lectura</strong><small>${readMessages().length} mensajes recorridos.</small></span><button class="secondary-button" type="button" data-action="clear-read">${icon("trash")}Borrar historial</button></div>
            <div class="setting-row"><span><strong>Favoritos</strong><small>${favoriteRecords().length} contenidos guardados.</small></span><button class="secondary-button" type="button" data-action="clear-favorites">${icon("trash")}Borrar favoritos</button></div>
          </section>
        </div>
      </section>`;
  }

  function renderSources() {
    document.title = "Fuentes · Vida Feliz";
    app.innerHTML = `
      <section class="page narrow">
        <header class="page-header"><p class="eyebrow">Trazabilidad</p><h1>Fuentes</h1><p>La información visible se presenta de forma diferenciada para no atribuir contenidos sin evidencia.</p></header>
        <section class="settings-card source-card">
          <h2>Vida Feliz</h2>
          <ul class="meta-list">
            <li><span>Obra</span><strong>Vida Feliz</strong></li>
            <li><span>Espíritu</span><strong>Joanna de Ângelis</strong></li>
            <li><span>Psicografía</span><strong>Divaldo Pereira Franco</strong></li>
            <li><span>Universo</span><strong>200 mensajes</strong></li>
          </ul>
          <p class="source-note"><strong>Vida Feliz · Mensaje N.º {número}</strong><span>Espíritu: Joanna de Ângelis · Psicografía: Divaldo Pereira Franco</span></p>
        </section>
        <section class="settings-card source-card">
          <h2>Instante espírita</h2>
          <p>Colección visual autorizada para esta PWA. La autoría y la obra de cada imagen se muestran únicamente cuando han sido catalogadas y verificadas.</p>
          <p>No se atribuye la colección completa a Joanna de Ângelis ni a Divaldo Pereira Franco.</p>
        </section>
        <a class="text-button" href="#mas">${icon("arrowLeft")}Volver a Más</a>
      </section>`;
  }

  function renderAbout() {
    document.title = "Acerca de · Vida Feliz";
    app.innerHTML = `
      <section class="page narrow">
        <header class="page-header"><p class="eyebrow">Acerca de</p><h1>Un momento para tu camino</h1></header>
        <section class="settings-card prose-card">
          <p>Vida Feliz es una aplicación de acompañamiento diario que presenta mensajes de la obra Vida Feliz y una colección visual denominada Instante espírita.</p>
          <p>Su propósito es ofrecer un momento de reflexión, serenidad y crecimiento interior.</p>
          <p>Los mensajes de Vida Feliz corresponden al Espíritu Joanna de Ângelis, mediante la psicografía de Divaldo Pereira Franco.</p>
          <p>La información de autoría y obra de cada Instante espírita se mostrará únicamente cuando haya sido verificada.</p>
        </section>
        <a class="text-button" href="#mas">${icon("arrowLeft")}Volver a Más</a>
      </section>`;
  }

  function renderNotFound() {
    document.title = "No encontrado · Vida Feliz";
    app.innerHTML = `<section class="page narrow"><div class="empty-state"><span class="empty-icon">${icon("compass")}</span><h1>No encontramos esta sección</h1><p>Regresa al mensaje de hoy para continuar.</p><button class="secondary-button" type="button" data-action="go-today">Ir a hoy</button></div></section>`;
  }

  function safeDecode(value) {
    try {
      return decodeURIComponent(value);
    } catch (_) {
      return null;
    }
  }

  function parseRoute() {
    const raw = (location.hash || "#hoy").slice(1).replace(/^\//, "");
    if (raw === "temas") return { name: "redirect-explore" };
    if (raw.indexOf("tema=") === 0) return { name: "topic", value: safeDecode(raw.slice(5)) };
    if (raw.indexOf("mensaje=") === 0) return { name: "message", value: Number(raw.slice(8)) };
    if (raw === "vida-feliz") return { name: "explore" };
    if (raw.indexOf("vida-feliz/mensaje/") === 0) return { name: "message", value: Number(raw.split("/").pop()) };
    if (raw.indexOf("vida-feliz/tema/") === 0) {
      const decodedTopic = safeDecode(raw.split("/").pop());
      return { name: "topic", value: decodedTopic == null ? null : topicFromSlug(decodedTopic) };
    }
    if (raw === "instantes") return { name: "instants" };
    if (raw.indexOf("instantes/") === 0) return { name: "instant", value: safeDecode(raw.split("/").pop()) };
    if (raw === "fuentes") return { name: "sources" };
    if (raw === "acerca") return { name: "about" };
    if (raw === "configuracion") return { name: "mas" };
    if (["hoy", "explorar", "favoritos", "mas"].includes(raw)) return { name: raw === "explorar" ? "explore" : raw };
    return { name: "not-found" };
  }

  function updateNavigation(route) {
    const active = ["topic", "message", "instants", "instant", "explore"].includes(route.name) ? "explorar" : (["sources", "about"].includes(route.name) ? "mas" : route.name);
    document.querySelectorAll("[data-route-link]").forEach(function (link) {
      const isActive = link.dataset.routeLink === active;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
    });
  }

  function focusMainContent() {
    const target = app.querySelector("h1") || app;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    try {
      target.focus({ preventScroll: true });
    } catch (_) {
      target.focus();
    }
  }

  function render(options) {
    const opts = options || {};
    const scrollY = window.scrollY;
    if (messages.length !== CONFIG.totalMensajes || instants.length !== 263) {
      app.innerHTML = `<section class="page narrow">${emptyState("info", "Contenido incompleto", "La aplicación esperaba 200 mensajes y 263 imágenes y no pudo iniciar correctamente.", "Recargar", "reload")}</section>`;
      return;
    }
    const route = parseRoute();
    if (route.name === "redirect-explore") {
      location.replace(location.href.split("#")[0] + "#explorar");
      return;
    }
    updateNavigation(route);
    if (route.name === "hoy") renderHome();
    else if (route.name === "explore") renderTopics(false);
    else if (route.name === "topic") route.value ? renderTopicDetail(route.value, false) : renderNotFound();
    else if (route.name === "favoritos") renderFavorites();
    else if (route.name === "message") renderMessageDetail(route.value);
    else if (route.name === "instants") renderInstantGallery(false);
    else if (route.name === "instant") renderInstantDetail(route.value);
    else if (route.name === "sources") renderSources();
    else if (route.name === "about") renderAbout();
    else if (route.name === "mas") renderMore();
    else renderNotFound();

    const routeKey = location.hash || "#hoy";
    const targetScroll = opts.preserveScroll
      ? scrollY
      : (opts.restoreScroll ? state.scrollPositions.get(routeKey) || 0 : 0);
    requestAnimationFrame(function () {
      window.scrollTo({ top: targetScroll, behavior: "auto" });
      if (opts.focusMain) focusMainContent();
    });
  }

  async function shareMessage(id) {
    const message = messageById(id);
    if (!message) return;
    const reflection = message.reflexion || message.preguntaReflexion || "¿Qué enseñanza de este mensaje puedes llevar hoy a tu vida?";
    const text = `Vida Feliz · Mensaje N.º ${message.numeroOriginal}\n\n${message.textoRevisado || message.textoOriginal}\n\nReflexión para tu día\n\n${reflection}\n\nEspíritu: Joanna de Ângelis\nPsicografía: Divaldo Pereira Franco`;
    const shareData = { title: `Vida Feliz · Mensaje N.º ${message.numeroOriginal}`, text: text };
    if (["http:", "https:"].includes(location.protocol)) shareData.url = location.href.split("#")[0] + `#vida-feliz/mensaje/${message.numeroOriginal}`;
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        showToast("Mensaje compartido.");
      } else {
        await copyText(text + (shareData.url ? "\n\n" + shareData.url : ""));
        showToast("Mensaje copiado.");
      }
    } catch (error) {
      if (error && error.name === "AbortError") return;
      try {
        await copyText(text);
        showToast("Mensaje copiado.");
      } catch (_) {
        showToast("No fue posible compartir el mensaje.");
      }
    }
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    if (!copied) throw new Error("copy failed");
  }

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const list = window.speechSynthesis.getVoices().slice();
    list.sort(function (a, b) {
      return voicePriority(a) - voicePriority(b) ||
        String(a.lang).localeCompare(String(b.lang)) ||
        String(a.name).localeCompare(String(b.name));
    });
    state.voices = list;
    if (parseRoute().name === "mas") render({ preserveScroll: true });
  }

  function speechRate() {
    const key = getStoredValue(STORAGE.rate, "normal");
    return RATE_OPTIONS[key] ? RATE_OPTIONS[key].value : RATE_OPTIONS.normal.value;
  }

  function speakText(text, messageId, preview) {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      showToast("La lectura en voz alta no está disponible en este navegador.");
      return;
    }
    stopSpeech(false);
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = selectedVoice();
    if (voice) utterance.voice = voice;
    utterance.lang = voice && voice.lang ? voice.lang : "es-CO";
    utterance.rate = speechRate();
    utterance.pitch = 1;
    utterance.onend = function () {
      state.speakingMessageId = null;
      state.speakingPreview = false;
      state.speechPaused = false;
      state.currentUtterance = null;
      render({ preserveScroll: true });
    };
    utterance.onerror = function () {
      state.speakingMessageId = null;
      state.speakingPreview = false;
      state.speechPaused = false;
      state.currentUtterance = null;
      showToast("La lectura se interrumpió.");
      render({ preserveScroll: true });
    };
    state.speakingMessageId = preview ? null : Number(messageId);
    state.speakingPreview = Boolean(preview);
    state.speechPaused = false;
    state.currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
    render({ preserveScroll: true });
  }

  function speakMessage(id) {
    const message = messageById(id);
    if (!message) return;
    speakText(message.textoRevisado || message.textoOriginal, message.numeroOriginal, false);
  }

  function testVoice() {
    speakText("La serenidad permite escuchar con mayor claridad la voz de la conciencia.", null, true);
  }

  function pauseSpeech() {
    if (!state.currentUtterance || !("speechSynthesis" in window) || state.speechPaused) return;
    window.speechSynthesis.pause();
    state.speechPaused = true;
    showToast("Lectura en pausa.");
    if (parseRoute().name === "mas") render({ preserveScroll: true });
  }

  function resumeSpeech() {
    if (!state.currentUtterance || !("speechSynthesis" in window) || !state.speechPaused) return;
    window.speechSynthesis.resume();
    state.speechPaused = false;
    showToast("Lectura reanudada.");
    if (parseRoute().name === "mas") render({ preserveScroll: true });
  }

  function stopSpeech(shouldRender) {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    state.speakingMessageId = null;
    state.speakingPreview = false;
    state.speechPaused = false;
    state.currentUtterance = null;
    if (shouldRender !== false) render({ preserveScroll: true });
  }

  function applyAppearance(value, rerender) {
    const appearance = APPEARANCES[value] ? value : "luz";
    document.documentElement.dataset.appearance = appearance;
    setStoredValue(STORAGE.appearance, appearance);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", APPEARANCES[appearance].themeColor);
    if (rerender !== false && parseRoute().name === "mas") render({ preserveScroll: true });
  }

  function applyFont(value, rerender) {
    const font = FONT_LABELS[value] ? value : "comfortable";
    document.documentElement.dataset.font = font;
    setStoredValue(STORAGE.font, font);
    if (rerender !== false && parseRoute().name === "mas") render({ preserveScroll: true });
  }

  function toggleSerene(enable) {
    const text = document.querySelector(".message-text");
    const oldTop = text ? text.getBoundingClientRect().top : null;
    state.serene = Boolean(enable);
    document.body.classList.toggle("serene-reading", state.serene);
    sereneExit.hidden = !state.serene;
    requestAnimationFrame(function () {
      if (text && oldTop != null) {
        const newTop = text.getBoundingClientRect().top;
        window.scrollBy(0, newTop - oldTop);
      }
    });
  }

  function clearSearch() {
    state.explore = { query: "", sort: state.explore.sort || "asc", page: 1 };
    const route = parseRoute();
    if (route.name === "topic") renderTopicDetail(route.value, true); else renderTopics(true);
  }

  function clearInstantSearch() {
    state.instantExplore = { query: "", theme: "all" };
    state.instantPage = 1;
    renderInstantGallery(true);
  }

  function handleAction(button) {
    const action = button.dataset.action;
    const id = Number(button.dataset.id);
    if (action === "favorite") toggleFavorite(id);
    else if (action === "instant-favorite") toggleInstantFavorite(button.dataset.id);
    else if (action === "share") shareMessage(id);
    else if (action === "instant-share") shareInstant(button.dataset.id);
    else if (action === "speak") speakMessage(id);
    else if (action === "stop-speech") stopSpeech(true);
    else if (action === "pause-speech") pauseSpeech();
    else if (action === "resume-speech") resumeSpeech();
    else if (action === "test-voice") testVoice();
    else if (action === "set-appearance") applyAppearance(button.dataset.value);
    else if (action === "set-font") applyFont(button.dataset.value);
    else if (action === "enter-serene") toggleSerene(true);
    else if (action === "exit-serene") toggleSerene(false);
    else if (action === "clear-search") clearSearch();
    else if (action === "clear-instant-search") clearInstantSearch();
    else if (action === "load-more") {
      state.explore.page += 1;
      const route = parseRoute();
      if (route.name === "topic") renderTopicDetail(route.value, false); else renderTopics(false);
    }
    else if (action === "load-more-instants") {
      state.instantPage += 1;
      renderInstantGallery(false);
    }
    else if (action === "go-topics") location.hash = "#explorar";
    else if (action === "go-today") location.hash = "#hoy";
    else if (action === "reload") location.reload();
    else if (action === "clear-read") {
      if (window.confirm("¿Deseas borrar el historial de lectura guardado en este dispositivo?")) {
        setStoredArray(STORAGE.read, []);
        showToast("Historial de lectura borrado.");
        render({ preserveScroll: true });
      }
    }
    else if (action === "clear-favorites") {
      if (window.confirm("¿Deseas borrar todos los favoritos guardados en este dispositivo?")) {
        if (setFavoriteRecords([])) {
          syncInstantCachePreferences();
          showToast("Favoritos borrados.");
          render({ preserveScroll: true });
        } else {
          showToast("No fue posible borrar los favoritos.");
        }
      }
    }
    else if (action === "apply-update" && state.installingWorker) {
      updateBanner.hidden = true;
      state.installingWorker.postMessage({ type: "SKIP_WAITING" });
    }
    else if (action === "dismiss-update") {
      updateBanner.hidden = true;
      state.installingWorker = null;
    }
  }

  function handleSettingChange(target) {
    if (target.dataset.setting === "voice") {
      setStoredValue(STORAGE.voice, target.value);
      showToast(target.value ? "Voz guardada." : "Selección automática activada.");
    } else if (target.dataset.setting === "rate") {
      setStoredValue(STORAGE.rate, target.value);
      showToast("Velocidad guardada.");
    }
  }

  function updateNetworkStatus() {
    if (!navigator.onLine) showToast("Estás sin conexión. Los mensajes guardados siguen disponibles.");
  }

  function registerServiceWorker() {
    const allowed = location.protocol === "https:" || ["localhost", "127.0.0.1"].includes(location.hostname);
    updateBanner.hidden = true;
    if (!navigator.serviceWorker || !allowed) return;

    function offerUpdate(worker) {
      if (!worker || !navigator.serviceWorker.controller) return;
      state.installingWorker = worker;
      updateBanner.hidden = false;
    }

    navigator.serviceWorker.register("./service-worker.js").then(function (registration) {
      if (registration.waiting) offerUpdate(registration.waiting);
      registration.addEventListener("updatefound", function () {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener("statechange", function () {
          if (worker.state === "installed") offerUpdate(worker);
        });
      });
      window.setTimeout(function () { registration.update().catch(function () {}); }, 2500);
    }).catch(function () { /* La aplicación continúa disponible sin registro offline. */ });

    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (state.updateReloading || sessionStorage.getItem("vida-feliz:update-reload") === "1") return;
      state.updateReloading = true;
      sessionStorage.setItem("vida-feliz:update-reload", "1");
      location.reload();
    });
    window.addEventListener("load", function () { sessionStorage.removeItem("vida-feliz:update-reload"); }, { once: true });
  }

  function validateContent() {
    if (messages.length !== CONFIG.totalMensajes || instants.length !== 263 || instantThemes.length !== 263) return false;
    const numbers = messages.map(function (message) { return Number(message.numeroOriginal); });
    const uniqueNumbers = new Set(numbers);
    const reflections = messages.map(function (message) { return String(message.reflexion || message.preguntaReflexion || "").trim(); });
    const uniqueReflections = new Set(reflections.map(normalizeText));
    const instantIds = instants.map(function (item) { return item.id; });
    const themeIds = instantThemes.map(function (item) { return item && item.id; });
    const sourceNumbers = new Set(instants.map(function (item) { return Number(item.sourceFileNumber); }));
    const missing = [251, 253, 254, 255];
    return uniqueNumbers.size === CONFIG.totalMensajes &&
      numbers.every(function (number, index) { return number === index + 1; }) &&
      messages.every(function (message) { return String(message.textoOriginal || "").trim().length > 0; }) &&
      reflections.every(Boolean) && uniqueReflections.size === CONFIG.totalMensajes &&
      new Set(instantIds).size === 263 &&
      instantIds.every(function (id, index) { return id === "IE-" + String(index + 1).padStart(4, "0"); }) &&
      themeIds.every(function (id, index) { return id === "IE-" + String(index + 1).padStart(4, "0"); }) &&
      instantThemes.every(function (item) {
        return item && ["Pendiente", "Propuesto", "Observado", "Aprobado"].includes(item.status) &&
          (!item.primaryTheme || typeof item.primaryTheme === "string") &&
          Array.isArray(item.secondaryThemes) && item.secondaryThemes.length <= 2;
      }) &&
      instantConfig.intervalDays === 3 &&
      instantConfig.timeZone === "America/Bogota" &&
      typeof instantConfig.contentReleaseId === "string" && Boolean(instantConfig.contentReleaseId) &&
      typeof instantConfig.catalogVersion === "string" && Boolean(instantConfig.catalogVersion) &&
      validISODate(instantConfig.baseDate) &&
      featuredCycleIds.length === 263 &&
      featuredCycleIds.every(function (id, index) { return id === instantIds[index]; }) &&
      missing.every(function (number) { return !sourceNumbers.has(number); });
  }

  function init() {
    fillStaticIcons();
    migrateStorage();
    favoriteRecords();
    if (typeof history !== "undefined" && "scrollRestoration" in history) history.scrollRestoration = "manual";
    state.currentRouteKey = location.hash || "#hoy";
    const oldTheme = getStoredValue(CONFIG.storagePrefix + "theme", "");
    const preferredAppearance = getStoredValue(STORAGE.appearance, oldTheme === "dark" ? "noche" : "luz");
    const oldFont = getStoredValue(CONFIG.storagePrefix + "font", "");
    const preferredFont = getStoredValue(STORAGE.font, oldFont === "normal" ? "comfortable" : oldFont || "comfortable");
    applyAppearance(preferredAppearance, false);
    applyFont(preferredFont, false);
    loadVoices();
    scheduleMidnightRefresh();
    scheduleGreetingRefresh();
    registerServiceWorker();
    syncInstantCachePreferences();

    const localNotice = document.getElementById("local-notice");
    if (localNotice) localNotice.hidden = location.protocol !== "file:";

    if (!validISODate(instantConfig.baseDate) && location.protocol === "https:" && getStoredValue(STORAGE.catalogNotice, "") !== "shown") {
      setStoredValue(STORAGE.catalogNotice, "shown");
      window.setTimeout(function () { showToast("La fecha oficial del ciclo de tres días de Instante espírita sigue pendiente."); }, 900);
    }

    if (!validateContent()) {
      app.innerHTML = `<section class="page narrow">${emptyState("info", "Contenido incompleto", "No fue posible iniciar los 200 mensajes y las 263 imágenes correctamente.", "Recargar", "reload")}</section>`;
    } else {
      render();
    }

    window.addEventListener("hashchange", function () {
      state.scrollPositions.set(state.currentRouteKey, window.scrollY);
      state.currentRouteKey = location.hash || "#hoy";
      stopSpeech(false);
      if (state.serene) toggleSerene(false);
      render({ restoreScroll: true, focusMain: true });
    });
    window.addEventListener("online", updateNetworkStatus);
    window.addEventListener("offline", updateNetworkStatus);
    if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = loadVoices;

    document.addEventListener("click", function (event) {
      const button = event.target.closest("[data-action]");
      if (button) handleAction(button);
    });
    document.addEventListener("change", function (event) {
      if (event.target.matches("[data-setting]")) handleSettingChange(event.target);
    });
  }


  document.addEventListener("DOMContentLoaded", init);
})();
