# Lotwise exchange CORS status (browser)

Probed from Chromium via Playwright against public USDT-perpetual endpoints (no API keys).

| Exchange | REST (CORS) | WebSocket | Included as |
|---|---|---|---|
| Binance | yes (existing) | yes | Live + Replay |
| OKX | yes (existing) | yes | Live + Replay |
| Bybit | no (`Failed to fetch`) | yes (kline + tickers) | Live only (Replay hidden) |
| Bitget | yes | yes | Live + Replay |
| KuCoin Futures | no | no (bullet REST also blocked) | **Not included** |
| Gate | yes | yes | Live + Replay |
| MEXC | no | yes (kline push) | Live only (Replay hidden) |
| BingX | no | yes (gzip frames) | Live only (Replay hidden) |
| Hyperliquid | yes (POST `/info`) | yes | Live + Replay |

## Missing and why

- **KuCoin Futures** — Re-checked 2026-12-07: REST (`api-futures.kucoin.com`, `futures-api.kucoin.com`) and public bullet token still fail CORS in Chromium (`TypeError: Failed to fetch`). Without REST there is no WS URL/token either, so the exchange cannot be used from a static GitHub Pages app. See CHANGELOG.md v1.3.
