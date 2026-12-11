# Lotwise data sources (v3.2.0)

Lotwise has no server and no API keys. Every price request goes straight from the visitor's browser to a
public, keyless endpoint that allows cross-origin (CORS) requests. Nothing is proxied, nothing is stored
outside the browser, and no order is ever sent anywhere.

Last live check: see `tests/_live/sources.json` (written by `python3 tests/live_sources_smoke.py`).

## CFD and forex: reference prices

CFD and forex brokers are **profiles plus neutral reference prices**. Lotwise never connects to a broker
and never claims to show a broker's feed. The UI says so everywhere a CFD price appears:

> Reference price (source X), not your broker's feed – spread/commission are simulated from the broker profile.

| Source | Used for | Endpoints | History depth | Live updates |
|---|---|---|---|---|
| [Kraken](https://docs.kraken.com/api/) spot | Forex: EURUSD, GBPUSD, USDJPY, USDCHF, USDCAD, AUDUSD, EURGBP, EURJPY, EURCHF, EURAUD, EURCAD, AUDJPY | `GET https://api.kraken.com/0/public/OHLC`, `GET /0/public/Ticker`, `GET /0/public/AssetPairs` | last 720 candles per timeframe (REST limit, no `since` paging for older data) | `wss://ws.kraken.com/v2` channel `ohlc` |
| [Hyperliquid](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api) HIP-3 market `xyz` | Metals, oil, indices, shares: XAUUSD (`xyz:GOLD`), XAGUSD (`xyz:SILVER`), USOIL (`xyz:CL`), UKOIL (`xyz:BRENTOIL`), US500 (`xyz:SP500`), NAS100 (`xyz:XYZ100`), JP225 (`xyz:JP225`), AAPL, TSLA, NVDA, MSFT, AMZN | `POST https://api.hyperliquid.xyz/info` with `candleSnapshot`, `allMids` (`dex: "xyz"`), `meta` | up to 5000 candles per request | `wss://api.hyperliquid.xyz/ws` channel `candle` |
| [Frankfurter](https://frankfurter.dev/) (ECB) | Currency conversion when no Kraken pair exists (daily rates) | `GET https://api.frankfurter.dev/v1/latest` | daily | – |

Notes:

- Both reference markets trade around the clock. Lotwise applies the **broker's published trading hours**
  on top: while the broker is closed, practice orders are refused even if the reference price moves.
  Public holidays are not modelled.
- Hyperliquid `xyz` prices are perpetual-contract prices on a crypto venue. They track the underlying
  closely but are not an official index or exchange quote.
- Not available from any keyless source we could verify: US30, GER40, UK100. They are listed on
  `/brokers/` as missing instead of being approximated.

### Sources evaluated and not used

| Source | Why not |
|---|---|
| Pyth Benchmarks / Hermes | Unreachable from the test environment during the live check; not used so the feature does not depend on it. |
| Pyth Pro | Needs an API key (hard rule: no API keys). |
| OKX `XAU-USDT-SWAP` | Works, but only covers gold; Hyperliquid `xyz` covers all non-FX symbols with one adapter. |
| Broker websites / APIs | No public keyless price API with CORS; broker data is only used for profile values (see below). |

## CFD broker profiles

`src/brokers-data.js` holds one profile per broker. **Every value has a source URL and a check date**
(`SOURCES` in the same file). Values we could not read on the broker's own pages are stored as `null`
with a note and shown as "not verified"; when a calculation needs such a value, Lotwise uses a clearly
labelled common default and says so next to the result. Users can enter their own spread per
broker/account/symbol on `/trade/`.

| Broker | Accounts modelled |
|---|---|
| IC Markets | Standard, Raw Spread |
| Pepperstone | Standard, Razor |
| VT Markets | STP, ECN |
| Exness | Standard, Raw Spread |
| FP Markets | Standard, Raw |
| XM | Ultra Low, Zero |

Not added, because their data is not publicly readable:

| Broker | Reason |
|---|---|
| Admirals | Spec pages refused the request (HTTP 403). |
| OANDA | Spread and margin tables are filled by script after loading; no values in the page. |
| IG | Contract details per market need a login or a region-specific page. |
| Plus500 | Instrument pages refused the request (HTTP 403). |

Swap (overnight financing) is **not modelled** for any broker.

## Crypto exchanges: real live integrations (unchanged)

| Exchange | REST | WebSocket |
|---|---|---|
| Binance USDT-M | `fapi.binance.com` | `fstream.binance.com` |
| OKX | `www.okx.com/api/v5` | `ws.okx.com:8443/ws/v5/business` |
| Bybit | `api.bybit.com/v5` | `stream.bybit.com/v5/public/linear` |
| Bitget | `api.bitget.com/api/v2/mix` | `ws.bitget.com/v2/ws/public` |
| Gate | `api.gateio.ws/api/v4/futures` | `fx-ws.gateio.ws/v4/ws/usdt` |
| MEXC | – (no CORS on REST; chart starts from live candles) | `contract.mexc.com/edge` |
| BingX | – (no CORS on REST; chart starts from live candles) | `open-api-swap.bingx.com/swap-market` (gzip) |
| Hyperliquid | `api.hyperliquid.xyz/info` | `api.hyperliquid.xyz/ws` |

## How the `/brokers/` compatibility table is produced

1. `tests/browser_v310.py` (part of `npm run test:browser`) runs every provider × feature against
   recorded/mocked prices and writes `tests/_results/providers.json`.
2. `tests/live_sources_smoke.py` makes one real request per data source and writes
   `tests/_live/sources.json`.
3. `node scripts/provider-status.mjs` turns both into `src/provider-status.js`. It refuses to write the
   file if any test failed or a result is missing. `npm test` fails if the committed file is out of date.

A ⚠️ always comes with the reason from the test (for example "spread published for only some symbols").
Nothing in the table is typed in by hand.
