/**
 * Content-Security-Policy for GitHub Pages (no response headers) → <meta http-equiv>.
 * Inline <script> blocks are allowed by their sha256 hash, so injected markup
 * (onerror=…, <script> from data) cannot run. frame-ancestors / report-uri are
 * ignored in <meta> and need a proxy in front of the site.
 */
import crypto from "node:crypto";

export const CONNECT_HOSTS = [
  "https://fapi.binance.com", "wss://fstream.binance.com", "https://data-api.binance.vision",
  "https://www.okx.com", "wss://ws.okx.com:8443",
  "https://api.bybit.com", "wss://stream.bybit.com",
  "https://api.bitget.com", "wss://ws.bitget.com",
  "https://api.gateio.ws", "wss://fx-ws.gateio.ws",
  "wss://contract.mexc.com",
  "wss://open-api-swap.bingx.com",
  "https://api.hyperliquid.xyz", "wss://api.hyperliquid.xyz",
  "https://api.kraken.com", "wss://ws.kraken.com",
  "https://api.frankfurter.dev",
];

// Optional tawk.to live chat (loads only after consent, see lotwise-chat.js).
const TAWK = { script: ["https://embed.tawk.to", "https://cdn.jsdelivr.net"], other: ["https://*.tawk.to"], ws: ["wss://*.tawk.to"] };

export function inlineScriptHashes(html) {
  const out = [];
  html.replace(/<script>([\s\S]*?)<\/script>/g, (_m, code) => {
    out.push("'sha256-" + crypto.createHash("sha256").update(code, "utf8").digest("base64") + "'");
    return _m;
  });
  return [...new Set(out)];
}

export function cspFor(html) {
  return [
    "default-src 'self'",
    ["script-src 'self'", ...inlineScriptHashes(html), ...TAWK.script].join(" "),
    "style-src 'self' 'unsafe-inline'",
    ["img-src 'self' data: blob:", ...TAWK.other, "https://cdn.jsdelivr.net"].join(" "),
    ["font-src 'self'", ...TAWK.other].join(" "),
    ["connect-src 'self'", ...CONNECT_HOSTS, ...TAWK.other, ...TAWK.ws].join(" "),
    ["frame-src", ...TAWK.other].join(" "),
    ["media-src 'self'", ...TAWK.other].join(" "),
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}

/** Insert CSP + referrer meta right after <meta charset>, before any script. Idempotent. */
export function applyCsp(html) {
  if (/http-equiv=["']Content-Security-Policy["']/i.test(html)) return html;
  const tags = `<meta http-equiv="Content-Security-Policy" content="${cspFor(html)}">\n` +
    `<meta name="referrer" content="strict-origin-when-cross-origin">\n`;
  const m = /<meta\s+charset=["']?[\w-]+["']?\s*\/?>\s*/i.exec(html);
  if (m) return html.slice(0, m.index + m[0].length) + tags + html.slice(m.index + m[0].length);
  return html.replace(/<head([^>]*)>/i, (h) => h + "\n" + tags);
}
