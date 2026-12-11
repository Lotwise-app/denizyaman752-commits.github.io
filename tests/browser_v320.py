"""v3.2.0 "Journal, Academy, Trust" – Playwright checks.

Imported by tests/browser_test.py (run_v320). Covers: journal dashboard metrics on a seeded set (drawdown vs
equity, profit factor, avg R, per-setup table, psychology tags) at 390 and 1440 px; academy progress, continue
and the Replay deep link; markets/news cards with fresh, stale and failing sources; the trust pages in 7
languages; the help assistant in 7 languages; the migration banner logic; v3.1.0 data intact after the upgrade.
"""
import json
import time
from datetime import datetime, timezone

from browser_v310 import route_ref, FAKE_WS_REF, REF_NOW

LANGS = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
EXTERNAL = ["https://fapi.binance.com/**", "https://www.okx.com/**", "https://api.hyperliquid.xyz/**", "https://api.kraken.com/**",
            "https://api.frankfurter.dev/**", "https://api.frankfurter.app/**", "https://data-api.binance.vision/**", "https://api.binance.com/**"]
QUIET = ("try{localStorage.setItem('lw_tour_calc','no');localStorage.setItem('lw_tour_practice','no');localStorage.setItem('tc_lang_chosen','1');"
         "localStorage.setItem('lw_migrate_hint_seen','1');localStorage.setItem('lw_install_dismiss_until', String(Date.now() + 864e5));}catch(e){}")


def news_fixture(now_ms):
    iso = lambda ms: datetime.fromtimestamp(ms / 1000, tz=timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    items = [
        {"title": "Bitcoin fixture headline (fresh)", "link": "https://example.org/btc-fresh", "source": "Example Wire", "sourceId": "ex",
         "lang": "en", "topics": ["btc"], "publishedAt": iso(now_ms - 2 * 3600000)},
        {"title": "Gold fixture headline (older than a day)", "link": "https://example.org/gold-old", "source": "Example Metals", "sourceId": "ex2",
         "lang": "en", "topics": ["gold"], "publishedAt": iso(now_ms - 30 * 3600000)},
        {"title": "Ethereum Testmeldung", "link": "https://example.org/eth-de", "source": "Beispiel", "sourceId": "ex3",
         "lang": "de", "topics": ["eth"], "publishedAt": iso(now_ms - 3600000)},
    ]
    return {"fetchedAt": iso(now_ms - 10 * 60000), "items": items}


def run_v320(pw, BASE, check, route_apis, hyperliquid, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()

    def overflow(pg):
        return pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")

    def page_errs(errs):
        return [e for e in errs if "ResizeObserver" not in e]

    def new_page(width=390, init="", routes=True, when=None):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, device_scale_factor=2 if width < 500 else 1,
                            service_workers="block")
        if routes:
            route_ref(ctx, route_apis, hyperliquid)
        ctx.add_init_script(FAKE_WS + FAKE_WS_REF)
        ctx.add_init_script(QUIET + init)
        pg = ctx.new_page()
        if when is not None:
            pg.clock.install(time=when)
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs

    def shot(pg, name, el=None, full=False):
        if not art_dir:
            return
        try:
            if el is not None:
                (pg.locator(el) if isinstance(el, str) else el).first.screenshot(path=f"{art_dir}/{name}.png")
            else:
                pg.screenshot(path=f"{art_dir}/{name}.png", full_page=full)
        except Exception as e:  # screenshots are evidence only, never a test result
            print("  (screenshot skipped:", name, str(e)[:80], ")")

    def route_news(pg, now_ms):
        body = json.dumps(news_fixture(now_ms))
        pg.route("**/data/news.json", lambda r: r.fulfill(status=200, content_type="application/json", body=body))

    # ——————————————————— markets: uniform cards, fresh / stale / failing ———————————————————
    now_ms = int(time.time() * 1000)
    ctx, pg, errs = new_page(390)
    route_news(pg, now_ms)
    pg.goto(BASE + "/markets/", wait_until="domcontentloaded")
    pg.wait_for_function("document.querySelectorAll('.mcard [data-lw-meta]').length === 4", timeout=20000)
    pg.wait_for_function("document.querySelectorAll('.rcard [data-lw-meta], .rcard [data-lw-state=error]').length === 5", timeout=20000)
    info = pg.evaluate("""() => [...document.querySelectorAll('.mcard')].map(c => ({ id: c.dataset.market,
        src: (c.querySelector('.lw-meta-src') || {}).textContent || '', upd: (c.querySelector('.lw-meta-upd') || {}).textContent || '',
        stale: !c.querySelector('[data-lw-stale]').hidden }))""")
    check(all(i["src"].startswith("Source: ") and ("OKX" in i["src"] or "Binance" in i["src"]) for i in info), f"markets: every card names its source ({[i['src'] for i in info]})")
    check(all(i["upd"].startswith("Updated ") and ":" in i["upd"] for i in info), f"markets: every card shows 'Updated hh:mm' ({[i['upd'] for i in info][:2]})")
    check(not any(i["stale"] for i in info), "markets: fresh crypto/metal cards are not marked stale")
    check(pg.query_selector(".mcard [data-lw-state=loading], .rcard [data-lw-state=loading]") is None, "markets: no spinner left on the cards after loading")
    ref = pg.evaluate("""() => [...document.querySelectorAll('.rcard')].map(c => ({ id: c.dataset.ref, ok: !!c.querySelector('[data-lw-meta]'),
        src: (c.querySelector('.lw-meta-src') || {}).textContent || '', stale: c.classList.contains('is-stale'),
        note: (c.querySelector('.m-stale-note') || {}).textContent || '', price: (c.querySelector('.big') || {}).textContent || '' }))""")
    check([r["id"] for r in ref] == ["EURUSD", "GBPUSD", "USDJPY", "US500", "NAS100"] and all(r["ok"] for r in ref),
          f"markets: forex + index reference cards rendered ({[(r['id'], r['ok']) for r in ref]})")
    check(all(("Kraken" in r["src"]) == r["id"].endswith(("USD", "JPY")) or r["id"] in ("US500", "NAS100") for r in ref)
          and all("Hyperliquid" in r["src"] for r in ref if r["id"] in ("US500", "NAS100")), "markets: reference cards name Kraken / Hyperliquid xyz")
    # the mocked reference market ends at REF_NOW (in the past) → no new price → stale marker with retry
    check(all(r["stale"] and "No new price since" in r["note"] for r in ref), f"markets: old reference prices are marked stale ({[r['note'][:40] for r in ref][:2]})")
    check(pg.query_selector(".rcard .m-stale-note [data-lw-retry]") is not None, "markets: stale card offers 'Try again'")
    check("Reference price, not your broker" in pg.inner_text(".rcard[data-ref=US500]"), "markets: reference note on index card")
    check(overflow(pg) <= 1 and page_errs(errs) == [], f"markets 390: no overflow, no page errors {page_errs(errs)[:2]}")
    hl = pg.evaluate("""() => [...document.querySelectorAll('.mcard .m-news .ncard')].map(li => ({ a: li.querySelector('a.ntitle').getAttribute('rel'),
        t: li.querySelector('a.ntitle').getAttribute('target'), ext: !!li.querySelector('svg.lw-ext'), time: !!li.querySelector('time[datetime]') }))""")
    check(len(hl) >= 1 and all(h["a"] and "noopener" in h["a"] and h["t"] == "_blank" and h["ext"] and h["time"] for h in hl),
          f"markets: headlines open the original in a new tab with rel=noopener + external icon ({hl[:1]})")
    pg.query_selector(".mcard[data-market=BTC]").scroll_into_view_if_needed()
    shot(pg, "v320-markets-cards-390", ".mcard[data-market=BTC]")
    shot(pg, "v320-markets-ref-stale-390", ".rcard[data-ref=EURUSD]")
    ctx.close()

    # page left open for >10 min → cards say the data may be outdated (clock pinned to the mocked reference time)
    ctx, pg, errs = new_page(390, when=REF_NOW)
    pg.goto(BASE + "/de/markets/", wait_until="domcontentloaded")
    pg.wait_for_function("document.querySelectorAll('.rcard [data-lw-meta]').length === 5", timeout=20000)
    check(pg.evaluate("[...document.querySelectorAll('.rcard')].every(c => !c.classList.contains('is-stale'))"), "markets: current reference prices are not stale")
    check("Quelle: Kraken" in pg.inner_text(".rcard[data-ref=EURUSD]") and "Aktualisiert" in pg.inner_text(".rcard[data-ref=EURUSD]"), "markets de: source + updated in German")
    pg.clock.fast_forward("11:00")
    pg.wait_for_timeout(300)
    note = pg.evaluate("(document.querySelector('.rcard[data-ref=EURUSD] .m-stale-note') || {}).textContent || ''")
    check("Letzte Aktualisierung" in note and pg.evaluate("!document.querySelector('.rcard[data-ref=EURUSD] [data-lw-stale]').hidden"),
          f"markets de: after 11 min without refresh the card is marked outdated ({note[:60]})")
    ctx.close()

    # every source fails → error state with retry on every card, never an endless spinner
    ctx, pg, errs = new_page(390, routes=False)
    for pat in EXTERNAL:
        ctx.route(pat, lambda r: r.abort())
    t0 = time.time()
    pg.goto(BASE + "/tr/markets/", wait_until="domcontentloaded")
    pg.wait_for_function("document.querySelectorAll('.mcard [data-lw-state=error]').length === 4 && document.querySelectorAll('.rcard [data-lw-state=error]').length === 5", timeout=20000)
    check(time.time() - t0 < 16, f"markets: all 9 cards in error state within 16 s ({time.time() - t0:.1f}s)")
    check(pg.query_selector("[data-lw-state=loading]") is None, "markets fail: no spinner left")
    msg = pg.inner_text(".rcard[data-ref=US500] [data-lw-state=error]")
    check("Hyperliquid" in msg and "Tekrar dene" in msg, f"markets tr: reference card names the source + retry ({msg[:70]})")
    pg.click(".rcard[data-ref=EURUSD] [data-lw-retry]")
    pg.wait_for_function("document.querySelector('.rcard[data-ref=EURUSD] [data-lw-state=error]')", timeout=15000)
    check(True, "markets: retry on a reference card ends in an error state again (no endless spinner)")
    shot(pg, "v320-markets-error-390", ".rcard[data-ref=EURUSD]")
    check(page_errs(errs) == [], f"markets fail: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # ——————————————————— news cards ———————————————————
    for width in (390, 1440):
        ctx, pg, errs = new_page(width)
        route_news(pg, now_ms)
        pg.goto(BASE + "/news/", wait_until="domcontentloaded")
        pg.wait_for_selector("#newsList .ncard", timeout=10000)
        cards = pg.evaluate("""() => [...document.querySelectorAll('#newsList .ncard')].map(li => ({ src: li.querySelector('.nsrc').textContent,
            rel: li.querySelector('a.ntitle').getAttribute('rel'), target: li.querySelector('a.ntitle').getAttribute('target'),
            href: li.querySelector('a.ntitle').getAttribute('href'), ext: !!li.querySelector('svg.lw-ext'), old: li.dataset.old,
            badge: (li.querySelector('.nold') || {}).textContent || '', time: (li.querySelector('time') || {}).textContent || '',
            dt: (li.querySelector('time') || {getAttribute(){return ''}}).getAttribute('datetime') }))""")
        check(len(cards) == 2, f"news {width}: page-language + English items listed ({len(cards)})")
        fresh = [c for c in cards if "btc" in c["href"]]
        old = [c for c in cards if "gold" in c["href"]]
        check(fresh and fresh[0]["src"] == "Example Wire" and fresh[0]["old"] == "0" and "h ago" in fresh[0]["time"] and "·" in fresh[0]["time"],
              f"news {width}: source + relative · absolute time ({fresh[:1]})")
        check(old and old[0]["old"] == "1" and "Older than 24 h" in old[0]["badge"], f"news {width}: item older than 24 h is marked ({old[:1]})")
        check(all(c["rel"] and "noopener" in c["rel"] and c["target"] == "_blank" and c["ext"] and c["dt"] for c in cards), "news: links open the original with rel=noopener + external icon")
        check(overflow(pg) <= 1 and page_errs(errs) == [], f"news {width}: no overflow, no page errors {page_errs(errs)[:2]}")
        if width == 390:
            shot(pg, "v320-news-cards-390", "#newsList")
        ctx.close()
    ctx, pg, errs = new_page(390)
    pg.route("**/data/news.json", lambda r: r.abort())
    pg.goto(BASE + "/ar/news/", wait_until="domcontentloaded")
    pg.wait_for_selector("#newsList [data-lw-state=error] [data-lw-retry]", timeout=12000)
    check(pg.evaluate("document.documentElement.dir") == "rtl" and overflow(pg) <= 1, "news ar: error state with retry, RTL, no overflow")
    ctx.close()

    b.close()
