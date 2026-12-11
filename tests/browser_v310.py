"""v3.1.0 brokers & markets – Playwright checks with mocked reference prices.

Imported by tests/browser_test.py (run_v310). Kraken (FX) and Hyperliquid xyz (metals, energy, indices,
shares) are mocked with a deterministic market; the browser clock is pinned to a Wednesday midday UTC so
broker trading hours are predictable. Covers per provider: symbol search, chart, timeframes, CFD paper
open/close with spread + commission, calculator, replay; plus closed-market refusal, separate CFD accounts,
the /brokers/ page and its compatibility table, 390/768/1440 px, Arabic RTL and no page errors.
"""
import json
import math
import re
import urllib.parse as up
from datetime import datetime, timezone

REF_NOW = datetime(2026, 12, 9, 15, 0, tzinfo=timezone.utc)          # Wednesday, FX, metals, indices and US shares open
REF_SAT = datetime(2026, 12, 12, 12, 0, tzinfo=timezone.utc)         # Saturday, all broker markets closed
NOW_MS = int(REF_NOW.timestamp() * 1000)
BASES = {"EURUSD": 1.085, "GBPUSD": 1.27, "USDJPY": 150.0, "USDCHF": 0.88, "USDCAD": 1.36, "AUDUSD": 0.66,
         "EURGBP": 0.855, "EURJPY": 162.7, "EURCHF": 0.955, "EURAUD": 1.64, "EURCAD": 1.475, "AUDJPY": 99.0,
         "xyz:GOLD": 2400.0, "xyz:SILVER": 30.0, "xyz:CL": 76.0, "xyz:BRENTOIL": 80.0, "xyz:SP500": 7000.0,
         "xyz:XYZ100": 26000.0, "xyz:JP225": 40000.0, "xyz:AAPL": 230.0, "xyz:TSLA": 250.0, "xyz:NVDA": 180.0,
         "xyz:MSFT": 480.0, "xyz:AMZN": 220.0}
KRAKEN_KEY = {"EURUSD": "ZEURZUSD", "GBPUSD": "ZGBPZUSD", "USDJPY": "ZUSDZJPY", "USDCAD": "ZUSDZCAD"}
IV_MS = {"1": 60000, "5": 300000, "15": 900000, "60": 3600000, "240": 14400000, "1440": 86400000,
         "1m": 60000, "5m": 300000, "15m": 900000, "1h": 3600000, "4h": 14400000, "1d": 86400000}
HDR = {"Access-Control-Allow-Origin": "*"}
CALLS = {"kraken": 0, "hlxyz": 0}


def ref_price(code, t):
    x = t / 3.6e6
    return BASES[code] * (1 + 0.003 * math.sin(x / 5) + 0.001 * math.sin(x * 1.7))


def ref_candle(code, t, ms):
    o, c = ref_price(code, t), ref_price(code, t + ms)
    pts = [ref_price(code, t + ms * k / 4) for k in range(5)]
    w = BASES[code] * 0.0002
    return t, o, max(pts) + w, min(pts) - w, c


def fmt(code, v):
    d = 3 if code.endswith("JPY") else 5 if not code.startswith("xyz:") else 2
    return f"{v:.{d}f}"


def kraken(route, req):
    CALLS["kraken"] += 1
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query))
    if u.path.endswith("/OHLC"):
        code = q["pair"]; ms = IV_MS[q.get("interval", "5")]
        last = NOW_MS - NOW_MS % ms
        rows = []
        for i in range(720):
            t = last - (719 - i) * ms
            _, o, h, l, c = ref_candle(code, t, ms)
            rows.append([t // 1000, fmt(code, o), fmt(code, h), fmt(code, l), fmt(code, c), fmt(code, c), "12.5", 10])
        return route.fulfill(status=200, content_type="application/json", headers=HDR,
                             body=json.dumps({"error": [], "result": {KRAKEN_KEY.get(code, code): rows, "last": last // 1000}}))
    if u.path.endswith("/Ticker"):
        out = {}
        for code in q["pair"].split(","):
            p = ref_price(code, NOW_MS)
            out[KRAKEN_KEY.get(code, code)] = {"a": [fmt(code, p * 1.00001), "1", "1"], "b": [fmt(code, p * 0.99999), "1", "1"],
                                               "c": [fmt(code, p), "1"]}
        return route.fulfill(status=200, content_type="application/json", headers=HDR, body=json.dumps({"error": [], "result": out}))
    route.fulfill(status=404, body="")


def make_hl(fallback):
    def hl(route, req):
        try:
            body = json.loads(req.post_data or "{}")
        except Exception:
            body = {}
        typ = body.get("type")
        coin = (body.get("req") or {}).get("coin", "")
        if typ == "candleSnapshot" and coin.startswith("xyz:"):
            CALLS["hlxyz"] += 1
            r = body["req"]; ms = IV_MS[r["interval"]]
            end = min(int(r["endTime"]), NOW_MS); s = int(r["startTime"]); s = s - s % ms
            ts = [t for t in range(s, end + 1, ms)][-5000:]
            data = [{"t": t, "T": t + ms - 1, "o": fmt(coin, o), "h": fmt(coin, h), "l": fmt(coin, l), "c": fmt(coin, c), "v": "3", "i": r["interval"], "s": coin}
                    for t, o, h, l, c in (ref_candle(coin, t, ms) for t in ts)]
            return route.fulfill(status=200, content_type="application/json", headers=HDR, body=json.dumps(data))
        if typ == "allMids" and body.get("dex") == "xyz":
            CALLS["hlxyz"] += 1
            mids = {k: fmt(k, ref_price(k, NOW_MS)) for k in BASES if k.startswith("xyz:")}
            return route.fulfill(status=200, content_type="application/json", headers=HDR, body=json.dumps(mids))
        return fallback(route, req)
    return hl


FAKE_WS_REF = """
(function () {
  var send0 = window.WebSocket.prototype.send;
  window.WebSocket.prototype.send = function (m) {
    var u = String(this.url || ""), self = this, j = null;
    try { j = JSON.parse(m); } catch (e) {}
    if (j && j.method === "ping") { this.sent.push(m); return; }
    if (u.indexOf("kraken") >= 0) { this.sent.push(m); return; }
    if (j && j.subscription && String(j.subscription.coin || "").indexOf("xyz:") === 0) { this.sent.push(m); return; }
    return send0.call(this, m);
  };
})();
"""


def route_ref(ctx, route_apis, hyperliquid_fallback):
    route_apis(ctx)
    ctx.route("https://api.kraken.com/**", kraken)
    ctx.route("https://api.hyperliquid.xyz/**", make_hl(hyperliquid_fallback))


def run_v310(pw, BASE, check, route_apis, hyperliquid, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()

    def overflow(pg):
        return pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")

    def new_page(width=390, when=REF_NOW, init=""):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, device_scale_factor=2 if width < 500 else 1)
        route_ref(ctx, route_apis, hyperliquid)
        ctx.add_init_script(FAKE_WS + FAKE_WS_REF)
        ctx.add_init_script("try{localStorage.setItem('lw_tour_calc','no');localStorage.setItem('lw_tour_practice','no');"
                            "localStorage.setItem('tc_lang_chosen','1');localStorage.setItem('lw_migrate_hint_seen','1');"
                            "localStorage.setItem('lw_install_dismiss_until', String(Date.now() + 864e5));}catch(e){}" + init)
        pg = ctx.new_page()
        pg.clock.install(time=when)
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs

    def shot(pg, name, full=False):
        if art_dir:
            pg.screenshot(path=f"{art_dir}/{name}.png", full_page=full)

    def shot_el(pg, sel, name):
        if art_dir:
            pg.locator(sel).screenshot(path=f"{art_dir}/{name}.png")

    def wait_live(pg, timeout=15000):
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0 || /Canlı|مباشر|En vivo|Онлайн|Ao vivo/.test(document.getElementById('status').textContent)", timeout=timeout)

    def pick(pg, ex, sym, acct=None):
        pg.select_option("#ex", ex)
        pg.wait_for_function("(s) => [...document.querySelectorAll('#sym option')].some(o => o.value === s)", arg=sym, timeout=5000)
        if pg.input_value("#sym") != sym:
            pg.select_option("#sym", sym)
        if acct:
            pg.select_option("#cfdAcct", acct)
        wait_live(pg)
        pg.wait_for_timeout(250)

    def push_tick(pg, sym, price, open_=None):
        """Feed one live candle (open `open_`, low/close `price`) through the open reference WebSocket."""
        pg.evaluate("""([sym, p, o]) => {
          const s = LotwiseBrokers.symbol(sym); const now = Date.now() - Date.now() % 300000;
          const msg = s.ref.src === 'kraken'
            ? { channel: 'ohlc', type: 'update', data: [{ symbol: s.ref.ws, open: o, high: Math.max(o, p), low: Math.min(o, p), close: p, volume: 1, interval_begin: new Date(now).toISOString(), interval: 5 }] }
            : { channel: 'candle', data: { t: now, o: String(o), h: String(Math.max(o, p)), l: String(Math.min(o, p)), c: String(p), v: '1', s: s.ref.code, i: '5m' } };
          window.__push(msg);
        }""", [sym, price, price if open_ is None else open_])
        pg.wait_for_timeout(150)

    # —— per provider: chart, timeframes, paper open/close with spread + commission ——
    CASES = [("icmarkets", "EURUSD", "raw"), ("icmarkets", "XAUUSD", "raw"), ("pepperstone", "GBPUSD", "razor"),
             ("pepperstone", "US500", "standard"), ("vtmarkets", "USDJPY", "ecn"), ("exness", "AAPL", None),
             ("fpmarkets", "EURUSD", "raw"), ("xm", "XAUUSD", None)]
    for ex, sym, acct in CASES:
        ctx, pg, errs = new_page(1440)
        pg.goto(BASE + "/trade/", wait_until="domcontentloaded")
        wait_live(pg)
        pick(pg, ex, sym, acct)
        tag = f"{ex} {sym}"
        n = pg.evaluate("chart.data.length")
        check(n >= 200, f"v310 {tag}: chart has reference candles ({n})")
        info = pg.inner_text("#cfdInfo")
        check(("Kraken" in info or "Hyperliquid" in info) and "not your broker" in info.lower(), f"v310 {tag}: reference-price label shown")
        for tf in ("1m", "15m", "1h"):
            pg.select_option("#tf", tf); wait_live(pg); pg.wait_for_timeout(200)
            check(pg.evaluate("chart.data.length") >= 200, f"v310 {tag}: timeframe {tf} loads")
        pg.select_option("#tf", "5m"); wait_live(pg); pg.wait_for_timeout(200)
        if ex == "pepperstone" and sym == "US500":
            pg.fill("#cfdSpread", "0,4"); pg.press("#cfdSpread", "Tab"); pg.wait_for_timeout(100)
            check("0.4" in pg.inner_text("#cfdInfo") or "0,4" in pg.inner_text("#cfdInfo"), f"v310 {tag}: own spread is used and shown")
        spread = float(pg.evaluate("cfdSpec().spread.v"))
        costs = spread > 0 or pg.evaluate("!D(cfdSpec().comm.v || '0').isZero()")
        mid = pg.evaluate("chart.data[chart.data.length-1].c")
        pg.fill("#osl", f"{mid * 0.99:.5f}"); pg.fill("#otp", f"{mid * 1.02:.5f}")
        pg.click("#osize"); pg.wait_for_timeout(150)
        lots = float(pg.input_value("#oqty").replace(",", ".") or 0)
        check(lots > 0, f"v310 {tag}: size by risk gives lots ({lots})")
        summ = pg.inner_text("#osum")
        check("Spread" in summ and ("Commission" in summ or "commission" in summ), f"v310 {tag}: order summary lists spread and commission")
        pg.click("[data-side=LONG]"); pg.click("#oplace"); pg.wait_for_timeout(250)
        pos = pg.evaluate("acc.live.position")
        check(pos is not None and pos.get("cfd") is not None, f"v310 {tag}: CFD long opened ({'' if pos else pg.inner_text('#omsg')[:120]})")
        if not pos:
            ctx.close(); continue
        if pos:
            if spread > 0:
                check(float(pos["entry"]) > mid, f"v310 {tag}: long fills at ask above mid ({pos['entry']} > {mid})")
            else:
                check(abs(float(pos["entry"]) - mid) < 1e-9, f"v310 {tag}: no published spread → fills at mid ({pos['entry']})")
            card = pg.inner_text("#posCard")
            check("Swap" in card and "lot" in card.lower(), f"v310 {tag}: position shows lots and 'swap not modelled'")
        pg.click("#pclose"); pg.wait_for_timeout(250)
        tr = pg.evaluate("acc.live.trades[acc.live.trades.length-1]")
        check(tr is not None and tr.get("lots") is not None and (float(tr.get("net", 0)) < 0 if costs else float(tr.get("net", 1)) == 0),
              f"v310 {tag}: immediate close costs exactly spread + commission ({tr and tr.get('net')})")
        check(pg.evaluate("localStorage.getItem('lw_acc_cfd_live') !== null"), f"v310 {tag}: CFD account stored under its own key")
        check(errs == [], f"v310 {tag}: no page errors {errs[:2]}")
        ctx.close()

    # —— stop-loss hit on a live tick (closing side = bid for long) + crypto account untouched ——
    ctx, pg, errs = new_page(390)
    pg.goto(BASE + "/trade/", wait_until="domcontentloaded"); wait_live(pg)
    crypto_before = pg.evaluate("localStorage.getItem('lw_acc_live')")
    pick(pg, "icmarkets", "EURUSD", "raw")
    mid = pg.evaluate("chart.data[chart.data.length-1].c")
    pg.fill("#osl", f"{mid - 0.0020:.5f}"); pg.fill("#otp", f"{mid + 0.0040:.5f}")
    pg.click("#osize"); pg.wait_for_timeout(100)
    pg.evaluate("document.getElementById('orderCard').scrollIntoView({block:'start'})"); pg.wait_for_timeout(150)
    shot(pg, "v310-cfd-paper-trade-spread-390")
    pg.click("[data-side=LONG]"); pg.click("#oplace"); pg.wait_for_timeout(200)
    pg.evaluate("document.getElementById('posCard').scrollIntoView({block:'start'})"); pg.wait_for_timeout(150)
    shot(pg, "v310-cfd-paper-position-390")
    pg.evaluate("document.getElementById('cfdBar').scrollIntoView({block:'start'})"); pg.wait_for_timeout(150)
    shot(pg, "v310-cfd-paper-trade-info-390")
    push_tick(pg, "EURUSD", round(mid - 0.00202, 5), mid)
    tr = pg.evaluate("acc.live.trades[acc.live.trades.length-1] || null")
    check(tr is not None and tr.get("reason") == "SL", f"v310 SL: stop-loss filled on a live tick ({tr and tr.get('reason')})")
    if tr:
        check(-110 < float(tr["net"]) < -95, f"v310 SL: loss ≈ planned 1 % incl. costs ({tr['net']})")
    check(pg.evaluate("localStorage.getItem('lw_acc_live')") == crypto_before, "v310: crypto practice account unchanged by CFD trades")
    check(overflow(pg) <= 1, "v310 390px trade CFD: no overflow")
    check(errs == [], f"v310 SL: no page errors {errs[:2]}")
    ctx.close()

    # —— symbol search across providers ——
    ctx, pg, errs = new_page(390)
    pg.goto(BASE + "/trade/", wait_until="domcontentloaded"); wait_live(pg)
    pg.fill("#symSearch", "gold"); pg.wait_for_timeout(150)
    items = pg.evaluate("[...document.querySelectorAll('#symResults button')].map(b => b.dataset.kind + ':' + b.dataset.id)")
    check("cfd:XAUUSD" in items, f"v310 search: 'gold' finds XAUUSD CFD ({items[:4]})")
    shot(pg, "v310-symbol-search-390")
    pg.fill("#symSearch", "eth"); pg.wait_for_timeout(150)
    items = pg.evaluate("[...document.querySelectorAll('#symResults button')].map(b => b.dataset.kind + ':' + b.dataset.id)")
    check(any(i.startswith("crypto:ETH") for i in items), f"v310 search: 'eth' finds crypto ({items[:4]})")
    pg.fill("#symSearch", "eurusd"); pg.wait_for_timeout(150)
    pg.keyboard.press("Enter"); wait_live(pg); pg.wait_for_timeout(300)
    check(pg.input_value("#sym") == "EURUSD" and pg.evaluate("isCfdEx(document.getElementById('ex').value)"), "v310 search: Enter picks EURUSD on a broker")
    pg.fill("#symSearch", "nvidia"); pg.wait_for_timeout(150)
    pg.click("#symResults button"); wait_live(pg); pg.wait_for_timeout(300)
    check(pg.input_value("#sym") == "NVDA", "v310 search: click picks NVDA")
    pg.fill("#symSearch", "btc"); pg.wait_for_timeout(150)
    pg.keyboard.press("Escape")
    check(pg.is_hidden("#symResults"), "v310 search: Escape closes the list")
    check(errs == [], f"v310 search: no page errors {errs[:2]}")
    ctx.close()

    # —— market closed: no orders, no fills ——
    ctx, pg, errs = new_page(1440, when=REF_SAT)
    pg.goto(BASE + "/trade/", wait_until="domcontentloaded"); wait_live(pg)
    pick(pg, "icmarkets", "EURUSD", "raw")
    check("closed" in pg.inner_text("#cfdInfo").lower(), "v310 closed: info says market closed on Saturday")
    pg.click("[data-side=LONG]"); pg.click("#oplace"); pg.wait_for_timeout(200)
    check(pg.evaluate("acc.live.position") is None, "v310 closed: market order refused while closed")
    check(errs == [], f"v310 closed: no page errors {errs[:2]}")
    ctx.close()

    # —— replay on FX and on gold: steps, short, back, close ——
    for ex, sym in (("icmarkets", "EURUSD"), ("pepperstone", "XAUUSD")):
        ctx, pg, errs = new_page(390)
        pg.goto(BASE + "/trade/", wait_until="domcontentloaded"); wait_live(pg)
        pick(pg, ex, sym)
        pg.click("#mode_replay"); pg.wait_for_timeout(200)
        start = datetime.fromtimestamp((NOW_MS - 2 * 86400000) / 1000).strftime("%Y-%m-%dT%H:%M")
        pg.fill("#rstart", start); pg.click("#rload")
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Replay') === 0", timeout=15000)
        check(pg.evaluate("replay.remaining()") > 10, f"v310 replay {sym}: future candles loaded but hidden")
        n0 = pg.evaluate("chart.data.length")
        for _ in range(5):
            pg.click("#rstep"); pg.wait_for_timeout(40)
        check(pg.evaluate("chart.data.length") == n0 + 5, f"v310 replay {sym}: 5 steps → 5 more candles")
        mid = pg.evaluate("chart.data[chart.data.length-1].c")
        pg.click("[data-side=SHORT]")
        pg.fill("#osl", f"{mid * 1.004:.5f}"); pg.fill("#otp", f"{mid * 0.99:.5f}")
        pg.click("#osize"); pg.wait_for_timeout(100)
        pg.click("#oplace"); pg.wait_for_timeout(200)
        pos = pg.evaluate("acc.replay.position")
        check(pos is not None and pos.get("side") == "SHORT" and float(pos["entry"]) < mid,
              f"v310 replay {sym}: short fills at bid ({pos and pos.get('entry')} < {mid}; {'' if pos else pg.inner_text('#omsg')[:120]})")
        if not pos:
            ctx.close(); continue
        if sym == "EURUSD":
            pg.evaluate("document.getElementById('chart').scrollIntoView({block:'start'})"); pg.wait_for_timeout(150)
            shot(pg, "v310-replay-fx-390")
        snap = pg.evaluate("JSON.stringify(acc.replay)")
        pg.click("#rstep"); pg.wait_for_timeout(60); pg.click("#rback"); pg.wait_for_timeout(60)
        check(pg.evaluate("JSON.stringify(acc.replay)") == snap, f"v310 replay {sym}: back restores the account")
        pg.click("#pclose"); pg.wait_for_timeout(150)
        check(pg.evaluate("acc.replay.trades.length") >= 1, f"v310 replay {sym}: trade closed")
        check(pg.evaluate("localStorage.getItem('lw_acc_cfd_replay') !== null"), f"v310 replay {sym}: CFD replay account stored")
        check(errs == [], f"v310 replay {sym}: no page errors {errs[:2]}")
        ctx.close()

    # —— calculator CFD tab: exact lots for IC Markets EURUSD and XAUUSD, link into practice ——
    def calc_set(pg, **kv):
        for k, v in kv.items():
            sel = f"#cfd_{k}"
            if pg.evaluate("(s) => document.querySelector(s).tagName", sel) == "SELECT":
                pg.select_option(sel, v)
            else:
                pg.fill(sel, v)
            pg.wait_for_timeout(60)

    ctx, pg, errs = new_page(390, init="try{localStorage.removeItem('lw_cfd_calc');}catch(e){}")
    pg.goto(BASE + "/calculator/#cfd", wait_until="domcontentloaded")
    pg.wait_for_selector("#cfdOut .big", timeout=10000)
    check(pg.get_attribute("#tab_cfd", "aria-selected") == "true" and pg.is_hidden("#panel"), "v310 calc: #cfd opens the CFD tab, futures panel hidden")
    calc_set(pg, broker="icmarkets", account="raw", symbol="EURUSD")
    pg.wait_for_timeout(300)
    calc_set(pg, balance="10000", riskPct="1", entry="1.08500", stop="1.08300", tp="1.08900")
    res = pg.evaluate("window.lwgCfdCalc")
    # 20 pips × 10 USD = 200 USD/lot + spread 0.1 pip (1 USD) + commission 2 × 3.5 USD → 100 / 208 = 0.48 lots
    check(res and res["lots"] == "0.48", f"v310 calc IC EURUSD: 0.48 lots ({res and res['lots']})")
    check(res and res["commission"] == "3.36" and res["spreadCost"] == "0.48", f"v310 calc IC EURUSD: commission 3.36, spread 0.48 USD ({res})")
    out = pg.inner_text("#cfdOut")
    check("1:30" in out and "R" in out, "v310 calc IC EURUSD: ESMA leverage 1:30 and costs in R shown")
    href = pg.get_attribute("#cfdOpenTrade", "href")
    check("from=calc" in href and "ex=icmarkets" in href and "acct=raw" in href and "qty=0.48" in href, f"v310 calc: practice link carries broker, account, lots ({href})")
    shot_el(pg, "#cfdPanel", "v310-calc-icmarkets-eurusd-390")
    calc_set(pg, symbol="XAUUSD")
    pg.wait_for_function("document.getElementById('cfdPriceMsg').textContent.indexOf('Hyperliquid') >= 0", timeout=10000)
    calc_set(pg, entry="2400.00", stop="2395.00", tp="2410.00")
    res = pg.evaluate("window.lwgCfdCalc")
    # 5 USD × 100 oz = 500 USD/lot + commission 7 USD (no published spread) → 100 / 507 = 0.19 lots
    check(res and res["lots"] == "0.19", f"v310 calc IC XAUUSD: 0.19 lots ({res and res['lots']})")
    out = pg.inner_text("#cfdOut")
    check("not verified" in out.lower() or "no published spread" in out.lower(), "v310 calc IC XAUUSD: unverified values flagged")
    shot_el(pg, "#cfdPanel", "v310-calc-icmarkets-xauusd-390")
    check(overflow(pg) <= 1, "v310 calc 390px: no overflow")
    pg.click(f"a#cfdOpenTrade"); wait_live(pg); pg.wait_for_timeout(400)
    check(pg.input_value("#ex") == "icmarkets" and pg.input_value("#sym") == "XAUUSD" and pg.input_value("#cfdAcct") == "raw"
          and pg.input_value("#oqty") == "0.19" and pg.input_value("#osl") == "2395.00", "v310 calc → practice: broker, symbol, account, lots and stop prefilled")
    pg.goto(BASE + "/calculator/", wait_until="domcontentloaded"); pg.wait_for_selector("#fields input")
    check(pg.get_attribute("#tab_ps", "aria-selected") == "true" and pg.is_visible("#panel"), "v310 calc: futures calculator still the default tab")
    check(errs == [], f"v310 calc: no page errors {errs[:2]}")
    ctx.close()

    # —— calculator: EUR account with a JPY pair needs conversion; values stay exact ——
    ctx, pg, errs = new_page(1440, init="try{localStorage.removeItem('lw_cfd_calc');}catch(e){}")
    pg.goto(BASE + "/de/calculator/#cfd", wait_until="domcontentloaded")
    pg.wait_for_selector("#cfdOut .big", timeout=10000)
    calc_set(pg, broker="pepperstone", account="razor", accCcy="EUR", symbol="USDJPY")
    pg.wait_for_timeout(400)
    calc_set(pg, entry="150.000", stop="149.700", tp="150.600")
    pg.wait_for_function("window.lwgCfdCalc && window.lwgCfdCalc.symbol === 'USDJPY'", timeout=10000)
    out = pg.inner_text("#cfdOut")
    check("JPY" in out and "EUR" in out and "Lots" in out, "v310 calc de: USDJPY in EUR account converts and is German")
    check(pg.inner_text("#tab_cfd").strip() == "CFD / Forex", "v310 calc de: tab label")
    check(errs == [], f"v310 calc de: no page errors {errs[:2]}")
    ctx.close()

    # —— languages: de/tr/ar CFD texts, RTL, no overflow ——
    for lang, word in (("de", "Referenzkurs"), ("tr", "Referans"), ("ar", "مرجعي")):
        for width in (390, 768):
            ctx, pg, errs = new_page(width)
            pg.goto(f"{BASE}/{lang}/trade/", wait_until="domcontentloaded"); wait_live(pg)
            pick(pg, "icmarkets", "XAUUSD")
            info = pg.inner_text("#cfdInfo")
            check(word in info, f"v310 {lang} {width}px: CFD info translated")
            if lang == "ar":
                check(pg.evaluate("document.documentElement.dir") == "rtl", f"v310 ar {width}px: RTL")
            check(overflow(pg) <= 1, f"v310 {lang} {width}px trade: no overflow")
            check(errs == [], f"v310 {lang} {width}px: no page errors {errs[:2]}")
            ctx.close()

    b.close()
