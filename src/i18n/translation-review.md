# Translation review – uncertain items

Honest flags for human review before shipping ar / es / ru / pt locales.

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