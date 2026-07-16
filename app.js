(function () {
  "use strict";

  const CONFIG = Object.freeze({
    fechaBase: "2026-07-16",
    version: "3.0.0",
    totalMensajes: 200,
    semillaBase: "vida-feliz-mensaje-diario",
    pageSize: 18,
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
  const app = document.getElementById("app");
  const toast = document.getElementById("toast");
  const updateBanner = document.getElementById("update-banner");
  const sereneExit = document.getElementById("serene-exit");

  const state = {
    explore: { query: "", sort: "asc", page: 1 },
    speakingMessageId: null,
    speakingPreview: false,
    currentUtterance: null,
    voices: [],
    installingWorker: null,
    toastTimer: null,
    midnightTimer: null,
    searchTimer: null,
    serene: false
  };

  const STORAGE = Object.freeze({
    favorites: CONFIG.storagePrefix + "favorites",
    read: CONFIG.storagePrefix + "read",
    appearance: CONFIG.storagePrefix + "appearance-v2",
    font: CONFIG.storagePrefix + "font-v2",
    voice: CONFIG.storagePrefix + "voice-v2",
    rate: CONFIG.storagePrefix + "rate-v2"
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
      play: `<svg ${attrs}><path d="m9 7 8 5-8 5Z"></path></svg>`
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

  function favorites() { return getStoredArray(STORAGE.favorites); }
  function readMessages() { return getStoredArray(STORAGE.read); }
  function isFavorite(id) { return favorites().includes(Number(id)); }

  function markRead(id) {
    const values = readMessages();
    if (!values.includes(Number(id))) {
      values.push(Number(id));
      setStoredArray(STORAGE.read, values);
    }
  }

  function toggleFavorite(id) {
    const numericId = Number(id);
    const values = favorites();
    const index = values.indexOf(numericId);
    if (index >= 0) {
      values.splice(index, 1);
      showToast("Mensaje retirado de favoritos.");
    } else {
      values.push(numericId);
      showToast("Mensaje guardado en favoritos.");
    }
    setStoredArray(STORAGE.favorites, values);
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

  function scheduleMidnightRefresh() {
    clearTimeout(state.midnightTimer);
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 2);
    state.midnightTimer = setTimeout(function () {
      render();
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
      if (eyebrow && parseRoute().name === "home") eyebrow.textContent = getGreeting();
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
          <a class="theme-pill" href="#tema=${encodeURIComponent(message.temaPrincipal)}">${escapeHtml(message.temaPrincipal)}</a>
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
          <a href="#mensaje=${previous}">${icon("arrowLeft")}<span>Mensaje ${previous}</span></a>
          <a class="today-link" href="#hoy">Volver a hoy</a>
          <a class="next" href="#mensaje=${next}"><span>Mensaje ${next}</span>${icon("arrowRight")}</a>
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
          <a class="open-link" href="#mensaje=${message.numeroOriginal}">Leer completo →</a>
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

  function renderHome() {
    const message = dailyMessage();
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
      </section>`;
  }

  function renderTopics(preserveFocus) {
    document.title = "Temas · Vida Feliz";
    const results = state.explore.query ? searchMessages(messages) : [];
    const visible = results.slice(0, state.explore.page * CONFIG.pageSize);
    app.innerHTML = `
      <section class="page">
        <header class="page-header">
          <p class="eyebrow">Explora con calma</p>
          <h1>Encuentra el mensaje que necesitas</h1>
          <p>Busca una palabra, una idea o recorre los temas que pueden acompañar tu momento.</p>
        </header>
        ${exploreForm(false)}
        ${state.explore.query ? `
          <section aria-labelledby="search-results-title">
            <div class="section-row">
              <div><h2 id="search-results-title" class="section-title">Resultados de tu búsqueda</h2><p>${visible.length ? "Abre el mensaje que más resuene contigo." : "Prueba con otra palabra o número."}</p></div>
              <span class="result-count">${results.length} resultado${results.length === 1 ? "" : "s"}</span>
            </div>
            ${visible.length ? `<div class="message-grid">${visible.map(function (message) { return messageCard(message, false); }).join("")}</div>${visible.length < results.length ? `<button class="primary-button load-more" type="button" data-action="load-more">Mostrar más</button>` : ""}` : emptyState("search", "No encontramos mensajes", "Prueba con otra palabra, un tema o el número de un mensaje.", "Limpiar búsqueda", "clear-search")}
          </section>` : ""}
        <section aria-labelledby="topic-list-title">
          <div class="section-row">
            <div><h2 id="topic-list-title" class="section-title">Temas para reflexionar</h2><p>Elige el camino que hoy quieras recorrer.</p></div>
          </div>
          <div class="theme-grid">
            <a class="theme-card all-card" href="#tema=__all__">
              <span class="theme-icon">${icon("book")}</span>
              <span><h2>Todos los mensajes</h2><p>Recorre los 200 mensajes en el orden que prefieras.</p></span>
              <small>${messages.length} mensajes</small>
            </a>
            ${TOPICS.map(function (topic) { return `
              <a class="theme-card" href="#tema=${encodeURIComponent(topic.name)}">
                <span class="theme-icon">${icon(topic.icon)}</span>
                <span><h2>${escapeHtml(topic.name)}</h2><p>${escapeHtml(topic.description)}</p></span>
                <small>${topicCount(topic.name)} mensajes</small>
              </a>`; }).join("")}
          </div>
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
          <a class="text-button" href="#temas">${icon("arrowLeft")}Volver a los temas</a>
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
    const ids = favorites();
    const items = messages.filter(function (message) { return ids.includes(message.numeroOriginal); }).sort(function (a, b) { return a.numeroOriginal - b.numeroOriginal; });
    app.innerHTML = `
      <section class="page">
        <header class="page-header">
          <p class="eyebrow">Mensajes para volver</p>
          <h1>Tus favoritos</h1>
          <p>Aquí permanecen los mensajes que decidiste guardar para releer con calma.</p>
        </header>
        ${items.length ? `<div class="message-grid">${items.map(function (message) { return messageCard(message, true); }).join("")}</div>` : emptyState("heart", "Aún no has guardado mensajes", "Cuando alguno llegue especialmente a tu corazón, podrás conservarlo aquí.", "Explorar temas", "go-topics")}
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
    return state.voices.find(function (voice) { return /^es(-|_)/i.test(voice.lang); }) || state.voices[0] || null;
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
              <button class="secondary-button" type="button" data-action="stop-speech">${icon("stop")}Detener lectura</button>
            </div>
            ${state.voices.length ? "" : `<p class="explore-help">Las voces aparecerán cuando el navegador termine de cargarlas.</p>`}
          </section>

          <section class="info-card">
            <h2>Vida Feliz</h2>
            <p>Mensajes para acompañar tu camino de reflexión, serenidad y crecimiento interior.</p>
            <ul class="meta-list">
              <li><span>Espíritu</span><strong>Joanna de Ângelis</strong></li>
              <li><span>Psicografía</span><strong>Divaldo Pereira Franco</strong></li>
              <li><span>Versión de la aplicación</span><strong>${CONFIG.version}</strong></li>
            </ul>
          </section>

          <section class="settings-card">
            <h2>Privacidad</h2>
            <p class="privacy-note">Tus favoritos, preferencias e historial permanecen en este dispositivo. La aplicación no solicita cuentas ni envía tu información.</p>
            <div class="setting-row"><span><strong>Historial de lectura</strong><small>${readMessages().length} mensajes recorridos.</small></span><button class="secondary-button" type="button" data-action="clear-read">${icon("trash")}Borrar historial</button></div>
            <div class="setting-row"><span><strong>Favoritos</strong><small>${favorites().length} mensajes guardados.</small></span><button class="secondary-button" type="button" data-action="clear-favorites">${icon("trash")}Borrar favoritos</button></div>
          </section>
        </div>
      </section>`;
  }

  function renderNotFound() {
    document.title = "No encontrado · Vida Feliz";
    app.innerHTML = `<section class="page narrow">${emptyState("compass", "No encontramos esta sección", "Regresa al mensaje de hoy para continuar.", "Ir a hoy", "go-today")}</section>`;
  }

  function parseRoute() {
    const raw = (location.hash || "#hoy").slice(1);
    if (raw.indexOf("tema=") === 0) return { name: "topic", value: decodeURIComponent(raw.slice(5)) };
    if (raw.indexOf("mensaje=") === 0) return { name: "message", value: Number(raw.slice(8)) };
    if (["hoy", "temas", "favoritos", "mas"].includes(raw)) return { name: raw };
    return { name: "not-found" };
  }

  function updateNavigation(route) {
    const active = route.name === "topic" || route.name === "message" ? "temas" : route.name;
    document.querySelectorAll("[data-route-link]").forEach(function (link) {
      const isActive = link.dataset.routeLink === active;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
    });
  }

  function render(options) {
    const opts = options || {};
    const scrollY = window.scrollY;
    if (messages.length !== CONFIG.totalMensajes) {
      app.innerHTML = `<section class="page narrow">${emptyState("info", "Contenido incompleto", "La aplicación esperaba 200 mensajes y no pudo iniciar correctamente.", "Recargar", "reload")}</section>`;
      return;
    }
    const route = parseRoute();
    updateNavigation(route);
    if (route.name === "hoy") renderHome();
    else if (route.name === "temas") renderTopics(false);
    else if (route.name === "topic") renderTopicDetail(route.value, false);
    else if (route.name === "favoritos") renderFavorites();
    else if (route.name === "message") renderMessageDetail(route.value);
    else if (route.name === "mas") renderMore();
    else renderNotFound();

    if (opts.preserveScroll) requestAnimationFrame(function () { window.scrollTo(0, scrollY); });
    else window.scrollTo({ top: 0, behavior: "auto" });
  }

  async function shareMessage(id) {
    const message = messageById(id);
    if (!message) return;
    const text = `Vida Feliz · Mensaje ${message.numeroOriginal}\n\n${message.textoRevisado || message.textoOriginal}\n\nEspíritu: Joanna de Ângelis\nPsicografía: Divaldo Pereira Franco`;
    const shareData = { title: `Vida Feliz · Mensaje ${message.numeroOriginal}`, text: text };
    if (["http:", "https:"].includes(location.protocol)) shareData.url = location.href.split("#")[0] + `#mensaje=${message.numeroOriginal}`;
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
      const aSpanish = /^es(-|_)/i.test(a.lang) ? 0 : 1;
      const bSpanish = /^es(-|_)/i.test(b.lang) ? 0 : 1;
      return aSpanish - bSpanish || String(a.lang).localeCompare(String(b.lang)) || String(a.name).localeCompare(String(b.name));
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
    utterance.lang = voice && voice.lang ? voice.lang : "es-ES";
    utterance.rate = speechRate();
    utterance.pitch = 1;
    utterance.onend = function () {
      state.speakingMessageId = null;
      state.speakingPreview = false;
      state.currentUtterance = null;
      render({ preserveScroll: true });
    };
    utterance.onerror = function () {
      state.speakingMessageId = null;
      state.speakingPreview = false;
      state.currentUtterance = null;
      showToast("La lectura se interrumpió.");
      render({ preserveScroll: true });
    };
    state.speakingMessageId = preview ? null : Number(messageId);
    state.speakingPreview = Boolean(preview);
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

  function stopSpeech(shouldRender) {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    state.speakingMessageId = null;
    state.speakingPreview = false;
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

  function handleAction(button) {
    const action = button.dataset.action;
    const id = Number(button.dataset.id);
    if (action === "favorite") toggleFavorite(id);
    else if (action === "share") shareMessage(id);
    else if (action === "speak") speakMessage(id);
    else if (action === "stop-speech") stopSpeech(true);
    else if (action === "test-voice") testVoice();
    else if (action === "set-appearance") applyAppearance(button.dataset.value);
    else if (action === "set-font") applyFont(button.dataset.value);
    else if (action === "enter-serene") toggleSerene(true);
    else if (action === "exit-serene") toggleSerene(false);
    else if (action === "clear-search") clearSearch();
    else if (action === "load-more") {
      state.explore.page += 1;
      const route = parseRoute();
      if (route.name === "topic") renderTopicDetail(route.value, false); else renderTopics(false);
    }
    else if (action === "go-topics") location.hash = "#temas";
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
      if (window.confirm("¿Deseas borrar todos los mensajes favoritos guardados en este dispositivo?")) {
        setStoredArray(STORAGE.favorites, []);
        showToast("Favoritos borrados.");
        render({ preserveScroll: true });
      }
    }
    else if (action === "apply-update" && state.installingWorker) state.installingWorker.postMessage({ type: "SKIP_WAITING" });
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
    if (!("serviceWorker" in navigator) || !allowed) return;
    navigator.serviceWorker.register("./service-worker.js").then(function (registration) {
      registration.addEventListener("updatefound", function () {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener("statechange", function () {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            state.installingWorker = worker;
            updateBanner.hidden = false;
          }
        });
      });
      if (registration.waiting) {
        state.installingWorker = registration.waiting;
        updateBanner.hidden = false;
      }
    }).catch(function () { /* La aplicación continúa disponible sin registro offline. */ });

    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (refreshing) return;
      refreshing = true;
      location.reload();
    });
  }

  function validateContent() {
    if (messages.length !== CONFIG.totalMensajes) return false;
    const numbers = messages.map(function (message) { return Number(message.numeroOriginal); });
    const uniqueNumbers = new Set(numbers);
    const reflections = messages.map(function (message) { return String(message.reflexion || message.preguntaReflexion || "").trim(); });
    const uniqueReflections = new Set(reflections.map(normalizeText));
    return uniqueNumbers.size === CONFIG.totalMensajes &&
      numbers.every(function (number, index) { return number === index + 1; }) &&
      messages.every(function (message) { return String(message.textoOriginal || "").trim().length > 0; }) &&
      reflections.every(Boolean) && uniqueReflections.size === CONFIG.totalMensajes;
  }

  function init() {
    fillStaticIcons();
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

    if (!validateContent()) {
      app.innerHTML = `<section class="page narrow">${emptyState("info", "Contenido incompleto", "No fue posible iniciar los 200 mensajes correctamente.", "Recargar", "reload")}</section>`;
    } else {
      render();
    }

    window.addEventListener("hashchange", function () {
      stopSpeech(false);
      if (state.serene) toggleSerene(false);
      state.explore.page = 1;
      render();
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
