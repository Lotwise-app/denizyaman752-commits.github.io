/**
 * Keyword → topic assignment for news headlines.
 * Topics: btc, eth, altcoins, memecoins, gold, silver, macro, regulation, exchanges
 *
 * Topics come ONLY from title (+ optional description). Source topicsHint is ignored.
 */
export const TOPICS = [
  "btc",
  "eth",
  "altcoins",
  "memecoins",
  "gold",
  "silver",
  "macro",
  "regulation",
  "exchanges",
];

/** Letter/digit class for Unicode-safe Turkish word boundaries (no ASCII-only \\b). */
const WORD = "A-Za-z0-9_À-ÖØ-öø-ÿĂăÂâÇçĞğİıÖöŞşÜüА-яЁё\\u0600-\\u06FF";

/** Turkish forms of “altın” that mean “under / to under”, not gold metal. */
const GOLD_DENY_RE = new RegExp(
  `(?<![${WORD}])(altına|altında|altını|altından|fiyatın\\s+altında|under\\s+the\\s+price)(?![${WORD}])`,
  "i"
);

const GOLD_CLEAR_RE = new RegExp(
  `(?<![${WORD}])(gold|xau(?:\\/usd)?|bullion|goldpreis|ذهب|золото|(?:ons|gram)\\s+altın|\\boro\\b|\\bouro\\b)(?![${WORD}])`,
  "i"
);

const GOLD_ALTIN_RE = new RegExp(`(?<![${WORD}])altın(?![${WORD}])`, "i");

const RULES = [
  {
    id: "btc",
    re: /\b(bitcoin|btc|سبيتكوين|битcoin|биткоин)\b/i,
  },
  {
    id: "eth",
    re: /\b(ethereum|eth\b|ether\b|إيثريوم|эфир)/i,
  },
  {
    id: "memecoins",
    re: /\b(meme\s*coin|memecoin|dogecoin|doge\b|shiba|shib\b|pepe\b|bonk\b|wif\b|floki)\b/i,
  },
  {
    id: "altcoins",
    re: /\b(altcoin|solana|sol\b|xrp\b|ripple|bnb\b|cardano|ada\b|chainlink|link\b|avalanche|avax|toncoin|polkadot|dot\b|polygon|matic)\b/i,
  },
  {
    id: "silver",
    re: new RegExp(
      `(?<![${WORD}])(silver|xag(?:\\/usd)?|silber|plata|prata|серебро|فضة|gümüş)(?![${WORD}])`,
      "i"
    ),
  },
  {
    id: "gold",
    // Unambiguous metal terms only; Turkish altın handled separately with deny list.
    re: GOLD_CLEAR_RE,
  },
  {
    id: "macro",
    re: /\b(fed\b|fomc|federal reserve|interest rate|rate decision|cpi\b|inflation|pce\b|nfp\b|ecb|powell|treasury|yield|us\s*dollar|\bdxy\b|\bdollar\b|макро|фаед|faiz|enflasyon|inflaci[oó]n|tipos de inter[eé]s|dólar|доллар)\b/i,
  },
  {
    id: "regulation",
    re: /\b(regulat|sec\b|cftc|esma|mica\b|ban\b|lawsuit|court|compliance|license|licence|قانون|регул|regula[cs]|aufsicht|baffin?)\b/i,
  },
  {
    id: "exchanges",
    re: /\b(binance|coinbase|okx|bybit|kraken|bitget|hack|exploit|breach|outage|withdrawal|börse|exchange|хак|منصة)\b/i,
  },
];

function titleHitsGold(text) {
  if (GOLD_DENY_RE.test(text)) {
    // Deny ambiguous Turkish “under” forms even if “altın” stem appears nearby.
    // Still allow clear metal phrases like “ons altın”.
    if (!/(?:ons|gram)\s+altın/i.test(text) && !GOLD_CLEAR_RE.test(text)) {
      return false;
    }
  }
  if (GOLD_CLEAR_RE.test(text)) return true;
  return GOLD_ALTIN_RE.test(text);
}

/**
 * Return ordered unique topic ids matched in title (+ optional description).
 * Second argument may be a description string, or a legacy hints array (ignored).
 */
export function assignTopics(title, descriptionOrHints) {
  const description = Array.isArray(descriptionOrHints)
    ? ""
    : String(descriptionOrHints || "");
  const text = [String(title || ""), description].filter(Boolean).join(" ");
  const out = [];
  const seen = new Set();
  for (const rule of RULES) {
    let hit = false;
    if (rule.id === "gold") hit = titleHitsGold(text);
    else hit = rule.re.test(text);
    if (hit && !seen.has(rule.id)) {
      seen.add(rule.id);
      out.push(rule.id);
    }
  }
  return out;
}

/** Map market card id → preferred topic filters */
export function topicsForMarket(marketId) {
  const id = String(marketId || "").toUpperCase();
  if (id === "BTC") return ["btc"];
  if (id === "ETH") return ["eth"];
  if (id === "XAU") return ["gold"];
  if (id === "XAG") return ["silver"];
  return [];
}

/**
 * Whether a headline belongs on a markets card.
 * XAU = gold topic only; XAG = silver topic only (no macro-only).
 * BTC/ETH: matching crypto topic only.
 */
export function itemMatchesMarket(item, marketId) {
  const topics = (item && item.topics) || [];
  const id = String(marketId || "").toUpperCase();
  if (id === "XAU") return topics.indexOf("gold") >= 0;
  if (id === "XAG") return topics.indexOf("silver") >= 0;
  const want = topicsForMarket(id);
  for (let i = 0; i < want.length; i++) {
    if (topics.indexOf(want[i]) >= 0) return true;
  }
  return false;
}
