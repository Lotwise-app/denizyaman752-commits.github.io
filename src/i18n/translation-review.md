# Translation review – uncertain items

Honest flags for human review before shipping ar / es / ru / pt locales.

## v2.2.0 Own currency

| Language | Key / area | Note |
|----------|------------|------|
| all | Notice | de „Umrechnung ist ungefähr; deine Börse rechnet in USDT.“ (as specified); other languages translated from it. |
| all | Gold per gram | de „Gramm Gold (rechnerisch aus XAU/USDT, nicht Juwelier-/Bankpreis)“ (as specified); “jeweller’s/bank price” rendered literally in each language. |
| ar | Digits | Amounts use `ar-u-nu-latn` (Latin digits, Arabic separators) and sit in `<bdi dir="ltr">`; please confirm Latin digits are preferred. |
| tr | “Kurs” | “Kur” used for exchange rate (“Kur mevcut değil”, “Kur güncel değil”). |
| ru | Rate outdated | «Курс устарел»; “USDT ≈ USD” hint reads «Принято USDT ≈ USD». |
| all | Privacy | New section “Exchange rates for My currency” on the privacy page in all 7 languages; the picker itself lives in the “My data” panel. |
| all | Help / tour | New help answer “own-currency”, search entry “My currency (display and input)” and an added tip in calculator tour step 2. |

## v2.1.0 Onboarding, tours, connections, My data

| Language | Key / area | Note |
|----------|------------|------|
| all | Technical terms | Replay, Journal (pt/es “Diário/Diario” in running text), Stop-Loss, Take-Profit, R, CSV, Funding, Open Interest and FVG stay in English with a short explanation where they first appear (help answers, tour steps). |
| de | Labels | „So funktioniert’s“ (tour button), „Meine Daten“, „Auswertungen aus deinen Trades“, „Wochenrückblick“, „Was nehme ich mit?“, „Beispieldaten“, „Erste Schritte“, Stufen „Einsteiger / Fortgeschritten / Profi“, Quelle „Echt / Übung“. |
| tr | Insights / levels | “İşlemlerinizden tespitler” for insights and “Haftalık değerlendirme” for the weekly review; levels “Yeni başlayan / Orta seviye / Profesyonel”. Please confirm “tespitler” reads naturally. |
| ar | RTL | Tour arrows are mirrored (← = next). Numbers, R values, dates and file names stay LTR. “Replay” kept in Latin letters as on the practice page; «بياناتي» for My data, «المراجعة الأسبوعية» for the weekly review. |
| es | Trades | “Observaciones de tus trades” keeps “trades” (common in Spanish trading); alternative “operaciones”. Weekly review “Revisión semanal”, take-away “¿Qué me llevo?”. |
| ru | Weekly review | «Итоги недели» (shorter than «Недельный обзор»); take-away «Какой вывод я делаю?». Level «Профи» is colloquial – alternative «Опытный». |
| pt | Brazilian Portuguese | “Observações dos seus trades”, “Revisão semanal”, “O que eu levo disso?”, “Meus dados”, levels “Iniciante / Intermediário / Pro”. |
| all | Help assistant | 12 new answers (teacher, Pro data, chart tools, Pro calculator, CSV import, tours, My data, sample data, weekly review, insights, search, connections). Button labels inside the answers are taken from the UI strings so they always match the buttons. |
| all | Insights wording | Sentences are descriptive (“avg −1.00 R (4 trades) vs. without +0.99 R (6 trades)”) – please check no language sounds like advice. |

## v2.0.0 Pro area

| Language | Key / area | Note |
|----------|------------|------|
| all | Technical terms | Funding, Open Interest, Long/Short Ratio, Basis, ATR, VWAP, EMA, RSI, MAE/MFE, Take-Profit kept in English (with a plain explanation in each “?” text and in the lexicon). Please check the explanations read naturally. |
| de | Pro page | „Daten gerade nicht verfügbar“ (as specified); annualized = „Aufs Jahr gerechnet“ (plain instead of „annualisiert“); „Long/Short-Verhältnis“, „Liquidationen“. |
| tr | Annualized / basis | “Yıllık karşılığı” for annualized and “Baz (basis)” – please confirm both read naturally for traders. |
| ar | Numbers / RTL | Rates, prices and times stay LTR inside RTL text; “Take-Profit”, “ATR” etc. in Latin letters inside brackets. |
| es/pt | Exchange | es “exchange”, pt “corretora” (consistent with other pages). |
| ru | Long/short | «Соотношение long/short» – Latin script kept on purpose; alternative «лонг/шорт». Annualized = «В пересчёте на год». |
| all | Journal import | Exchange export menu names (e.g. “Trade History”, “Closed P&L”, “Position History”) kept in English because that is how the exchanges label them. |
| all | Homepage card | “For experienced traders: Pro data, chart tools, pro calculator →” in all 7 languages. |

## v1.9.0 Teacher mode

| Language | Key / area | Note |
|----------|------------|------|
| all | Page name | en “For teachers”, de „Für Lehrer“, tr “Eğitmenler için”, ar «للمعلّمين», es “Para profesores”, ru «Для преподавателей», pt “Para professores” (as specified). |
| de | Rule breaks | „Regelverstoß“ / „Verstöße“; „Abgeben“ for hand in; „Trefferquote“ for win rate; „Prüfsumme“ for checksum. |
| tr | Teacher / student | “Eğitmen” (instructor) used instead of “öğretmen” to fit trading schools; please confirm. |
| ar | Checksum | «المجموع الاختباري (Checksum)» – English term kept in brackets. Numbers, IDs and codes stay LTR. |
| es/pt | Exchange | es keeps “exchange”, pt uses “corretora” (as in the practice page). |
| pt | Candle | “Candle” kept (common in Brazilian trading); progress reads “Candle x de N”. |
| ru | Win rate | «Доля прибыльных» (short for table header); alternative «Процент прибыльных сделок». |
| all | Privacy | New section “Teacher mode (tasks and results)” on the privacy page in all 7 languages. |

## v1.8.1 Learn course rewrite

| Language | Key / area | Note |
|----------|------------|------|
| tr/ar/es/ru/pt | All 44 chapters, quizzes, stage tests, lexicon | Now fully translated (no EN fallback). Written in simple language; a native review is still recommended before calling them final. |
| de | Wording | Denglisch removed: “Schlusskurs über/unter” (not “Close jenseits”), “Trend” (not “Trendidee”), “Stops sammeln sich”, “Übungs-Ablauf”, “Dein Ergebnis”, “Kapitel als erledigt markieren”. “Range”, “Swing”, “Order Block”, “Sweep” stay English as technical terms with explanation. |
| all | Inducement | Defined as “small liquidity before the actual zone that is taken first” (de: „kleine Liquidität vor der eigentlichen Zone, die zuerst geholt wird“). |
| ar | Quiz figures | SVGs stay LTR; the fake-support chat text in figure 7 is right-aligned (RTL). |
| es | Expectancy | “esperanza (matemática)”; pt “expectativa”; ru “матожидание”; tr “beklenen değer”. |
| ru | Revenge trading | Rendered as «торговля из мести» – common but informal; alternative «реваншистская торговля». |
| tr | Seed phrase | Kept as “seed ifadesi” (common in Turkish crypto apps) instead of “kurtarma ifadesi”. |
| all | Stage tests | Own question bank per stage (9 questions, ≥3 image questions); no longer copies of the chapter mini-quizzes. |

## v1.8.0 Learn course

| Language | Key / area | Note |
|----------|------------|------|
| tr/ar/es/ru/pt | Stage 1–7 chapter bodies | (Fixed in v1.8.1.) Full EN+DE authored; other langs fell back to EN for many new chapter bodies (spot/futures, indicators, sessions, risk, safety). Prefer native review before calling translations “final”. |
| all | Technical terms | FVG, BOS, CHoCH, Order Block, RSI, MACD, VWAP, ATR, OTE intentionally stay English with local explanations. |
| ar | SVG / charts | Page is RTL; SVG candle diagrams force `direction:ltr` so candles are not mirrored. |
| de | `homeCard` / `learnCourseCard` | “Trading lernen – Kurs für Anfänger →” is the product phrasing for the homepage card. |
| all | Stage tests | Question banks reuse chapter mini-quiz copy; pass threshold 80% is UI copy only. |

| Language | Key | Original (DE or EN) | Translation | Back-to-DE | Reason |
|----------|-----|---------------------|-------------|------------|--------|
| all | `title` vs `helpTitle` | EN Help: "Help" / Markets: "Markets today" | `title` = markets headline; `helpTitle` = help panel | — | Single flat `common.json` cannot hold two different `title` values; integrator should map `helpTitle` → help widget `title`. |
| ar | `safetyNoSignals` | "No signals, no investment advice" | لا إشارات ولا نصائح استثمارية | Keine Signale, keine Anlageberatung | "نصائح استثمارية" is broad; may need stricter wording matching DE *Anlageberatung* (regulated term). |
| ar | `disclaimer` / markets | "investment advice" | نصائح استثمارية | Anlageberatung | Same legal nuance; MSA financial sites often keep English disclaimer phrases. |
| es | `navJournal` | "Journal" (product) | Diario | Journal / Tagebuch | *Diario* is clear but loses the EN trading-journal brand; DE keeps "Journal". |
| es | `journal-why` (help) | "review weekly" | revisa semanalmente | wöchentlich reviewen | *Review* as trading habit vs *revisar* (check); tone for psychology section. |
| ru | `liveSession` | "Live" | В эфире | Live | FX session label vs broadcast "on air"; EN/DE use literal "Live". |
| ru | `paper-vs-real` (help) | "paper-trading simulator" | симулятор бумажной торговли | Paper-Trading-Simulator | Glossary keeps EN *Paper trading* on product; RU full translation may feel non-native to crypto UI. |
| pt | `refuse` (help) | "trading recommendations or signals" | recomendações nem sinais de trading | Trading-Empfehlungen oder Signale | Brazilian consumer law may prefer "recomendação de investimento"; not legal-reviewed. |
| pt | `min-notional` (help) | "min notional" | notional mín. | Min.-Notional | *Notional* often kept EN on Binance pt-BR; gloss vs localize. |
| ar | `stop-placement` (help) | "proves your idea wrong" | ينفي فكرتك | widerlegt deine Idee | Psychology/invalidation idiom; literal vs trader jargon *invalidation*. |
| es | `risk-reward` (help) | "break even" (implicit) | punto de equilibrio | Break-even | Lesson uses EN *break even*; LatAm traders also say *breakeven* EN. |
| ar | `replay-practice` (help) | "not after one lucky win" | لا بعد ربح محظوظ واحد | nicht nach einem Glückstreffer | *Glückstreffer* nuance (luck vs skill bias); Arabic may sound harsher. |
| ru | `what-is-lotwise` (help) | "open-source learning tool" | инструмент с открытым кодом | Open-Source-Lernwerkzeug | *Learning tool* vs *educational* — avoids *investment advice* wording but softer than DE. |
| ar | `calc.l5p` / `l2p` | "proves your idea wrong" | يثبت خطأ فكرتك / ينفي فكرتك (help) | widerlegt deine Idee | Invalidation idiom; not standard SMC *invalidation* term in MSA. |
| ar | `journal.chkSlLiq` | "SL behind liquidity" | SL خلف السيولة | SL hinter Liquidität | Kept *SL* EN; "سيولة" is generic liquidity, not liquidity pool level. |
| es | `calc.tabBe` / `resBe` | "Break-even" | Break-even / punto de equilibrio mix | Break-even | LatAm often keeps EN *break-even* on futures UIs; `resBe` localized. |
| es | `trade.market` | "Market" (order type) | Mercado | Market | Order-type label vs noun *market*; Binance ES often keeps *Market*. |
| ru | `trade.live` / `stLive` | "Live" | Live | Live | Matches exchange UI; not localized to *в реальном времени*. |
| ru | `calc.tp` | "Take-Profit" | Take-Profit | Take-Profit | Glossary has EN for RU; consistent with Binance RU UI mix. |
| pt | `journal.gDisclaimer` | "no investment advice" | sem assessoria de investimento | keine Anlageberatung | CVM-style wording assumed; not legal-reviewed. |
| pt | `calc.minNotional` | "Min. order value" | Valor mín. de ordem | Min.-Orderwert | *Notional* concept omitted; aligns with glossary note on pt-BR. |
| all | `journal.setup*` | SMC pattern names | Sweep → CHoCH → Retest, BOS, FVG… kept EN | EN | Intentional: community terms; no official ar/es/ru/pt gloss from exchanges. |
| all | `calc.l6p` | maintenance in formula | صيانة / mantenimiento / maintenance / manutenção | Wartungsmargin | Simplified *maintenance* vs full *maintenance margin rate* label. |
| ar | `trade.uncertainTip` | "worse case was taken" | أسوأ الحالتين | schlechterer Fall | Same-candle SL/TP ambiguity wording; not exchange-specific fill rule text. |