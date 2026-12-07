/**
 * Language select (7 locales), remember choice, suggest browser language (no auto-redirect).
 */
(function () {
  if (typeof document === "undefined") return;

  var SITE = "https://denizyaman752-commits.github.io";
  var LANGS = [
    { id: "en", hreflang: "en", native: "English" },
    { id: "de", hreflang: "de", native: "Deutsch" },
    { id: "tr", hreflang: "tr", native: "Türkçe" },
    { id: "ar", hreflang: "ar", native: "العربية" },
    { id: "es", hreflang: "es", native: "Español" },
    { id: "ru", hreflang: "ru", native: "Русский" },
    { id: "pt", hreflang: "pt-BR", native: "Português (Brasil)" }
  ];
  var CHOSEN_KEY = "tc_lang_chosen";
  var LANG_KEY = "tc_lang";

  var SUGGEST = {
    en: { suggest: "Prefer %s?", keep: "Stay on this language", switch: "Switch" },
    de: { suggest: "%s bevorzugen?", keep: "Bei dieser Sprache bleiben", switch: "Wechseln" },
    tr: { suggest: "%s tercih edilsin mi?", keep: "Bu dilde kal", switch: "Değiştir" },
    ar: { suggest: "تفضّل %s؟", keep: "البقاء على هذه اللغة", switch: "تبديل" },
    es: { suggest: "¿Prefieres %s?", keep: "Quedarse en este idioma", switch: "Cambiar" },
    ru: { suggest: "Предпочитаете %s?", keep: "Остаться на этом языке", switch: "Сменить" },
    pt: { suggest: "Prefere %s?", keep: "Ficar neste idioma", switch: "Mudar" }
  };

  function pageLang() {
    var raw = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    if (raw.indexOf("pt") === 0) return "pt";
    return raw.slice(0, 2);
  }

  function enPathFromLocation() {
    var p = location.pathname || "/";
    // strip leading /{lang}/ 
    var m = p.match(/^\/(de|tr|ar|es|ru|pt)(\/|$)/);
    if (m) {
      p = p.slice(m[1].length + 1) || "/";
      if (p.charAt(0) !== "/") p = "/" + p;
    }
    if (!p || p === "/") return "/";
    if (!/\/$/.test(p) && !/\.[a-z0-9]+$/i.test(p)) p += "/";
    return p;
  }

  function urlFor(lang, enPath) {
    enPath = enPath || enPathFromLocation();
    if (lang === "en") return enPath === "/" ? "/" : enPath;
    if (enPath === "/") return "/" + lang + "/";
    return "/" + lang + enPath;
  }

  function navLang() {
    var n = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    n = String(n).toLowerCase();
    if (n.indexOf("pt") === 0) return "pt";
    var two = n.slice(0, 2);
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].id === two) return two;
    return null;
  }

  function markChosen(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
      localStorage.setItem(CHOSEN_KEY, "1");
    } catch (e) {}
  }

  function wireSelect(sel) {
    if (!sel) return;
    var cur = pageLang();
    sel.value = cur;
    sel.addEventListener("change", function () {
      var next = sel.value;
      markChosen(next);
      var enPath = sel.getAttribute("data-en-path") || enPathFromLocation();
      location.href = urlFor(next, enPath);
    });
  }

  function showSuggest() {
    var chosen = false;
    try { chosen = localStorage.getItem(CHOSEN_KEY) === "1"; } catch (e) {}
    if (chosen) return;
    var want = navLang();
    var cur = pageLang();
    if (!want || want === cur) return;
    var meta = null;
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].id === want) meta = LANGS[i];
    if (!meta) return;
    var copy = SUGGEST[cur] || SUGGEST.en;
    var bar = document.createElement("div");
    bar.className = "lw-lang-suggest";
    bar.setAttribute("role", "status");
    bar.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 16px;" +
      "background:#16213A;border-bottom:1px solid #24314F;color:#E6ECF7;font:14px/1.4 Inter,system-ui,sans-serif";
    var msg = document.createElement("span");
    msg.style.flex = "1";
    msg.textContent = copy.suggest.replace("%s", meta.native);
    var keep = document.createElement("button");
    keep.type = "button";
    keep.textContent = copy.keep;
    keep.style.cssText = "min-height:36px;padding:6px 12px;border-radius:10px;border:1px solid #24314F;background:#0B1220;color:#E6ECF7;cursor:pointer;font:600 13px Inter,system-ui,sans-serif";
    var go = document.createElement("button");
    go.type = "button";
    go.textContent = copy.switch + " · " + meta.native;
    go.style.cssText = "min-height:36px;padding:6px 12px;border-radius:10px;border:1px solid #3B82F6;background:#3B82F6;color:#fff;cursor:pointer;font:600 13px Inter,system-ui,sans-serif";
    keep.addEventListener("click", function () {
      markChosen(cur);
      bar.remove();
    });
    go.addEventListener("click", function () {
      markChosen(want);
      location.href = urlFor(want, enPathFromLocation());
    });
    bar.appendChild(msg);
    bar.appendChild(keep);
    bar.appendChild(go);
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    var nodes = document.querySelectorAll("#langSelect, select.lang-select");
    for (var i = 0; i < nodes.length; i++) wireSelect(nodes[i]);
    showSuggest();
  });

  window.LotwiseLang = {
    langs: LANGS,
    urlFor: urlFor,
    pageLang: pageLang,
    enPathFromLocation: enPathFromLocation,
    markChosen: markChosen,
    SITE: SITE
  };
})();
