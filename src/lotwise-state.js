/* Lotwise v3.0 – shared loading / error / stale states (7 languages).
   Every network load shows a spinner, gives up after a timeout and then says in plain
   language what is missing, with a "Try again" button. Never an endless spinner. */
(function (root) {
  "use strict";
  var T = {
    en: {
      loading: "Loading data…",
      down: "Data currently unavailable – {src} is not responding.",
      downAny: "Data currently unavailable – the data source is not responding.",
      offline: "You seem to be offline. Check your internet connection.",
      retry: "Try again",
      stale: "Last update {time} – data may be outdated.",
      updated: "Updated {time}"
    },
    de: {
      loading: "Daten werden geladen…",
      down: "Daten gerade nicht verfügbar – {src} antwortet nicht.",
      downAny: "Daten gerade nicht verfügbar – die Datenquelle antwortet nicht.",
      offline: "Du scheinst offline zu sein. Prüfe deine Internetverbindung.",
      retry: "Erneut versuchen",
      stale: "Letzte Aktualisierung {time} – Daten können veraltet sein.",
      updated: "Aktualisiert {time}"
    },
    tr: {
      loading: "Veriler yükleniyor…",
      down: "Veriler şu anda kullanılamıyor – {src} yanıt vermiyor.",
      downAny: "Veriler şu anda kullanılamıyor – veri kaynağı yanıt vermiyor.",
      offline: "Çevrimdışı görünüyorsun. İnternet bağlantını kontrol et.",
      retry: "Tekrar dene",
      stale: "Son güncelleme {time} – veriler güncel olmayabilir.",
      updated: "Güncellendi {time}"
    },
    ar: {
      loading: "جارٍ تحميل البيانات…",
      down: "البيانات غير متاحة حاليًا – {src} لا يستجيب.",
      downAny: "البيانات غير متاحة حاليًا – مصدر البيانات لا يستجيب.",
      offline: "يبدو أنك غير متصل. تحقّق من اتصالك بالإنترنت.",
      retry: "أعد المحاولة",
      stale: "آخر تحديث {time} – قد تكون البيانات قديمة.",
      updated: "تم التحديث {time}"
    },
    es: {
      loading: "Cargando datos…",
      down: "Datos no disponibles ahora – {src} no responde.",
      downAny: "Datos no disponibles ahora – la fuente de datos no responde.",
      offline: "Parece que no tienes conexión. Revisa tu internet.",
      retry: "Reintentar",
      stale: "Última actualización {time} – los datos pueden estar desactualizados.",
      updated: "Actualizado {time}"
    },
    ru: {
      loading: "Загрузка данных…",
      down: "Данные сейчас недоступны – {src} не отвечает.",
      downAny: "Данные сейчас недоступны – источник данных не отвечает.",
      offline: "Похоже, вы офлайн. Проверьте подключение к интернету.",
      retry: "Повторить",
      stale: "Последнее обновление {time} – данные могут быть устаревшими.",
      updated: "Обновлено {time}"
    },
    pt: {
      loading: "Carregando dados…",
      down: "Dados indisponíveis no momento – {src} não responde.",
      downAny: "Dados indisponíveis no momento – a fonte de dados não responde.",
      offline: "Parece que você está offline. Verifique sua conexão.",
      retry: "Tentar novamente",
      stale: "Última atualização {time} – os dados podem estar desatualizados.",
      updated: "Atualizado {time}"
    }
  };
  var TIMEOUT_MS = 10000;

  function lang() {
    var l = ((root.document && document.documentElement.getAttribute("lang")) || "en").toLowerCase().slice(0, 2);
    return T[l] ? l : "en";
  }
  function t(key, vars) {
    var s = (T[lang()] || T.en)[key] || T.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtTime(ms) {
    var d = new Date(ms);
    try {
      var sameDay = new Date().toDateString() === d.toDateString();
      var o = sameDay ? { hour: "2-digit", minute: "2-digit" } : { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" };
      return d.toLocaleString(lang() === "ar" ? "ar" : lang(), o);
    } catch (e) {
      return d.toISOString().slice(0, 16).replace("T", " ");
    }
  }
  function isOffline() { return !!(root.navigator && root.navigator.onLine === false); }

  function loadingHtml(text) {
    return "<div class=\"lw-state lw-state-loading\" role=\"status\" aria-live=\"polite\" data-lw-state=\"loading\">" +
      "<span class=\"lw-spin\" aria-hidden=\"true\"></span><span>" + esc(text || t("loading")) + "</span></div>";
  }
  function errorHtml(opts) {
    opts = opts || {};
    var msg = opts.message || (isOffline() ? t("offline") : (opts.source ? t("down", { src: opts.source }) : t("downAny")));
    return "<div class=\"lw-state lw-state-error\" role=\"alert\" data-lw-state=\"error\">" +
      "<span class=\"lw-state-msg\">" + esc(msg) + "</span>" +
      (opts.retry === false ? "" : "<button type=\"button\" class=\"lw-btn lw-btn-secondary lw-btn-sm\" data-lw-retry>" + esc(t("retry")) + "</button>") +
      "</div>";
  }
  function staleHtml(ms) {
    return "<div class=\"lw-state lw-state-stale\" role=\"status\" data-lw-state=\"stale\"><span>" +
      esc(t("stale", { time: fmtTime(ms) })) + "</span></div>";
  }
  /** Render a state into el. onRetry is wired to the button of an error state. */
  function show(el, state, opts) {
    if (!el) return;
    opts = opts || {};
    if (state === "loading") el.innerHTML = loadingHtml(opts.text);
    else if (state === "error") el.innerHTML = errorHtml(opts);
    else if (state === "stale") el.innerHTML = staleHtml(opts.time);
    else el.innerHTML = "";
    var btn = el.querySelector("[data-lw-retry]");
    if (btn && typeof opts.onRetry === "function") {
      btn.addEventListener("click", function () { opts.onRetry(); });
    }
  }
  /** Reject a promise that takes longer than ms (default 10 s). */
  function withTimeout(promise, ms) {
    var timer = null;
    var guard = new Promise(function (_, reject) {
      timer = setTimeout(function () { reject(new Error("TIMEOUT")); }, ms || TIMEOUT_MS);
    });
    return Promise.race([promise, guard]).then(function (v) { clearTimeout(timer); return v; },
      function (e) { clearTimeout(timer); throw e; });
  }
  /** fetch() with an abort after ms. */
  function fetchTimeout(url, opts, ms) {
    opts = opts || {};
    var ctrl = null;
    try { if (typeof AbortController !== "undefined") ctrl = new AbortController(); } catch (e) { ctrl = null; }
    var o = {};
    Object.keys(opts).forEach(function (k) { o[k] = opts[k]; });
    if (ctrl) o.signal = ctrl.signal;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, ms || TIMEOUT_MS);
    return withTimeout(fetch(url, o), (ms || TIMEOUT_MS) + 50).then(function (r) { clearTimeout(timer); return r; },
      function (e) { clearTimeout(timer); throw e; });
  }

  root.LotwiseState = {
    T: T,
    TIMEOUT_MS: TIMEOUT_MS,
    t: t,
    fmtTime: fmtTime,
    loadingHtml: loadingHtml,
    errorHtml: errorHtml,
    staleHtml: staleHtml,
    show: show,
    withTimeout: withTimeout,
    fetchTimeout: fetchTimeout
  };
})(typeof window !== "undefined" ? window : this);
