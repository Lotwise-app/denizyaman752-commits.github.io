# v3.3.0 "Knowledge centre, part 1" – plan and inventory

Written before coding (owner requirement). Base: `main` = v3.2.1 (commit `3a225f6`), backup tag `backup/pre-v3.3.0`.

## 1. What exists today (relevant to this release)

| Area | Where | What it does today |
|---|---|---|
| Build | `scripts/build.mjs` | `src/` → repo root. esbuild lowers JS to Safari 11 (no `??`/`?.`), `?v=<hash>` on local scripts/styles, SW precache stamping, locale mirrors from `PAGE_SPECS` (`scripts/localize.mjs`), CSP via `applyCsp`. Never touches `google39e7b221d6f55c40.html`. |
| CSP | `scripts/csp.mjs` | Hash-based CSP `<meta>` per page; inline `<script>` allowed only by sha256; `style-src 'unsafe-inline'`; link hardening (`rel="noopener noreferrer"`). |
| Page chrome | `scripts/chrome.mjs` | Shared header/nav (`MAIN` + `MORE` menu), footer marks (`<!--LW_BROKERS-->`, `<!--LW_TRUSTNAV-->`), `NAV_I18N` in 7 languages. |
| Generated pages | `scripts/gen-trust-pages.mjs` + `trust-content.mjs` | Pattern for content-module → `src/<dir>/index.html` with hreflang + 7 languages. |
| Learn course | `scripts/gen-learn-course.mjs`, `scripts/learn-content/*.mjs` → `src/learn/course-data.js`; `src/learn/learn-app.js`, `academy-data.js` | 7 stages, 44 chapters, quizzes, stage tests, 47-term short lexicon (`lexicon.mjs`), academy progress `lw_learn_progress` / `lw_learn_last`, Replay deep links `trade/?from=learn&ch=…&ex=…&sym=…&tf=…&ov=…`. |
| Figures | `src/learn-figs.js` (+ `learn-quiz-figs.js`) | OHLC arrays → SVG, one candle drawing function, green up / red down, marks taken from `LearnMath` detectors; tested in `tests/learn_figs_test.js`. |
| Detectors | `src/learn-math.js` | Swings, BOS/CHoCH, FVG, order blocks, sweeps, candle patterns – Replay-safe (never read past `asOf`). **No supply/demand zone detector yet.** |
| Exact maths | `src/engine.js` | BigInt fixed-point `Dec`; `positionSize`, `riskReward`, `tradePnl`, `breakEven`. `src/cfd-math.js` (`LotwiseCfd`): pip/point value, lots, commission, swap inputs for CFD/forex. |
| Trade | `src/trade/index.html`, `chart-tools.js`, `task-mode.js` | Live + Replay, drawings (hline, trend, **rect**, fib, text) stored in `lw_draw_<ex>_<base>_<tf>`, Learn overlays, `?from=learn` Replay deep link. |
| Journal | `src/journal/index.html`, `journal-dash.js` | Dashboard with "?" explanations that link to lexicon / Learn chapters. |
| Brokers | `src/brokers/index.html`, `brokers-page.js`, `brokers-data.js` | Broker profiles with spread, commission, lot, leverage, swap; GER40/US30/UK100 listed as **missing** (no keyless source). |
| Search | `scripts/gen-search-index.mjs` → `src/search-data.js`; `src/lotwise-guide.js` / `-core.js` | Global search over pages, features, Learn chapters, lexicon. |
| Help assistant | `src/help-data.js` (+ `src/i18n/help-extra.json` merged by `inject-locales.mjs`), `lotwise-help.js` | Offline Q&A in 7 languages. |
| My data | `src/lotwise-guide-core.js` | One-file backup of every `lw_`/`tc_` key, restore, wipe; category per key. |
| Storage page | `scripts/trust-content.mjs` (`/storage/`) | Lists every `localStorage` key per feature. |
| Tests | `scripts/test.mjs`, `tests/*.js|mjs`, `tests/browser_test.py` (+ `browser_v300/310/320.py`, `csp_harness.py`) | Unit tests, determinism, no modern syntax, CSP; Playwright under real CSP, fails on any violation. CI: `.github/workflows/ci.yml`. Pages deploy: `pages.yml` (allowlist via `assemble-site.mjs` / `check-site.mjs`). |

## 2. What is missing (scope of v3.3.0)

1. Full standalone lessons (not short definitions) for 23 terms + the flagship "Supply and Demand Zones":
   - Basics (7): trading/exchange/broker, CFD, forex, cryptocurrencies, futures (incl. perpetual), long & short, market price (bid/ask/mark/last) & order types.
   - Risk (9): leverage, margin, liquidation, stop-loss, take-profit, risk per trade, risk/reward, position size, drawdown & risk of ruin.
   - Costs (7): spread, commission, pip & tick, lot & contract size, slippage, funding, swap/overnight fees.
   - Flagship (1): supply and demand zones (owner template).
2. Lesson structure with up to 11 sections, difficulty tag, tables, own SVG figures from OHLC + detector tests, live numeric widgets on `engine.js` exact decimals, quiz per topic area (with image questions), practice links, S&D drawing exercise in Replay with feedback, local progress (new key) in backup + `/storage/`, difficulty filter.
3. Hub `/knowledge/` + per-lesson pages `/knowledge/<slug>/` in 7 languages, sitemap + hreflang, nav + footer links.
4. Term chips + accessible popovers in calculator, brokers, trade, journal.
5. Search + help assistant entries; lexicon entries link to full lessons.
6. Source link check (build-time/CI, reports transient errors without failing).
7. QA: content validator, numeric and detector unit tests, Playwright section.

## 3. Decisions

- **Per-lesson pages** (`/knowledge/<slug>/`), not hash routing: each lesson is its own indexable URL with canonical + hreflang. To keep pages light, every locale page contains **only its own language** (static HTML rendered at build time); no 7-language dictionary is embedded per page. The few runtime UI strings live in a small shared script.
- Path is neutral (`/knowledge/`); titles localized: en "Knowledge", de "Wissen", tr "Bilgi Merkezi", ar "مركز المعرفة", es "Conocimiento", ru "База знаний", pt "Conhecimento".
- Content lives in `scripts/knowledge-content/*.mjs`; `scripts/gen-knowledge.mjs` validates and renders. Numeric examples are **computed by `engine.js` at build time** and compared to the expected values written in the content; a mismatch fails the build and the unit test.
- New detector `LearnMath.findSupplyDemandZones` (DBR / RBR / RBD / DBD, base 1–3 candles, leg-out departure, FVG/BOS/fresh flags) + `LearnMath.compareZone` (tolerance check for the drawing exercise). Same Replay-safety rule as the existing detectors.
- DAX: there is no verified keyless reference source in v3.1 (GER40 is listed as missing on `/brokers/`). The DAX exercise is **replaced by US500** (Hyperliquid xyz reference) and the lesson says so.
- New storage key `lw_knowledge` (lessons done, quiz results, exercise results). Included automatically in the My-data backup (all `lw_` keys) and categorised as "learn"; listed on `/storage/`.
- Source links: only URLs that were fetched successfully while writing (regulators, exchange/broker docs, investor education). `scripts/check-sources.mjs` re-checks them with HEAD→GET and a timeout; 404/410 fail, network errors/timeouts/403/429/5xx are reported only.

## 4. Files that change

New:
- `docs/v330-plan.md` (this file)
- `scripts/knowledge-content/ui.mjs`, `basics.mjs`, `risk.mjs`, `costs.mjs`, `sd.mjs`, `quizzes.mjs`, `terms.mjs`
- `scripts/gen-knowledge.mjs` (validator + renderer + sitemap/search/help/terms output)
- `scripts/check-sources.mjs` (source link check)
- `src/knowledge/index.html`, `src/knowledge/<slug>/index.html` (generated, English source pages)
- `src/knowledge/knowledge.css`, `src/knowledge-app.js` (hub filter, widgets, quiz, progress, exercise links)
- `src/knowledge-terms.js` (generated popover data, 7 languages), `src/lotwise-terms.js` (chips + accessible popover)
- `src/trade/sd-exercise.js` (S&D zone drawing feedback in Replay)
- `tests/knowledge_test.mjs` (validator, numbers, detectors, figures), `tests/browser_v330.py` (Playwright)

Changed:
- `scripts/build.mjs` (generate knowledge pages + locale copies), `scripts/chrome.mjs` (nav + footer link, `NAV_I18N.knowledge`), `scripts/assemble-site.mjs` (publish `knowledge/`), `scripts/gen-search-index.mjs` (lessons in search), `scripts/test.mjs` (new tests, locale pages, determinism), `scripts/trust-content.mjs` (`lw_knowledge` on `/storage/`)
- `src/learn-math.js` (S&D detector + zone comparison), `src/learn-figs.js` (S&D and trade-level figures)
- `src/lotwise-guide.js` / `src/lotwise-guide-core.js` / `src/lotwise-guide-i18n.js` (search group "Knowledge", backup category)
- `src/help-data.js` (generated knowledge entries appended)
- `src/learn/learn-app.js` (lexicon → "Full lesson →", link to the knowledge hub)
- `src/calculator/index.html`, `src/brokers/index.html`, `src/trade/index.html`, `src/journal/index.html` (term-chip placeholders + script tags); `src/trade/chart-tools.js` (read-only drawings accessor)
- `src/sitemap.xml`, `src/sw.js` + version strings (v3.3.0), `CHANGELOG.md`, `src/i18n/translation-review.md`
- `.github/workflows/ci.yml` (source link check step, non-blocking for transient errors)
- `tests/browser_test.py` (runs the v3.3.0 section), `tests/browser_v300.py` (nav item count), version assertions

Not touched: `google39e7b221d6f55c40.html`, other repositories, existing lessons/lexicon texts (only a link is added), storage formats of existing keys.
