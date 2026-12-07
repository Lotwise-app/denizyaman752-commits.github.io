/**
 * Keyword → topic assignment for news headlines.
 * Topics: btc, eth, altcoins, memecoins, gold, macro, regulation, exchanges
 */
export const TOPICS = [
  "btc",
  "eth",
  "altcoins",
  "memecoins",
  "gold",
  "macro",
  "regulation",
  "exchanges",
];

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
    id: "gold",
    re: /\b(gold|xau\b|bullion|silve?r|xag\b|ذهب|золото|altın|oro\b|ouro)\b/i,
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

/** Return ordered unique topic ids matched in title (and optional source hints). */
export function assignTopics(title, hints = []) {
  const text = String(title || "");
  const out = [];
  const seen = new Set();
  for (const rule of RULES) {
    if (rule.re.test(text) && !seen.has(rule.id)) {
      seen.add(rule.id);
      out.push(rule.id);
    }
  }
  // Source hints fill only when the title matched nothing (avoids tagging every CoinDesk item as btc).
  if (out.length === 0) {
    for (const h of hints || []) {
      if (TOPICS.includes(h) && !seen.has(h)) {
        seen.add(h);
        out.push(h);
        if (out.length >= 2) break;
      }
    }
  }
  return out;
}

const CRYPTO_TOPICS = ["btc", "eth", "altcoins", "memecoins"];

/** Map market card id → preferred topic filters */
export function topicsForMarket(marketId) {
  const id = String(marketId || "").toUpperCase();
  if (id === "BTC") return ["btc"];
  if (id === "ETH") return ["eth"];
  if (id === "XAU") return ["gold", "macro"];
  if (id === "XAG") return ["gold", "macro"];
  return [];
}

/**
 * Whether a headline belongs on a markets card.
 * Gold/silver: gold topic, or macro without crypto topics (no BTC dump headlines).
 * BTC/ETH: matching crypto topic only.
 */
export function itemMatchesMarket(item, marketId) {
  const topics = (item && item.topics) || [];
  const id = String(marketId || "").toUpperCase();
  if (id === "XAU" || id === "XAG") {
    if (topics.indexOf("gold") >= 0) return true;
    if (topics.indexOf("macro") >= 0) {
      for (let i = 0; i < CRYPTO_TOPICS.length; i++) {
        if (topics.indexOf(CRYPTO_TOPICS[i]) >= 0) return false;
      }
      return true;
    }
    return false;
  }
  const want = topicsForMarket(id);
  for (let i = 0; i < want.length; i++) {
    if (topics.indexOf(want[i]) >= 0) return true;
  }
  return false;
}
