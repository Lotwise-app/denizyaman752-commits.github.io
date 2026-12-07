/* Generated from src/ – do not edit, run npm run build */
(function() {
  var PLACEHOLDER = "BITTE_EINTRAGEN";
  var cfg = typeof LOTWISE_CONFIG !== "undefined" ? LOTWISE_CONFIG : null;
  var prop = cfg && cfg.TAWK_PROPERTY_ID ? String(cfg.TAWK_PROPERTY_ID).trim() : "";
  if (!prop || prop === PLACEHOLDER) return;
  var lang = (document.documentElement.getAttribute("lang") || "en").slice(0, 2);
  if (lang !== "de" && lang !== "tr") lang = "en";
  var I18N = {
    en: {
      chat: "Chat",
      title: "Live chat",
      notice: "Chat is provided by tawk.to. Clicking \u201CStart chat\u201D connects to tawk.to.",
      start: "Start chat",
      close: "Close"
    },
    de: {
      chat: "Chat",
      title: "Live-Chat",
      notice: "Der Chat wird von tawk.to bereitgestellt. Mit Klick auf \u201EChat starten\u201C wird eine Verbindung zu tawk.to aufgebaut.",
      start: "Chat starten",
      close: "Schlie\xDFen"
    },
    tr: {
      chat: "Sohbet",
      title: "Canl\u0131 sohbet",
      notice: "Sohbet tawk.to taraf\u0131ndan sa\u011Flan\u0131r. \u201CSohbeti ba\u015Flat\u201Da bas\u0131nca tawk.to\u2019ya ba\u011Flant\u0131 kurulur.",
      start: "Sohbeti ba\u015Flat",
      close: "Kapat"
    }
  };
  var t = I18N[lang] || I18N.en;
  var style = document.createElement("style");
  style.textContent = [
    "#lwChatBtn{position:fixed;right:16px;bottom:16px;z-index:9998;min-height:44px;padding:10px 16px;",
    "border-radius:999px;border:1px solid #24314F;background:#16213A;color:#E6ECF7;font:600 14px/1.2 Inter,system-ui,sans-serif;",
    "cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35)}",
    "#lwChatBtn:hover{background:#1A2744}",
    "#lwChatPanel{position:fixed;right:16px;bottom:68px;z-index:9999;width:min(320px,calc(100vw - 32px));",
    "background:#111A2E;color:#E6ECF7;border:1px solid #24314F;border-radius:14px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,.45);",
    "font:14px/1.45 Inter,system-ui,sans-serif}",
    "#lwChatPanel[hidden]{display:none!important}",
    "#lwChatPanel h2{margin:0 0 8px;font-size:16px}",
    "#lwChatPanel p{margin:0 0 14px;color:#93A2C0}",
    "#lwChatPanel .row{display:flex;gap:8px;flex-wrap:wrap}",
    "#lwChatPanel button{min-height:40px;padding:8px 14px;border-radius:10px;border:1px solid #24314F;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}",
    "#lwChatPanel .go{background:#3B82F6;border-color:#3B82F6;color:#fff}",
    "#lwChatPanel .no{background:transparent;color:#E6ECF7}"
  ].join("");
  document.head.appendChild(style);
  var btn = document.createElement("button");
  btn.type = "button";
  btn.id = "lwChatBtn";
  btn.textContent = t.chat;
  btn.setAttribute("aria-haspopup", "dialog");
  var panel = document.createElement("div");
  panel.id = "lwChatPanel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", t.title);
  panel.innerHTML = "<h2>" + t.title + "</h2><p>" + t.notice + '</p><div class="row"><button type="button" class="go" id="lwChatStart">' + t.start + '</button><button type="button" class="no" id="lwChatClose">' + t.close + "</button></div>";
  function mount() {
    document.body.appendChild(btn);
    document.body.appendChild(panel);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
  var loaded = false;
  function loadTawk() {
    if (loaded) return;
    loaded = true;
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = /* @__PURE__ */ new Date();
    var s1 = document.createElement("script");
    s1.async = true;
    s1.src = "https://embed.tawk.to/" + prop;
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");
    var s0 = document.getElementsByTagName("script")[0];
    s0.parentNode.insertBefore(s1, s0);
  }
  btn.addEventListener("click", function() {
    if (loaded) {
      try {
        if (window.Tawk_API && typeof window.Tawk_API.maximize === "function") window.Tawk_API.maximize();
      } catch (e) {
      }
      return;
    }
    panel.hidden = !panel.hidden;
  });
  panel.querySelector("#lwChatClose").addEventListener("click", function() {
    panel.hidden = true;
  });
  panel.querySelector("#lwChatStart").addEventListener("click", function() {
    panel.hidden = true;
    loadTawk();
  });
})();
