/* Generated from src/ – do not edit, run npm run build */
(function() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  var lang = (document.documentElement.getAttribute("lang") || "en").slice(0, 2);
  if (lang !== "de" && lang !== "tr") lang = "en";
  var I18N = {
    en: {
      install: "Install app",
      update: "Update available \u2013 reload",
      reload: "Reload",
      iosTitle: "Install on iPhone",
      iosBody: "Tap Share, then \u201CAdd to Home Screen\u201D.",
      close: "Close"
    },
    de: {
      install: "App installieren",
      update: "Update verf\xFCgbar \u2013 neu laden",
      reload: "Neu laden",
      iosTitle: "Auf dem iPhone installieren",
      iosBody: "Tippe auf Teilen, dann \u201EZum Home-Bildschirm\u201C.",
      close: "Schlie\xDFen"
    },
    tr: {
      install: "Uygulamay\u0131 y\xFCkle",
      update: "G\xFCncelleme var \u2013 yeniden y\xFCkle",
      reload: "Yeniden y\xFCkle",
      iosTitle: "iPhone\u2019a y\xFCkle",
      iosBody: "Payla\u015F\u2019a dokunun, sonra \u201CAna Ekrana Ekle\u201D.",
      close: "Kapat"
    }
  };
  var t = I18N[lang] || I18N.en;
  var style = document.createElement("style");
  style.textContent = [
    "#lwPwaBar{position:fixed;left:16px;bottom:16px;z-index:9997;display:flex;gap:8px;flex-wrap:wrap;align-items:center;",
    "max-width:calc(100vw - 120px)}",
    "#lwPwaBar button,#lwPwaIos button{min-height:40px;padding:8px 14px;border-radius:999px;border:1px solid #24314F;",
    "background:#16213A;color:#E6ECF7;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}",
    "#lwPwaBar .upd{background:#3B82F6;border-color:#3B82F6;color:#fff}",
    "#lwPwaIos{position:fixed;left:16px;right:16px;bottom:72px;z-index:9997;max-width:360px;",
    "background:#111A2E;border:1px solid #24314F;border-radius:14px;padding:14px;color:#E6ECF7;",
    "font:14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 12px 32px rgba(0,0,0,.4)}",
    "#lwPwaIos[hidden]{display:none!important}",
    "#lwPwaIos h2{margin:0 0 6px;font-size:15px}",
    "#lwPwaIos p{margin:0 0 10px;color:#93A2C0}"
  ].join("");
  document.head.appendChild(style);
  var bar = document.createElement("div");
  bar.id = "lwPwaBar";
  var installBtn = document.createElement("button");
  installBtn.type = "button";
  installBtn.id = "lwInstallBtn";
  installBtn.textContent = t.install;
  installBtn.hidden = true;
  bar.appendChild(installBtn);
  var ios = document.createElement("div");
  ios.id = "lwPwaIos";
  ios.hidden = true;
  ios.innerHTML = "<h2>" + t.iosTitle + "</h2><p>" + t.iosBody + '</p><button type="button" id="lwPwaIosClose">' + t.close + "</button>";
  function mount() {
    document.body.appendChild(bar);
    document.body.appendChild(ios);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function(e) {
    e.preventDefault();
    deferred = e;
    installBtn.hidden = false;
  });
  function isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  }
  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }
  if (isIos() && !isStandalone()) {
    installBtn.hidden = false;
  }
  installBtn.addEventListener("click", function() {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.finally(function() {
        deferred = null;
        installBtn.hidden = true;
      });
      return;
    }
    if (isIos()) ios.hidden = false;
  });
  ios.querySelector("#lwPwaIosClose").addEventListener("click", function() {
    ios.hidden = true;
  });
  if (!("serviceWorker" in navigator)) return;
  try {
    if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform()) return;
  } catch (e) {
  }
  var swUrl = "/sw.js";
  var wantReload = false;
  navigator.serviceWorker.register(swUrl).then(function(reg) {
    function showUpdate(worker) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "upd";
      b.textContent = t.update;
      b.addEventListener("click", function() {
        wantReload = true;
        if (worker) worker.postMessage({ type: "SKIP_WAITING" });
        window.location.reload();
      });
      bar.appendChild(b);
    }
    if (reg.waiting) showUpdate(reg.waiting);
    reg.addEventListener("updatefound", function() {
      var nw = reg.installing;
      if (!nw) return;
      nw.addEventListener("statechange", function() {
        if (nw.state === "installed" && navigator.serviceWorker.controller) showUpdate(nw);
      });
    });
  }).catch(function() {
  });
  navigator.serviceWorker.addEventListener("controllerchange", function() {
    if (!wantReload) return;
    window.location.reload();
  });
})();
