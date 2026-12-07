/**
 * Service worker, install hint (top banner + footer), update prompt.
 * Install is never a floating bottom-left control (avoids covering form fields).
 */
(function () {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
  if (lang.indexOf("pt") === 0) lang = "pt"; else lang = lang.slice(0, 2);
  if (["en","de","tr","ar","es","ru","pt"].indexOf(lang) < 0) lang = "en";
  var I18N = {
    en: {
      install: "Install app",
      later: "Later",
      banner: "Install Lotwise as an app for quick access.",
      update: "Update available – reload",
      iosTitle: "Install on iPhone",
      iosBody: "Tap Share, then “Add to Home Screen”.",
      close: "Close"
    },
    de: {
      install: "App installieren",
      later: "Später",
      banner: "Lotwise als App installieren – schneller Zugriff.",
      update: "Update verfügbar – neu laden",
      iosTitle: "Auf dem iPhone installieren",
      iosBody: "Tippe auf Teilen, dann „Zum Home-Bildschirm“.",
      close: "Schließen"
    },
    tr: {
      install: "Uygulamayı yükle",
      later: "Sonra",
      banner: "Lotwise’ı uygulama olarak yükleyin – hızlı erişim.",
      update: "Güncelleme var – yeniden yükle",
      iosTitle: "iPhone’a yükle",
      iosBody: "Paylaş’a dokunun, sonra “Ana Ekrana Ekle”.",
      close: "Kapat"
    },
    ar: {
      install: "تثبيت التطبيق",
      later: "لاحقًا",
      banner: "ثبّت Lotwise كتطبيق للوصول السريع.",
      update: "يتوفر تحديث – أعد التحميل",
      iosTitle: "التثبيت على iPhone",
      iosBody: "اضغط مشاركة، ثم «إضافة إلى الشاشة الرئيسية».",
      close: "إغلاق"
    },
    es: {
      install: "Instalar app",
      later: "Más tarde",
      banner: "Instala Lotwise como app para acceso rápido.",
      update: "Actualización disponible – recargar",
      iosTitle: "Instalar en iPhone",
      iosBody: "Toca Compartir y luego «Añadir a pantalla de inicio».",
      close: "Cerrar"
    },
    ru: {
      install: "Установить приложение",
      later: "Позже",
      banner: "Установите Lotwise как приложение для быстрого доступа.",
      update: "Доступно обновление – перезагрузить",
      iosTitle: "Установка на iPhone",
      iosBody: "Нажмите «Поделиться», затем «На экран „Домой“».",
      close: "Закрыть"
    },
    pt: {
      install: "Instalar app",
      later: "Depois",
      banner: "Instale o Lotwise como app para acesso rápido.",
      update: "Atualização disponível – recarregar",
      iosTitle: "Instalar no iPhone",
      iosBody: "Toque em Compartilhar e depois em «Adicionar à Tela de Início».",
      close: "Fechar"
    }
  };
  var t = I18N[lang] || I18N.en;
  var DISMISS_KEY = "lw_install_dismiss_until";
  var DAY30 = 30 * 24 * 60 * 60 * 1000;

  function isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }
  function isDismissed() {
    try {
      var until = parseInt(localStorage.getItem(DISMISS_KEY) || "0", 10);
      return Date.now() < until;
    } catch (e) { return false; }
  }
  function dismiss30() {
    try { localStorage.setItem(DISMISS_KEY, String(Date.now() + DAY30)); } catch (e) {}
  }

  var style = document.createElement("style");
  style.textContent = [
    "body{padding-bottom:72px}",
    "footer{padding-bottom:56px !important}",
    "#lwInstallBanner{position:relative;z-index:20;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;",
    "padding:10px 16px;background:#16213A;border-bottom:1px solid #24314F;color:#E6ECF7;",
    "font:14px/1.4 Inter,system-ui,sans-serif}",
    "#lwInstallBanner[hidden]{display:none!important}",
    "#lwInstallBanner .msg{flex:1;min-width:160px;color:#C5D0E6}",
    "#lwInstallBanner button,#lwFooterInstall,#lwPwaIos button,#lwUpdateBar button{",
    "min-height:36px;padding:6px 12px;border-radius:10px;border:1px solid #24314F;",
    "background:#0B1220;color:#E6ECF7;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}",
    "#lwInstallBanner .go,#lwFooterInstall.go{background:#3B82F6;border-color:#3B82F6;color:#fff}",
    "#lwFooterInstall{display:inline-block;margin:0}",
    "#lwFooterInstall[hidden]{display:none!important}",
    "#lwUpdateBar{position:relative;z-index:21;display:flex;justify-content:center;gap:8px;padding:8px 12px;",
    "background:#1D4ED8;color:#fff;font:600 13px Inter,system-ui,sans-serif}",
    "#lwUpdateBar[hidden]{display:none!important}",
    "#lwUpdateBar button{background:#fff;color:#1D4ED8;border-color:#fff}",
    "#lwPwaIos{position:fixed;left:16px;right:16px;top:72px;z-index:9997;max-width:360px;margin:0 auto;",
    "background:#111A2E;border:1px solid #24314F;border-radius:14px;padding:14px;color:#E6ECF7;",
    "font:14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 12px 32px rgba(0,0,0,.4)}",
    "#lwPwaIos[hidden]{display:none!important}",
    "#lwPwaIos h2{margin:0 0 6px;font-size:15px}",
    "#lwPwaIos p{margin:0 0 10px;color:#93A2C0}"
  ].join("");
  document.head.appendChild(style);

  var banner = document.createElement("div");
  banner.id = "lwInstallBanner";
  banner.hidden = true;
  banner.innerHTML = '<span class="msg"></span>' +
    '<button type="button" class="go" id="lwInstallBtn"></button>' +
    '<button type="button" id="lwInstallLater"></button>';
  banner.querySelector(".msg").textContent = t.banner;
  banner.querySelector("#lwInstallBtn").textContent = t.install;
  banner.querySelector("#lwInstallLater").textContent = t.later;

  var updateBar = document.createElement("div");
  updateBar.id = "lwUpdateBar";
  updateBar.hidden = true;

  var footerBtn = document.createElement("button");
  footerBtn.type = "button";
  footerBtn.id = "lwFooterInstall";
  footerBtn.className = "go";
  footerBtn.textContent = t.install;
  footerBtn.hidden = true;

  var ios = document.createElement("div");
  ios.id = "lwPwaIos";
  ios.hidden = true;
  ios.innerHTML = "<h2>" + t.iosTitle + "</h2><p>" + t.iosBody + "</p>" +
    '<button type="button" id="lwPwaIosClose">' + t.close + "</button>";

  var deferred = null;
  var installAvailable = false;

  function syncInstallUi() {
    var show = installAvailable && !isStandalone() && !isDismissed();
    banner.hidden = !show;
    footerBtn.hidden = !show;
  }

  function doInstall() {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.finally(function () {
        deferred = null;
        installAvailable = false;
        dismiss30();
        syncInstallUi();
      });
      return;
    }
    if (isIos()) ios.hidden = false;
  }

  function mount() {
    document.body.insertBefore(updateBar, document.body.firstChild);
    document.body.insertBefore(banner, document.body.firstChild);
    document.body.appendChild(ios);
    var foot = document.querySelector("footer .wrap") || document.querySelector("footer");
    if (foot) {
      var row = document.createElement("div");
      row.className = "lw-install-foot";
      row.appendChild(footerBtn);
      foot.appendChild(row);
    } else {
      document.body.appendChild(footerBtn);
    }
    banner.querySelector("#lwInstallBtn").addEventListener("click", doInstall);
    footerBtn.addEventListener("click", doInstall);
    banner.querySelector("#lwInstallLater").addEventListener("click", function () {
      dismiss30();
      syncInstallUi();
    });
    ios.querySelector("#lwPwaIosClose").addEventListener("click", function () { ios.hidden = true; });
    syncInstallUi();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    installAvailable = true;
    syncInstallUi();
  });

  if (isIos() && !isStandalone()) {
    installAvailable = true;
    syncInstallUi();
  }

  try {
    if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" &&
        window.Capacitor.isNativePlatform()) {
      return;
    }
  } catch (e) {}

  if (!("serviceWorker" in navigator)) return;
  // Capacitor ships assets inside the app package – skip SW there.
  try {
    if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" &&
        window.Capacitor.isNativePlatform()) return;
  } catch (e) {}
  var swUrl = "/sw.js";
  var wantReload = false;
  function showUpdate(worker) {
    updateBar.hidden = false;
    updateBar.innerHTML = "";
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = t.update;
    b.addEventListener("click", function () {
      wantReload = true;
      if (worker) worker.postMessage({ type: "SKIP_WAITING" });
      window.location.reload();
    });
    updateBar.appendChild(b);
  }

  navigator.serviceWorker.register(swUrl).then(function (reg) {
    if (reg.waiting) showUpdate(reg.waiting);
    reg.addEventListener("updatefound", function () {
      var nw = reg.installing;
      if (!nw) return;
      nw.addEventListener("statechange", function () {
        if (nw.state === "installed" && navigator.serviceWorker.controller) showUpdate(nw);
      });
    });
    // Periodic check so a newly deployed SW is noticed without a full navigation race
    try { setInterval(function () { reg.update(); }, 60 * 60 * 1000); } catch (e) {}
  }).catch(function () {});

  var hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (wantReload) {
      window.location.reload();
      return;
    }
    // skipWaiting activated a new worker while a page was open → prompt reload
    if (hadController) showUpdate(navigator.serviceWorker.controller);
    hadController = true;
  });
})();
