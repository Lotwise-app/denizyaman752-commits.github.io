"""LIVE smoke test for every reference-price / exchange data source (v3.1.0).

Runs real network requests from a browser page on the live origin
(https://lotwise-app.github.io), so CORS and WebSocket behaviour is exactly
what a visitor gets. Not part of `npm run test:browser` (that one is fully
mocked); run it with `python3 tests/live_sources_smoke.py`.

Writes tests/_live/sources.json: one row per source with ok / status / detail.
A source that is geo-blocked from the test machine is reported as such, not
as a failure of the page.
"""
import json
import sys
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "tests" / "_live"
OUT.mkdir(parents=True, exist_ok=True)
ORIGIN = "https://lotwise-app.github.io/"

NOW_MS = int(time.time() * 1000)

REST = [
    ("kraken_rest", "Kraken spot REST (FX OHLC)", "GET",
     "https://api.kraken.com/0/public/OHLC?pair=EURUSD&interval=60", None,
     "j => { const r = j && j.result; const k = r && Object.keys(r).filter(x => x !== 'last')[0]; return k ? r[k].length + ' candles, last close ' + r[k][r[k].length-1][4] : null; }"),
    ("kraken_pairs", "Kraken spot REST (symbol list)", "GET",
     "https://api.kraken.com/0/public/AssetPairs?pair=EURUSD,GBPUSD,USDJPY", None,
     "j => j && j.result ? Object.keys(j.result).length + ' pairs' : null"),
    ("hl_xyz_rest", "Hyperliquid xyz REST (TradFi candles)", "POST",
     "https://api.hyperliquid.xyz/info",
     json.dumps({"type": "candleSnapshot", "req": {"coin": "xyz:GOLD", "interval": "1h", "startTime": NOW_MS - 86400000 * 3, "endTime": NOW_MS}}),
     "j => Array.isArray(j) && j.length ? j.length + ' candles, last close ' + j[j.length-1].c : null"),
    ("hl_xyz_meta", "Hyperliquid xyz REST (symbol list)", "POST",
     "https://api.hyperliquid.xyz/info", json.dumps({"type": "meta", "dex": "xyz"}),
     "j => j && j.universe ? j.universe.length + ' markets' : null"),
    ("hl_xyz_mids", "Hyperliquid xyz REST (latest prices)", "POST",
     "https://api.hyperliquid.xyz/info", json.dumps({"type": "allMids", "dex": "xyz"}),
     "j => j && j['xyz:SP500'] ? 'SP500 ' + j['xyz:SP500'] : null"),
    ("frankfurter", "Frankfurter / ECB (daily FX)", "GET",
     "https://api.frankfurter.dev/v1/latest?from=USD&to=EUR,JPY,GBP,CHF,CAD,AUD", None,
     "j => j && j.rates ? 'USDJPY ' + j.rates.JPY + ' (' + j.date + ')' : null"),
    ("pyth_benchmarks", "Pyth Benchmarks TradingView history", "GET",
     "https://benchmarks.pyth.network/v1/shims/tradingview/history?symbol=FX.EUR/USD&resolution=60&from=" + str(NOW_MS // 1000 - 86400) + "&to=" + str(NOW_MS // 1000), None,
     "j => j && j.s === 'ok' ? j.t.length + ' candles' : null"),
    ("pyth_hermes", "Pyth Hermes latest price", "GET",
     "https://hermes.pyth.network/v2/updates/price/latest?ids[]=a995d00bb36a63cef7fd2c287dc105fc8f3d93779f062f09551b0af3e81ec30b&parsed=true", None,
     "j => j && j.parsed ? 'ok' : null"),
    ("pyth_pro_history", "Pyth Pro history (needs API key)", "GET",
     "https://pyth.dourolabs.app/v1/fixed_rate@200ms/history?symbol=FX.EUR/USD&resolution=60&from=" + str(NOW_MS // 1000 - 7200) + "&to=" + str(NOW_MS // 1000), None,
     "j => j && j.s === 'ok' ? j.t.length + ' candles' : null"),
    ("pyth_pro_search", "Pyth Pro symbol search (keyless)", "GET",
     "https://pyth.dourolabs.app/v1/fixed_rate@200ms/search?query=EUR&limit=3", None,
     "j => Array.isArray(j) ? j.length + ' results' : null"),
    ("okx_rest", "OKX REST (XAU perp)", "GET",
     "https://www.okx.com/api/v5/market/candles?instId=XAU-USDT-SWAP&bar=1H&limit=5", None,
     "j => j && j.code === '0' ? j.data.length + ' candles' : null"),
    ("bitget_rest", "Bitget REST", "GET",
     "https://api.bitget.com/api/v2/mix/market/candles?productType=USDT-FUTURES&symbol=BTCUSDT&granularity=1H&limit=5", None,
     "j => j && j.code === '00000' ? j.data.length + ' candles' : null"),
    ("gate_rest", "Gate REST", "GET",
     "https://api.gateio.ws/api/v4/futures/usdt/candlesticks?contract=BTC_USDT&interval=1h&limit=5", None,
     "j => Array.isArray(j) ? j.length + ' candles' : null"),
    ("hl_rest", "Hyperliquid REST (crypto)", "POST",
     "https://api.hyperliquid.xyz/info", json.dumps({"type": "allMids"}),
     "j => j && j.BTC ? 'BTC ' + j.BTC : null"),
    ("binance_rest", "Binance USDT-M REST", "GET",
     "https://fapi.binance.com/fapi/v1/klines?symbol=BTCUSDT&interval=1h&limit=5", None,
     "j => Array.isArray(j) ? j.length + ' candles' : null"),
    ("bybit_rest", "Bybit REST", "GET",
     "https://api.bybit.com/v5/market/kline?category=linear&symbol=BTCUSDT&interval=60&limit=5", None,
     "j => j && j.result && j.result.list ? j.result.list.length + ' candles' : null"),
]

WS = [
    ("kraken_ws", "Kraken WebSocket v2 (FX OHLC)", "wss://ws.kraken.com/v2",
     json.dumps({"method": "subscribe", "params": {"channel": "ohlc", "symbol": ["EUR/USD"], "interval": 1}}),
     "m => m && m.channel === 'ohlc' && m.data && m.data[0] ? 'close ' + m.data[0].close : null"),
    ("hl_xyz_ws", "Hyperliquid WebSocket (xyz candles)", "wss://api.hyperliquid.xyz/ws",
     json.dumps({"method": "subscribe", "subscription": {"type": "candle", "coin": "xyz:GOLD", "interval": "1m"}}),
     "m => m && m.channel === 'candle' && m.data ? 'close ' + m.data.c : null"),
    ("okx_ws", "OKX WebSocket", "wss://ws.okx.com:8443/ws/v5/business",
     json.dumps({"op": "subscribe", "args": [{"channel": "candle1m", "instId": "XAU-USDT-SWAP"}]}),
     "m => m && m.data && m.data[0] ? 'close ' + m.data[0][4] : null"),
    ("binance_ws", "Binance WebSocket", "wss://fstream.binance.com/ws/btcusdt@kline_1m", None,
     "m => m && m.e === 'kline' ? 'close ' + m.k.c : null"),
    ("bybit_ws", "Bybit WebSocket", "wss://stream.bybit.com/v5/public/linear",
     json.dumps({"op": "subscribe", "args": ["kline.1.BTCUSDT"]}),
     "m => m && m.topic && m.data && m.data[0] ? 'close ' + m.data[0].close : null"),
    ("gate_ws", "Gate WebSocket", "wss://fx-ws.gateio.ws/v4/ws/usdt",
     json.dumps({"time": NOW_MS // 1000, "channel": "futures.candlesticks", "event": "subscribe", "payload": ["1m", "BTC_USDT"]}),
     "m => m && m.event === 'update' && m.result && m.result[0] ? 'close ' + m.result[0].c : null"),
    ("bitget_ws", "Bitget WebSocket", "wss://ws.bitget.com/v2/ws/public",
     json.dumps({"op": "subscribe", "args": [{"instType": "USDT-FUTURES", "channel": "candle1m", "instId": "BTCUSDT"}]}),
     "m => m && m.data && m.data[0] && m.arg ? 'close ' + m.data[0][4] : null"),
    ("mexc_ws", "MEXC WebSocket", "wss://contract.mexc.com/edge",
     json.dumps({"method": "sub.kline", "param": {"symbol": "BTC_USDT", "interval": "Min1"}}),
     "m => m && m.channel === 'push.kline' && m.data ? 'close ' + m.data.c : null"),
    ("bingx_ws", "BingX WebSocket (gzip)", "wss://open-api-swap.bingx.com/swap-market",
     json.dumps({"id": "1", "reqType": "sub", "dataType": "BTC-USDT@kline_1m"}),
     "m => m && m.dataType && m.data && m.data[0] ? 'close ' + m.data[0].c : null"),
    ("hl_ws", "Hyperliquid WebSocket (crypto)", "wss://api.hyperliquid.xyz/ws",
     json.dumps({"method": "subscribe", "subscription": {"type": "candle", "coin": "BTC", "interval": "1m"}}),
     "m => m && m.channel === 'candle' && m.data ? 'close ' + m.data.c : null"),
]

REST_JS = """async ([method, url, body, pick]) => {
  const t0 = performance.now();
  try {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 12000);
    const r = await fetch(url, { method, body: body || undefined, headers: body ? { 'Content-Type': 'application/json' } : undefined, signal: ctl.signal });
    clearTimeout(tm);
    const text = await r.text(); let j = null; try { j = JSON.parse(text); } catch (e) {}
    const detail = j ? (new Function('return ' + pick))()(j) : null;
    return { ok: r.ok && !!detail, status: r.status, detail: detail || text.slice(0, 120), ms: Math.round(performance.now() - t0) };
  } catch (e) { return { ok: false, status: 0, detail: 'browser blocked: ' + String(e && e.message || e), ms: Math.round(performance.now() - t0) }; }
}"""

WS_JS = """([url, sub, pick]) => new Promise(res => {
  const t0 = performance.now(); let done = false;
  const fin = (o) => { if (done) return; done = true; o.ms = Math.round(performance.now() - t0); try { ws.close(); } catch (e) {} res(o); };
  let ws; try { ws = new WebSocket(url); } catch (e) { return fin({ ok: false, status: 0, detail: String(e) }); }
  const f = (new Function('return ' + pick))();
  ws.onopen = () => { if (sub) ws.send(sub); };
  ws.onmessage = async (ev) => {
    let txt = ev.data;
    if (typeof txt !== 'string') {
      try { txt = await new Response(txt.stream().pipeThrough(new DecompressionStream('gzip'))).text(); } catch (e) { return; }
    }
    if (txt === 'Ping' || txt === 'ping') { try { ws.send('Pong'); } catch (e) {} return; }
    let m = null; try { m = JSON.parse(txt); } catch (e) { return; }
    const d = f(m); if (d) fin({ ok: true, status: 101, detail: d });
  };
  ws.onerror = () => fin({ ok: false, status: 0, detail: 'websocket error' });
  ws.onclose = (e) => fin({ ok: false, status: e.code, detail: 'closed ' + e.code });
  setTimeout(() => fin({ ok: false, status: 0, detail: 'no message within 15 s' }), 15000);
})"""


def main():
    rows = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(ORIGIN, wait_until="domcontentloaded")
        for sid, name, method, url, body, pick in REST:
            r = page.evaluate(REST_JS, [method, url, body, pick])
            r.update(id=sid, name=name, kind="rest", url=url)
            rows.append(r)
        for sid, name, url, sub, pick in WS:
            r = page.evaluate(WS_JS, [url, sub, pick])
            if not r["ok"]:
                r = page.evaluate(WS_JS, [url, sub, pick])
                r["retried"] = True
            r.update(id=sid, name=name, kind="ws", url=url)
            rows.append(r)
        b.close()
    stamp = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    (OUT / "sources.json").write_text(json.dumps({"checked": stamp, "origin": ORIGIN, "rows": rows}, indent=1))
    for r in rows:
        print(("OK  " if r["ok"] else "--  ") + f"{r['name']:<44} {r['status']:>4} {r['ms']:>5} ms  {str(r['detail'])[:90]}")
    need = {"kraken_rest", "kraken_ws", "hl_xyz_rest", "hl_xyz_ws", "frankfurter"}
    bad = [r["id"] for r in rows if r["id"] in need and not r["ok"]]
    print(f"{sum(1 for r in rows if r['ok'])}/{len(rows)} sources reachable from this machine")
    if bad:
        print("FAIL: required reference sources unreachable: " + ", ".join(bad))
        sys.exit(1)


if __name__ == "__main__":
    main()
