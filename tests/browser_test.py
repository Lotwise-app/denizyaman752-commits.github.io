import json, math, re, sys, time, urllib.parse as up
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

# Repo root = parent of tests/; serve built trade/index.html via a tiny local server
ROOT = Path(__file__).resolve().parents[1]
SHOT_DIR = ROOT / "tests" / "_shots"
SHOT_DIR.mkdir(parents=True, exist_ok=True)

class _RootHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def log_message(self, *args):  # quiet
        pass

def _start_server():
    httpd = ThreadingHTTPServer(("127.0.0.1", 0), _RootHandler)
    Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd

_httpd = _start_server()
SITE = f"http://127.0.0.1:{_httpd.server_address[1]}/trade/index.html"
TF = {"1m":60000,"5m":300000,"15m":900000,"1h":3600000,"4h":14400000,"1d":86400000,
      "1H":3600000,"4H":14400000,"1Dutc":86400000}
def price(t):  # deterministic synthetic market
    x = t / 3.6e6
    return 100 + 8*math.sin(x/5) + 3*math.sin(x*1.7) + 1.5*math.sin(x*7.3)
def candle(t, ms):
    o, c = price(t), price(t+ms)
    mid = [price(t + ms*k/4) for k in range(5)]
    h, l = max(mid)+0.15, min(mid)-0.15
    return t, o, h, l, c
NOW = int(time.time()*1000)
def binance(route, req):
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query))
    if u.path.endswith("/klines"):
        ms = TF[q["interval"]]; lim = int(q.get("limit", 500))
        if "startTime" in q:
            s = int(q["startTime"]); s = s - s % ms + (ms if s % ms else 0)
            end = int(q.get("endTime", NOW)); ts = [s + i*ms for i in range(lim) if s + i*ms <= min(end, NOW)]
        else:
            last = NOW - NOW % ms; ts = [last - (lim-1-i)*ms for i in range(lim)]
        out = [[t, f"{o:.2f}", f"{h:.2f}", f"{l:.2f}", f"{c:.2f}", "12.5", t+ms-1, "0", 1, "0", "0", "0"] for t,o,h,l,c in (candle(t, ms) for t in ts)]
        return route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin":"*"}, body=json.dumps(out))
    if u.path.endswith("/exchangeInfo"):
        syms = [{"symbol": b+"USDT", "filters":[{"filterType":"PRICE_FILTER","tickSize":"0.01"},{"filterType":"LOT_SIZE","stepSize":"0.001","minQty":"0.001"},
                {"filterType":"MARKET_LOT_SIZE","stepSize":"0.001","minQty":"0.001"},{"filterType":"MIN_NOTIONAL","notional":"5"}]} for b in ["BTC","ETH","SOL","XRP","BNB","DOGE","ADA","LINK"]]
        return route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin":"*"}, body=json.dumps({"symbols":syms}))
    if u.path.endswith("/premiumIndex"):
        nxt = NOW - NOW % 28800000 + 28800000
        return route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin":"*"}, body=json.dumps({"lastFundingRate":"0.0001","nextFundingTime":nxt,"markPrice":"100"}))
    if u.path.endswith("/fundingRate"):
        s, e = int(q["startTime"]), int(q["endTime"]); f0 = s - s % 28800000 + 28800000
        out = [{"fundingTime": t, "fundingRate": "0.0001"} for t in range(f0, e, 28800000)]
        return route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin":"*"}, body=json.dumps(out))
    route.fulfill(status=404, body="")
def okx(route, req):
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query))
    hdr = {"Access-Control-Allow-Origin":"*"}
    if "/market/" in u.path:
        ms = TF[q["bar"]]; lim = int(q.get("limit", 100))
        last = (int(q["after"]) - 1) if "after" in q else NOW
        last = last - last % ms
        ts = [last - i*ms for i in range(lim)]
        data = [[str(t), f"{o:.2f}", f"{h:.2f}", f"{l:.2f}", f"{c:.2f}", "100", "1", "100", "1"] for t,o,h,l,c in (candle(t, ms) for t in ts)]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"0","data":data}))
    if u.path.endswith("/instruments"):
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"0","data":[{"ctVal":"0.01","lotSz":"0.1","minSz":"0.1","tickSz":"0.1"}]}))
    if u.path.endswith("/funding-rate"):
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"0","data":[{"fundingRate":"0.0002","fundingTime":str(NOW+3600000)}]}))
    if u.path.endswith("/funding-rate-history"):
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"0","data":[]}))
    route.fulfill(status=404, body="")
FAKE_WS = """
window.__ws = [];
window.WebSocket = function (url) { this.url = url; this.sent = []; window.__ws.push(this); var s = this; setTimeout(function(){ s.onopen && s.onopen(); }, 10); };
window.WebSocket.prototype.send = function (m) { this.sent.push(m); };
window.WebSocket.prototype.close = function () {};
window.__push = function (msg) { var w = window.__ws[window.__ws.length - 1]; w.onmessage && w.onmessage({ data: JSON.stringify(msg) }); };
"""
def check(cond, msg):
    print(("OK   " if cond else "FAIL ") + msg)
    if not cond: check.failed += 1
check.failed = 0
def run(old=False, shots=False):
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 1366, "height": 900})
        ctx.route("https://fapi.binance.com/**", binance); ctx.route("https://www.okx.com/**", okx)
        ctx.add_init_script(FAKE_WS + ("delete window.BigInt;" if old else ""))
        pg = ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE); pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=10000)
        check(pg.evaluate("chart.data.length") == 500, "live: 500 candles in chart")
        check(pg.evaluate("window.__ws[0].url").endswith("btcusdt@kline_5m"), "live: binance websocket url")
        last = pg.evaluate("chart.data[chart.data.length-1].c")
        # order: long with stop 3% below, sized by risk
        sl = f"{last*0.97:.2f}"; tp = f"{last*1.06:.2f}"
        pg.fill("#osl", sl); pg.fill("#otp", tp); pg.click("#osize")
        qty = pg.input_value("#oqty"); check(float(qty) > 0, f"size by risk gave {qty}")
        check("R:R" in pg.inner_text("#osum") or "CRV" in pg.inner_text("#osum"), "summary shows R:R")
        pg.click("#oplace")
        check("LONG" in pg.inner_text("#posCard"), "long position opened")
        # live tick inside the range: still open; then a tick below the stop
        t0 = pg.evaluate("chart.data[chart.data.length-1].t")
        pg.evaluate(f"window.__push({{e:'kline',k:{{t:{t0},o:'{last}',h:'{last}',l:'{last}',c:'{last*1.001:.2f}',v:'1',x:false}}}})")
        check("LONG" in pg.inner_text("#posCard"), "still open after normal tick")
        pg.evaluate(f"window.__push({{e:'kline',k:{{t:{t0},o:'{last}',h:'{last}',l:'{float(sl)-0.01:.2f}',c:'{float(sl)-0.01:.2f}',v:'1',x:false}}}})")
        txt = pg.inner_text("#jt"); check("Stop-loss" in txt, "stop-loss hit on live tick → journal")
        loss = pg.evaluate("Number(acc.live.trades[0].net)")
        check(-101 < loss < -99, f"loss {loss:.2f} ≈ 1 % of 10,000 (tick 0.01 below the stop)")
        check(acc_ok := pg.evaluate("Paper.validAccount(JSON.parse(localStorage.getItem('lw_acc_live')))"), "account saved in browser")
        # OKX live
        pg.select_option("#ex", "okx"); pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live · OKX') === 0", timeout=10000)
        check(pg.evaluate("chart.data.length") == 300, "okx: 300 candles")
        check("candle5m" in pg.evaluate("window.__ws[window.__ws.length-1].sent[0]"), "okx: subscribe message sent")
        pg.select_option("#ex", "binance"); pg.wait_for_timeout(300)
        # replay
        pg.click("#mode_replay")
        start = NOW - 3*86400000; start_local = time.strftime("%Y-%m-%dT%H:%M", time.localtime(start/1000))
        pg.fill("#rstart", start_local); pg.click("#rload")
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Replay') === 0", timeout=10000)
        vis_max = pg.evaluate("Math.max.apply(null, chart.data.map(c => c.t))")
        check(vis_max <= start, "replay: no candle after the start time is visible")
        check(pg.evaluate("replay.remaining()") > 100, "replay: future candles loaded but hidden")
        n0 = pg.evaluate("chart.data.length")
        for _ in range(5): pg.click("#rstep")
        check(pg.evaluate("chart.data.length") == n0 + 5, "replay: 5 steps → 5 more candles")
        cur = pg.evaluate("Number(replay.current().c)")
        pg.click("[data-side=SHORT]"); pg.fill("#osl", f"{cur*1.02:.2f}"); pg.fill("#otp", f"{cur*0.97:.2f}"); pg.click("#osize"); pg.click("#oplace")
        check("SHORT" in pg.inner_text("#posCard"), "replay: short opened")
        snap = pg.evaluate("JSON.stringify(acc.replay)")
        pg.click("#rstep"); pg.click("#rback")
        check(pg.evaluate("JSON.stringify(acc.replay)") == snap, "replay: back restores the account exactly")
        steps = 0
        while pg.evaluate("!!acc.replay.position") and steps < 400:
            pg.evaluate("replayStep()"); steps += 1
        check(pg.evaluate("acc.replay.trades.length") == 1, f"replay: trade closed after {steps} candles")
        tr = pg.evaluate("acc.replay.trades[0]"); print("     replay trade:", tr["reason"], tr["net"], "R", tr["r"], "uncertain", tr["uncertain"])
        check(pg.evaluate("Math.max.apply(null, chart.data.map(c => c.t))") == pg.evaluate("replay.current().t"), "replay: chart ends at the current candle")
        pg.fill("#jt input", "test note"); pg.press("#jt input", "Tab")
        check(pg.evaluate("acc.replay.trades[0].note") == "test note", "journal note saved")
        pg.click("[data-lang=de]"); check("Zurück" in pg.inner_text("#rback"), "German texts")
        pg.click("[data-lang=tr]"); check("Geri" in pg.inner_text("#rback"), "Turkish texts")
        pg.click("[data-lang=en]")
        if shots:
            pg.evaluate("window.scrollTo(0,0)"); pg.screenshot(path=str(SHOT_DIR / "trade_desk.png"), full_page=True)
            m = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
            m.route("https://fapi.binance.com/**", binance); m.route("https://www.okx.com/**", okx); m.add_init_script(FAKE_WS)
            mp = m.new_page(); mp.goto(SITE); mp.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=10000)
            mp.wait_for_timeout(300); mp.screenshot(path=str(SHOT_DIR / "trade_mob.png"), full_page=True)
        check(not errs, "no page errors " + str(errs[:3]))
        b.close()
print("=== normal browser"); run(shots=True)
print("=== old browser (no BigInt)"); run(old=True)
print("FAILED:", check.failed); sys.exit(1 if check.failed else 0)
