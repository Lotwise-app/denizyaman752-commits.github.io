#!/usr/bin/env python3
"""
v3.2.0 brand images in the v3 palette, rendered locally from SVG/HTML (no network, no CDN).

Writes src/img/: favicon.svg, icon-192.png, icon-512.png, icon-512-maskable.png,
apple-touch-icon.png, favicon-32.png, lotwise.png (OG 1200x630), og-pro.png (OG 1200x630)
and src/favicon.ico, plus the native app icons/splashes under apps/ and store/icon-1024.png. Run manually after changing the design:

    python3 scripts/gen-brand-images.py

Needs Python Playwright (Chromium) and Pillow. The outputs are committed; the build only copies them.
"""
import io
import pathlib

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
IMG = ROOT / "src" / "img"
FONT = (ROOT / "src" / "fonts" / "NotoSans-Regular.woff2").as_uri()

BG = "#101412"
SURFACE = "#151B18"
SURFACE2 = "#1B2420"
BORDER = "#2A3630"
GREEN = "#35C982"
GREEN_SOFT = "#7FE0B0"
TEXT = "#E4E8E5"
GREY = "#A1AAA3"

# Same rising line as the header logo (scripts/chrome.mjs LOGO_SVG), drawn on a 20x20 grid.
MARK = "M3 14l4-5 3 3 6-8"


def icon_svg(size, maskable=False, rounded=True):
    """Square app icon: dark tile, faint grid, emerald line mark with an end dot."""
    r = 0 if (maskable or not rounded) else round(size * 0.22)
    # Maskable icons keep the mark inside the 80 % safe zone.
    scale = size * (0.036 if maskable else 0.046)
    # Centre the mark's bounding box (x 3..16, y 4..14) in the tile.
    offx = size / 2 - 9.5 * scale
    offy = size / 2 - 9 * scale
    stroke = 2.0
    grid = "".join(
        f'<line x1="0" y1="{y}" x2="{size}" y2="{y}"/>' for y in (round(size * f) for f in (0.3, 0.5, 0.7))
    )
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 {size} {size}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{SURFACE2}"/><stop offset="1" stop-color="{BG}"/>
    </linearGradient>
    <linearGradient id="ln" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="{GREEN}"/><stop offset="1" stop-color="{GREEN_SOFT}"/>
    </linearGradient>
    <clipPath id="c"><rect width="{size}" height="{size}" rx="{r}"/></clipPath>
  </defs>
  <g clip-path="url(#c)">
    <rect width="{size}" height="{size}" fill="url(#bg)"/>
    <g stroke="{BORDER}" stroke-width="{max(1, size / 256):.2f}" opacity=".7">{grid}</g>
  </g>
  {'' if maskable else f'<rect x=".5" y=".5" width="{size - 1}" height="{size - 1}" rx="{r}" fill="none" stroke="{BORDER}"/>'}
  <g transform="translate({offx:.2f} {offy:.2f}) scale({scale:.4f})">
    <path d="{MARK}" fill="none" stroke="url(#ln)" stroke-width="{stroke}" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16" cy="4" r="1.75" fill="{GREEN_SOFT}"/>
  </g>
</svg>"""


def og_html(kicker, title, lines, chips, url):
    chip_html = "".join(f"<span>{c}</span>" for c in chips)
    line_html = "".join(f"<p>{l}</p>" for l in lines)
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:"Noto Sans";src:url("{FONT}") format("woff2");font-weight:100 900}}
*{{box-sizing:border-box;margin:0}}
html,body{{width:1200px;height:630px;overflow:hidden}}
body{{background:radial-gradient(900px 500px at 85% 110%,rgba(53,201,130,.18),transparent 60%),linear-gradient(160deg,{SURFACE2},{BG} 55%);
color:{TEXT};font-family:"Noto Sans",system-ui,sans-serif;padding:64px 72px;position:relative}}
.grid{{position:absolute;inset:0;background-image:linear-gradient({BORDER} 1px,transparent 1px);background-size:100% 105px;opacity:.35}}
.brand{{display:flex;align-items:center;gap:20px;position:relative}}
.brand .tile{{width:84px;height:84px}}
.brand b{{font-size:46px;font-weight:700;letter-spacing:-.01em}}
.brand i{{font-style:normal;color:{GREEN};font-weight:700}}
.kicker{{margin-top:54px;font-size:22px;font-weight:600;color:{GREEN};letter-spacing:.08em;text-transform:uppercase;position:relative}}
h1{{margin-top:12px;font-size:60px;line-height:1.12;font-weight:700;letter-spacing:-.015em;max-width:1000px;position:relative}}
.lines{{margin-top:22px;position:relative}}
.lines p{{font-size:27px;line-height:1.45;color:{GREY}}}
.chips{{position:absolute;left:72px;right:72px;bottom:60px;display:flex;flex-wrap:wrap;gap:12px}}
.chips span{{border:1px solid {BORDER};background:rgba(21,27,24,.85);border-radius:999px;padding:9px 18px;font-size:21px;color:{TEXT}}}
.url{{position:absolute;right:72px;top:86px;font-size:22px;color:{GREY}}}
svg.line{{position:absolute;right:0;top:40px;opacity:.22}}
</style></head><body>
<div class="grid"></div>
<svg class="line" width="560" height="190" viewBox="0 0 560 190"><path d="M0 170 L90 120 L160 140 L250 80 L320 104 L420 36 L560 12" fill="none" stroke="{GREEN}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
<div class="brand"><span class="tile">{icon_svg(84)}</span><b>Lotwise{kicker[1]}</b></div>
<div class="url">{url}</div>
<div class="kicker">{kicker[0]}</div>
<h1>{title}</h1>
<div class="lines">{line_html}</div>
<div class="chips">{chip_html}</div>
</body></html>"""


def render(page, html, w, h):
    page.set_viewport_size({"width": w, "height": h})
    page.set_content(html, wait_until="load")
    page.wait_for_timeout(150)
    return Image.open(io.BytesIO(page.screenshot(omit_background=True, clip={"x": 0, "y": 0, "width": w, "height": h})))


def svg_page(svg):
    return f'<!doctype html><html><body style="margin:0;background:transparent">{svg}</body></html>'


ANDROID_RES = ROOT / "apps" / "android" / "app" / "src" / "main" / "res"
IOS_ASSETS = ROOT / "apps" / "ios" / "ios" / "App" / "App" / "Assets.xcassets"


def splash_svg(size):
    tile = round(size * 0.28)
    o = (size - tile) / 2
    inner = icon_svg(tile).replace("<svg ", f'<svg x="{o:.1f}" y="{o:.1f}" ', 1)
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}"><rect width="{size}" height="{size}" fill="{BG}"/>{inner}</svg>'


def native(pg):
    """Android launcher/maskable/splash, Play Store icon, iOS app icon/splash. Only touches files that already exist."""
    def put(path, img):
        if path.exists():
            img.save(path, optimize=True)

    for d in ANDROID_RES.glob("mipmap-*"):
        for name, maskable in (("ic_launcher.png", False), ("ic_maskable.png", True)):
            f = d / name
            if f.exists():
                n = Image.open(f).size[0]
                put(f, render(pg, svg_page(icon_svg(n, maskable=maskable)), n, n))
    for f in ANDROID_RES.glob("drawable-*/splash.png"):
        n = Image.open(f).size[0]
        put(f, render(pg, svg_page(splash_svg(n)), n, n))
    put(ROOT / "apps" / "android" / "store_icon.png", render(pg, svg_page(icon_svg(512, rounded=False)), 512, 512))
    big = render(pg, svg_page(icon_svg(1024, rounded=False)), 1024, 1024).convert("RGB")
    for f in (IOS_ASSETS / "AppIcon.appiconset" / "icon-1024.png", IOS_ASSETS / "AppIcon.appiconset" / "AppIcon-512@2x.png",
              ROOT / "store" / "icon-1024.png", ROOT / "apps" / "ios" / "ios" / "App" / "App" / "public" / "store" / "icon-1024.png"):
        put(f, big)
    sp = render(pg, svg_page(splash_svg(2732)), 2732, 2732).convert("RGB")
    for f in (IOS_ASSETS / "Splash.imageset").glob("splash-*.png"):
        put(f, sp)
    pub = ROOT / "apps" / "ios" / "ios" / "App" / "App" / "public" / "img"
    for name in ("apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-512-maskable.png", "lotwise.png"):
        if (pub / name).exists():
            (pub / name).write_bytes((IMG / name).read_bytes())


def main():
    IMG.mkdir(parents=True, exist_ok=True)
    (IMG / "favicon.svg").write_text(icon_svg(64) + "\n", encoding="utf-8")
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        render(pg, svg_page(icon_svg(512)), 512, 512).save(IMG / "icon-512.png", optimize=True)
        render(pg, svg_page(icon_svg(192)), 192, 192).save(IMG / "icon-192.png", optimize=True)
        render(pg, svg_page(icon_svg(512, maskable=True)), 512, 512).save(IMG / "icon-512-maskable.png", optimize=True)
        # iOS rounds the corners itself; a square tile avoids dark corners.
        render(pg, svg_page(icon_svg(180, rounded=False)), 180, 180).save(IMG / "apple-touch-icon.png", optimize=True)
        fav = render(pg, svg_page(icon_svg(64)), 64, 64)
        fav.resize((32, 32), Image.LANCZOS).save(IMG / "favicon-32.png", optimize=True)
        fav.save(ROOT / "src" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
        og = og_html(
            ("Trading practice · risk first", ""),
            "Learn trading. Without risking real money.",
            ["Position size calculator, practice and replay with virtual money,",
             "trading journal and a step-by-step academy."],
            ["Free", "No login", "Data stays in your browser", "No signals", "7 languages"],
            "lotwise-app.github.io",
        )
        render(pg, og, 1200, 630).convert("RGB").save(IMG / "lotwise.png", optimize=True)
        og_pro = og_html(
            ("Public market data · with source and time", ' <i>Pro</i>'),
            "Funding · Open interest · Liquidations",
            ["Plus long/short ratio, basis, volatility and correlation –",
             "public exchange data, explained as readings, not signals."],
            ["Source + timestamp", "No API keys", "No signals"],
            "lotwise-app.github.io/pro/",
        )
        render(pg, og_pro, 1200, 630).convert("RGB").save(IMG / "og-pro.png", optimize=True)
        native(pg)
        b.close()
    print("brand images written to", IMG)


if __name__ == "__main__":
    main()
