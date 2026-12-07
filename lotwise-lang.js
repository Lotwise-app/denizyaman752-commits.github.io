/* Generated from src/ – do not edit, run npm run build */
(function() {
  if (typeof document === "undefined") return;
  var SITE = "https://denizyaman752-commits.github.io";
  var LANGS = [
    { id: "en", hreflang: "en", native: "English" },
    { id: "de", hreflang: "de", native: "Deutsch" },
    { id: "tr", hreflang: "tr", native: "T\xFCrk\xE7e" },
    { id: "ar", hreflang: "ar", native: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629" },
    { id: "es", hreflang: "es", native: "Espa\xF1ol" },
    { id: "ru", hreflang: "ru", native: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439" },
    { id: "pt", hreflang: "pt-BR", native: "Portugu\xEAs (Brasil)" }
  ];
  var CHOSEN_KEY = "tc_lang_chosen";
  var LANG_KEY = "tc_lang";
  var SUGGEST = {
    en: { suggest: "Prefer %s?", keep: "Stay on this language", switch: "Switch" },
    de: { suggest: "%s bevorzugen?", keep: "Bei dieser Sprache bleiben", switch: "Wechseln" },
    tr: { suggest: "%s tercih edilsin mi?", keep: "Bu dilde kal", switch: "De\u011Fi\u015Ftir" },
    ar: { suggest: "\u062A\u0641\u0636\u0651\u0644 %s\u061F", keep: "\u0627\u0644\u0628\u0642\u0627\u0621 \u0639\u0644\u0649 \u0647\u0630\u0647 \u0627\u0644\u0644\u063A\u0629", switch: "\u062A\u0628\u062F\u064A\u0644" },
    es: { suggest: "\xBFPrefieres %s?", keep: "Quedarse en este idioma", switch: "Cambiar" },
    ru: { suggest: "\u041F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u0442\u0435 %s?", keep: "\u041E\u0441\u0442\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u044F\u0437\u044B\u043A\u0435", switch: "\u0421\u043C\u0435\u043D\u0438\u0442\u044C" },
    pt: { suggest: "Prefere %s?", keep: "Ficar neste idioma", switch: "Mudar" }
  };
  function pageLang() {
    var raw = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    if (raw.indexOf("pt") === 0) return "pt";
    return raw.slice(0, 2);
  }
  function enPathFromLocation() {
    var p = location.pathname || "/";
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
    var n = navigator.languages && navigator.languages[0] || navigator.language || "en";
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
    } catch (e) {
    }
  }
  function wireSelect(sel) {
    if (!sel) return;
    var cur = pageLang();
    sel.value = cur;
    sel.addEventListener("change", function() {
      var next = sel.value;
      markChosen(next);
      var enPath = sel.getAttribute("data-en-path") || enPathFromLocation();
      location.href = urlFor(next, enPath);
    });
  }
  function showSuggest() {
    var chosen = false;
    try {
      chosen = localStorage.getItem(CHOSEN_KEY) === "1";
    } catch (e) {
    }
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
    bar.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 16px;background:#16213A;border-bottom:1px solid #24314F;color:#E6ECF7;font:14px/1.4 Inter,system-ui,sans-serif";
    var msg = document.createElement("span");
    msg.style.flex = "1";
    msg.textContent = copy.suggest.replace("%s", meta.native);
    var keep = document.createElement("button");
    keep.type = "button";
    keep.textContent = copy.keep;
    keep.style.cssText = "min-height:36px;padding:6px 12px;border-radius:10px;border:1px solid #24314F;background:#0B1220;color:#E6ECF7;cursor:pointer;font:600 13px Inter,system-ui,sans-serif";
    var go = document.createElement("button");
    go.type = "button";
    go.textContent = copy.switch + " \xB7 " + meta.native;
    go.style.cssText = "min-height:36px;padding:6px 12px;border-radius:10px;border:1px solid #3B82F6;background:#3B82F6;color:#fff;cursor:pointer;font:600 13px Inter,system-ui,sans-serif";
    keep.addEventListener("click", function() {
      markChosen(cur);
      bar.remove();
    });
    go.addEventListener("click", function() {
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
  ready(function() {
    var nodes = document.querySelectorAll("#langSelect, select.lang-select");
    for (var i = 0; i < nodes.length; i++) wireSelect(nodes[i]);
    showSuggest();
  });
  window.LotwiseLang = {
    langs: LANGS,
    urlFor,
    pageLang,
    enPathFromLocation,
    markChosen,
    SITE
  };
})();
