/* Generated from src/ – do not edit, run npm run build */
(function() {
  if (typeof window === "undefined") return;
  var PLACEHOLDER = "BITTE_EINTRAGEN";
  var cfg = typeof LOTWISE_CONFIG !== "undefined" ? LOTWISE_CONFIG : null;
  var prop = cfg && cfg.TAWK_PROPERTY_ID ? String(cfg.TAWK_PROPERTY_ID).trim() : "";
  var configured = !!(prop && prop !== PLACEHOLDER);
  var lang = "en";
  try {
    if (typeof document !== "undefined" && document.documentElement) {
      lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    }
  } catch (e) {
  }
  if (lang.indexOf("pt") === 0) lang = "pt";
  else lang = lang.slice(0, 2);
  if (["en", "de", "tr", "ar", "es", "ru", "pt"].indexOf(lang) < 0) lang = "en";
  var I18N = {
    en: {
      title: "Live chat",
      notice: "Chat is provided by tawk.to. Clicking \u201CStart chat\u201D connects to tawk.to.",
      start: "Start chat",
      close: "Close",
      helpBtn: "Start live chat"
    },
    de: {
      title: "Live-Chat",
      notice: "Der Chat wird von tawk.to bereitgestellt. Mit Klick auf \u201EChat starten\u201C wird eine Verbindung zu tawk.to aufgebaut.",
      start: "Chat starten",
      close: "Schlie\xDFen",
      helpBtn: "Live-Chat starten"
    },
    tr: {
      title: "Canl\u0131 sohbet",
      notice: "Sohbet tawk.to taraf\u0131ndan sa\u011Flan\u0131r. \u201CSohbeti ba\u015Flat\u201Da bas\u0131nca tawk.to\u2019ya ba\u011Flant\u0131 kurulur.",
      start: "Sohbeti ba\u015Flat",
      close: "Kapat",
      helpBtn: "Canl\u0131 sohbeti ba\u015Flat"
    },
    ar: {
      title: "\u0645\u062D\u0627\u062F\u062B\u0629 \u0645\u0628\u0627\u0634\u0631\u0629",
      notice: "\u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0639\u0628\u0631 tawk.to. \u0628\u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \xAB\u0628\u062F\u0621 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629\xBB \u064A\u062A\u0645 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0640 tawk.to.",
      start: "\u0628\u062F\u0621 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629",
      close: "\u0625\u063A\u0644\u0627\u0642",
      helpBtn: "\u0628\u062F\u0621 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629"
    },
    es: {
      title: "Chat en vivo",
      notice: "El chat lo proporciona tawk.to. Al pulsar \xABIniciar chat\xBB se conecta con tawk.to.",
      start: "Iniciar chat",
      close: "Cerrar",
      helpBtn: "Iniciar chat en vivo"
    },
    ru: {
      title: "\u041E\u043D\u043B\u0430\u0439\u043D-\u0447\u0430\u0442",
      notice: "\u0427\u0430\u0442 \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 tawk.to. \u041D\u0430\u0436\u0430\u0442\u0438\u0435 \xAB\u041D\u0430\u0447\u0430\u0442\u044C \u0447\u0430\u0442\xBB \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043A tawk.to.",
      start: "\u041D\u0430\u0447\u0430\u0442\u044C \u0447\u0430\u0442",
      close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
      helpBtn: "\u041D\u0430\u0447\u0430\u0442\u044C \u043E\u043D\u043B\u0430\u0439\u043D-\u0447\u0430\u0442"
    },
    pt: {
      title: "Chat ao vivo",
      notice: "O chat \xE9 fornecido pelo tawk.to. Ao clicar em \xABIniciar chat\xBB voc\xEA se conecta ao tawk.to.",
      start: "Iniciar chat",
      close: "Fechar",
      helpBtn: "Iniciar chat ao vivo"
    }
  };
  var t = I18N[lang] || I18N.en;
  var loaded = false;
  var panel = null;
  function ensureStyles() {
    if (document.getElementById("lwChatStyle")) return;
    var style = document.createElement("style");
    style.id = "lwChatStyle";
    style.textContent = [
      "#lwChatPanel{position:fixed;right:16px;bottom:66px;z-index:10000;width:min(320px,calc(100vw - 32px));",
      "background:#111A2E;color:#E6ECF7;border:1px solid #24314F;border-radius:14px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,.45);",
      "font:14px/1.45 Inter,system-ui,sans-serif}",
      "#lwChatPanel[hidden]{display:none!important}",
      "#lwChatPanel h2{margin:0 0 8px;font-size:16px}",
      "#lwChatPanel p{margin:0 0 14px;color:#93A2C0}",
      "#lwChatPanel .row{display:flex;gap:8px;flex-wrap:wrap}",
      "#lwChatPanel button{min-height:40px;padding:8px 14px;border-radius:10px;border:1px solid #24314F;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}",
      "#lwChatPanel .go{background:#3B82F6;border-color:#3B82F6;color:#fff}",
      "#lwChatPanel .no{background:transparent;color:#E6ECF7}",
      "html[dir=rtl] #lwChatPanel{right:auto;left:16px}"
    ].join("");
    document.head.appendChild(style);
  }
  function loadTawk() {
    if (loaded || !configured) return;
    loaded = true;
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = /* @__PURE__ */ new Date();
    var s1 = document.createElement("script");
    s1.async = true;
    s1.src = "https://embed.tawk.to/" + prop;
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");
    var s0 = document.getElementsByTagName("script")[0];
    if (s0 && s0.parentNode) s0.parentNode.insertBefore(s1, s0);
    else document.head.appendChild(s1);
  }
  function ensurePanel() {
    if (panel) return panel;
    ensureStyles();
    panel = document.createElement("div");
    panel.id = "lwChatPanel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", t.title);
    panel.innerHTML = "<h2>" + t.title + "</h2><p>" + t.notice + '</p><div class="row"><button type="button" class="go" id="lwChatStart">' + t.start + '</button><button type="button" class="no" id="lwChatClose">' + t.close + "</button></div>";
    document.body.appendChild(panel);
    panel.querySelector("#lwChatClose").addEventListener("click", function() {
      panel.hidden = true;
    });
    panel.querySelector("#lwChatStart").addEventListener("click", function() {
      panel.hidden = true;
      loadTawk();
      try {
        if (window.Tawk_API && typeof window.Tawk_API.maximize === "function") window.Tawk_API.maximize();
      } catch (e) {
      }
    });
    return panel;
  }
  function openConfirm() {
    if (!configured) return false;
    if (loaded) {
      try {
        if (window.Tawk_API && typeof window.Tawk_API.maximize === "function") window.Tawk_API.maximize();
      } catch (e) {
      }
      return true;
    }
    ensurePanel().hidden = false;
    return true;
  }
  window.LotwiseChat = {
    available: function() {
      return configured;
    },
    openConfirm,
    load: loadTawk,
    helpLabel: function() {
      return t.helpBtn;
    }
  };
})();
