/**
 * Generate /de/… and /tr/… HTML from English src pages:
 * translated data-i18n text, <html lang>, title/description, path fixes.
 */
import vm from "node:vm";
import path from "node:path";

const SITE = "https://denizyaman752-commits.github.io";

export const LOCALES = ["de", "tr"];

export const PAGE_SPECS = [
  {
    src: "index.html",
    key: "calc",
    enPath: "/",
    meta: {
      en: {
        title: "Lotwise – Free Position Size Calculator for Crypto Futures",
        description:
          "Lotwise: free position size calculator for crypto futures (Long and Short). Risk/reward, PnL and break-even with fees and slippage, plus short lessons on risk management. English, Deutsch, Türkçe.",
      },
      de: {
        title: "Lotwise – Kostenloser Positionsgrößen-Rechner für Crypto-Futures",
        description:
          "Lotwise: kostenloser Positionsgrößen-Rechner für Crypto-Futures (Long und Short). Risk/Reward, PnL und Break-even mit Gebühren und Slippage, plus kurze Lektionen zum Risikomanagement.",
      },
      tr: {
        title: "Lotwise – Kripto Vadeli İşlemler için Ücretsiz Pozisyon Hesaplayıcı",
        description:
          "Lotwise: kripto vadeli işlemler için ücretsiz pozisyon büyüklüğü hesaplayıcı (Long ve Short). Risk/ödül, kâr/zarar ve başabaş; komisyon ve kayma dahil, kısa risk yönetimi dersleri.",
      },
    },
  },
  {
    src: path.join("trade", "index.html"),
    key: "trade",
    enPath: "/trade/",
    meta: {
      en: {
        title: "Lotwise Practice – Paper Trading with Live Charts and Replay",
        description:
          "Practice crypto futures trading with virtual money: live charts from Binance and OKX, paper trading with fees, slippage and funding, and chart replay of past markets. No login, no real orders.",
      },
      de: {
        title: "Lotwise Üben – Paper Trading mit Live-Charts und Replay",
        description:
          "Crypto-Futures mit virtuellem Geld üben: Live-Charts von Binance und OKX, Paper Trading mit Gebühren, Slippage und Funding sowie Chart-Replay. Kein Login, keine echten Orders.",
      },
      tr: {
        title: "Lotwise Pratik – Canlı Grafik ve Replay ile Kâğıt İşlem",
        description:
          "Sanal parayla kripto vadeli pratik: Binance ve OKX canlı grafikler, komisyon/kayma/funding ile kâğıt işlem ve geçmiş piyasa tekrarı. Giriş yok, gerçek emir yok.",
      },
    },
  },
  {
    src: path.join("journal", "index.html"),
    key: "journal",
    enPath: "/journal/",
    meta: {
      en: {
        title: "Lotwise Journal – Real-Trade Log & Psychology",
        description:
          "Log real trades on this device only. Checklists, rule-break costs and stats. No login, no server. English, Deutsch, Türkçe.",
      },
      de: {
        title: "Lotwise Journal – Echte Trades & Psychologie",
        description:
          "Echte Trades nur auf diesem Gerät speichern. Checklisten, Kosten von Regelbrüchen und Statistik. Kein Login, kein Server.",
      },
      tr: {
        title: "Lotwise Günlük – Gerçek İşlem Kaydı ve Psikoloji",
        description:
          "Gerçek işlemleri yalnızca bu cihazda kaydedin. Kontrol listeleri, kural ihlali maliyeti ve istatistik. Giriş yok, sunucu yok.",
      },
    },
  },
  {
    src: path.join("markets", "index.html"),
    key: "markets",
    enPath: "/markets/",
    meta: {
      en: {
        title: "Lotwise – Markets today (Gold & Crypto)",
        description:
          "Daily facts for BTC, ETH, gold and silver: price, prior-day and session highs/lows, US calendar. Information only – no signals.",
      },
      de: {
        title: "Lotwise – Markt heute (Gold & Krypto)",
        description:
          "Tägliche Fakten zu BTC, ETH, Gold und Silber: Preis, Vortag- und Session-Hoch/Tief, US-Kalender. Nur Information – keine Signale.",
      },
      tr: {
        title: "Lotwise – Piyasa bugün (Altın & Kripto)",
        description:
          "BTC, ETH, altın ve gümüş için günlük bilgiler: fiyat, önceki gün ve seans yüksek/düşük, ABD takvimi. Yalnızca bilgi – sinyal yok.",
      },
    },
  },
  {
    src: path.join("kontakt", "index.html"),
    key: "kontakt",
    enPath: "/kontakt/",
    meta: {
      en: {
        title: "Lotwise – Contact",
        description: "Contact Lotwise via GitHub Issues or Fiverr. No phone number, no postal address.",
      },
      de: {
        title: "Lotwise – Kontakt",
        description: "Lotwise kontaktieren über GitHub Issues oder Fiverr. Keine Telefonnummer, keine Postadresse.",
      },
      tr: {
        title: "Lotwise – İletişim",
        description: "Lotwise'a GitHub Issues veya Fiverr üzerinden ulaşın. Telefon yok, posta adresi yok.",
      },
    },
  },
  {
    src: path.join("datenschutz", "index.html"),
    key: "datenschutz",
    enPath: "/datenschutz/",
    meta: {
      en: {
        title: "Lotwise – Privacy",
        description:
          "Lotwise privacy: GitHub Pages hosting, market data from Binance and OKX in your browser, journal and paper trading stay in localStorage. No cookies, no tracking, no login.",
      },
      de: {
        title: "Lotwise – Datenschutz",
        description:
          "Datenschutz bei Lotwise: Hosting über GitHub Pages, Marktdaten direkt im Browser bei Binance und OKX, Journal und Paper Trading nur in localStorage. Keine Cookies, kein Tracking, keine Anmeldung.",
      },
      tr: {
        title: "Lotwise – Gizlilik",
        description:
          "Lotwise gizlilik: GitHub Pages barındırma, Binance ve OKX piyasa verileri tarayıcıda, günlük ve kâğıt işlem yalnızca localStorage'da. Çerez yok, izleme yok, giriş yok.",
      },
    },
  },
];

function extractT(html) {
  const m = html.match(/const T = (\{[\s\S]*?\n\});/);
  if (!m) return null;
  try {
    return vm.runInNewContext("(" + m[1] + ")", Object.create(null), { timeout: 1000 });
  } catch (e) {
    throw new Error("Failed to parse T dictionary: " + e.message);
  }
}

function depthOf(rel) {
  return rel.split(/[/\\]/).length - 1;
}

function scriptPrefixFor(lang, srcRel) {
  const ups = depthOf(srcRel) + (lang === "en" ? 0 : 1);
  return ups === 0 ? "" : "../".repeat(ups);
}

function localePath(lang, enPath) {
  if (lang === "en") return enPath;
  if (enPath === "/") return `/${lang}/`;
  return `/${lang}${enPath}`;
}

function rewriteHreflang(html, enPath) {
  const block = ["en", "de", "tr", "x-default"]
    .map((h) => {
      const lang = h === "x-default" ? "en" : h;
      const href = SITE + localePath(lang === "en" && h === "x-default" ? "en" : lang, enPath);
      // x-default → English URL
      const url = h === "x-default" ? SITE + enPath : SITE + localePath(h, enPath);
      return `<link rel="alternate" hreflang="${h}" href="${url}">`;
    })
    .join("\n");
  if (/<link rel="alternate" hreflang=/.test(html)) {
    return html.replace(/(?:<link rel="alternate" hreflang="[^"]+" href="[^"]*">\s*)+/g, block + "\n");
  }
  return html.replace(/<link rel="canonical"[^>]*>/, (m) => m + "\n" + block);
}

function setCanonical(html, url) {
  if (/<link rel="canonical"/.test(html)) {
    return html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  }
  return html.replace(/<title>/, `<link rel="canonical" href="${url}">\n<title>`);
}

function setTitleDesc(html, title, description) {
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  out = out.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${description.replace(/"/g, "&quot;")}">`);
  out = out.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${title.replace(/"/g, "&quot;")}">`);
  out = out.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${description.replace(/"/g, "&quot;")}">`);
  out = out.replace(/<meta property="og:url" content="[^"]*">/, (m) => m); // leave; fixed via canonical mainly
  return out;
}

function applyDataI18n(html, dict) {
  return html.replace(/(\sdata-i18n="([^"]+)"[^>]*>)([^<]*)/g, (full, pre, key, _text) => {
    if (!(key in dict)) return full;
    const val = dict[key];
    if (typeof val !== "string") return full;
    return pre + val;
  });
}

function fixScriptSrc(html, lang, srcRel) {
  const prefix = scriptPrefixFor(lang, srcRel);
  if (!prefix) return html;
  return html.replace(/<script\b([^>]*)>/gi, (tag, attrs) => {
    if (!/\bsrc\s*=/i.test(attrs)) return tag;
    const next = attrs.replace(/\bsrc\s*=\s*(["'])([^"']+)\1/i, (m, q, src) => {
      if (/^(https?:)?\/\//i.test(src) || src.startsWith("data:") || src.startsWith("/")) return m;
      // strip existing relative ups then apply locale prefix + original basename path
      const clean = src.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "");
      return `src=${q}${prefix}${clean}${q}`;
    });
    return `<script${next}>`;
  });
}

function fixLangSwitcher(html, lang, enPath) {
  return html.replace(/<div class="lang"[^>]*>[\s\S]*?<\/div>/, (block) => {
    return block
      .replace(/\bhref="[^"]*"/g, (m) => m) // keep absolute hrefs
      .replace(/\baria-current="page"/g, "")
      .replace(new RegExp(`(data-lang="${lang}")([^>]*)>`, "g"), `$1$2 aria-current="page">`);
  });
}

function forceHtmlLang(html, lang) {
  return html.replace(/<html\s+lang="[^"]*"/, `<html lang="${lang}"`);
}

/** Build localized HTML string for one page + locale. */
export function localizeHtml(srcHtml, spec, lang) {
  const dictRoot = extractT(srcHtml);
  if (!dictRoot || !dictRoot[lang]) {
    throw new Error(`No T.${lang} in ${spec.src}`);
  }
  const dict = dictRoot[lang];
  const meta = spec.meta[lang];
  const url = SITE + localePath(lang, spec.enPath);

  let html = srcHtml;
  html = forceHtmlLang(html, lang);
  html = setTitleDesc(html, meta.title, meta.description);
  html = setCanonical(html, url);
  html = rewriteHreflang(html, spec.enPath);
  html = html.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  html = applyDataI18n(html, dict);
  html = fixLangSwitcher(html, lang, spec.enPath);
  html = fixScriptSrc(html, lang, spec.src);
  return html;
}

export function localeOutRel(lang, srcRel) {
  return path.join(lang, srcRel);
}
