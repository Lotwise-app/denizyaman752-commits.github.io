#!/usr/bin/env node
/**
 * Completes stages 4–7 + lexicon + stage tests; writes course-data.js
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  UI,
  STAGES,
  CHAPTERS,
  LANGS,
  add,
  simpleCh,
  OUT,
} from "./gen-learn-course.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========== STAGE 4 (v1.7 mapped) ==========
const S4 = [
  ["4.1", "swings", "Swings HH / HL / LH / LL", {
    en: {
      lead: "A swing marks a local extreme; labels compare successive highs and lows.",
      body: "A swing high is a candle whose High is strictly higher than the Highs of the two candles left and right; swing low uses Lows the same way. Confirmation needs two bars after the pivot. Uptrend ≈ HH+HL; downtrend ≈ LH+LL; sideways ≈ neither clean pattern.",
      takeaway: "Swings need 2/2 confirmation; name the last two highs and lows before talking trend.",
      mistake: "Calling every zig-zag a swing or a trend from one higher high alone.",
      longLbl: "Uptrend HH+HL",
      shortLbl: "Downtrend LH+LL",
      qs: [
        ["Swing high confirmation needs?", ["1 left/right", "2 left and 2 right", "5 left only"], 1, "High must beat two left and two right."],
        ["HH + HL describes?", ["Uptrend idea", "Only a Doji", "Funding"], 0, "Higher highs and higher lows."],
      ],
    },
    de: {
      title: "Swings HH / HL / LH / LL",
      lead: "Ein Swing markiert ein lokales Extrem; Labels vergleichen aufeinanderfolgende Hochs und Tiefs.",
      body: "Swing High: High streng höher als zwei links und zwei rechts; Swing Low analog mit Lows. Bestätigung braucht zwei Kerzen nach dem Pivot. Aufwärtstrend ≈ HH+HL; Abwärtstrend ≈ LH+LL; Seitwärts ≈ keines von beidem klar.",
      takeaway: "Swings brauchen 2/2; nenne die letzten zwei Hochs und Tiefs vor dem Trend-Talk.",
      mistake: "Jeden Zacken als Swing oder Trend aus einem höheren High allein.",
      longLbl: "Aufwärtstrend HH+HL",
      shortLbl: "Abwärtstrend LH+LL",
      qs: [
        ["Swing High braucht?", ["1 links/rechts", "2 links und 2 rechts", "Nur 5 links"], 1, "High muss zwei links und zwei rechts schlagen."],
        ["HH + HL beschreibt?", ["Aufwärtstrend-Idee", "Nur einen Doji", "Funding"], 0, "Höhere Hochs und höhere Tiefs."],
      ],
    },
  }],
  ["4.2", "bos", "BOS – Break of Structure", {
    en: {
      lead: "BOS means the trend idea continues – but only on a Close.",
      body: "In an uptrend, BOS is a candle Close beyond the last swing high. In a downtrend, Close beyond the last swing low. A wick alone through the level is NOT BOS. BOS is a continuation reading, not a trade signal.",
      takeaway: "Close beyond the last swing in trend direction = BOS.",
      mistake: "Treating a wick poke as BOS.",
      longLbl: "BOS up (close)",
      shortLbl: "BOS down (close)",
      qs: [
        ["What confirms BOS?", ["Wick beyond the swing", "Close beyond the last swing", "Any touch"], 1, "Only a Close beyond the swing counts."],
        ["BOS is?", ["A buy/sell order", "A continuation reading – not a signal", "Always TP"], 1, "Concept for reading, not advice."],
      ],
    },
    de: {
      title: "BOS – Break of Structure",
      lead: "BOS heißt: Trendidee setzt sich fort – aber nur per Close.",
      body: "Im Aufwärtstrend: Close jenseits des letzten Swing High. Im Abwärtstrend: Close jenseits des letzten Swing Low. Ein Docht allein ist KEIN BOS. BOS ist Fortsetzungs-Lesart, kein Trade-Signal.",
      takeaway: "Close jenseits des letzten Swings in Trendrichtung = BOS.",
      mistake: "Docht-Stich als BOS werten.",
      longLbl: "BOS up (Close)",
      shortLbl: "BOS down (Close)",
      qs: [
        ["Was bestätigt BOS?", ["Docht jenseits", "Close jenseits des letzten Swings", "Jede Berührung"], 1, "Nur der Close zählt."],
        ["BOS ist?", ["Kauf-/Verkaufsorder", "Fortsetzungs-Lesart – kein Signal", "Immer TP"], 1, "Konzept zum Lesen, keine Empfehlung."],
      ],
    },
  }],
  ["4.3", "choch", "CHoCH – Change of Character", {
    en: {
      lead: "CHoCH is the first Close against the prior trend idea.",
      body: "In an uptrend, first Close below the last HL (or last swing low if no HL yet) is CHoCH down. In a downtrend, first Close above the last LH is CHoCH up. It is an early warning of possible reverse – not confirmation and not a signal.",
      takeaway: "CHoCH = first opposing close; warning, not confirmation.",
      mistake: "Treating CHoCH as a guaranteed reversal entry.",
      longLbl: "CHoCH up",
      shortLbl: "CHoCH down",
      qs: [
        ["CHoCH in an uptrend is often?", ["Close below last HL", "Wick above HH", "Funding flip"], 0, "First close against the uptrend idea."],
        ["CHoCH means?", ["Confirmed reverse always", "Early warning – not confirmation", "Free leverage"], 1, "Warning only."],
      ],
    },
    de: {
      title: "CHoCH – Change of Character",
      lead: "CHoCH ist der erste Close gegen die bisherige Trendidee.",
      body: "Im Aufwärtstrend: erster Close unter dem letzten HL (oder letzten Swing Low). Im Abwärtstrend: erster Close über dem letzten LH. Früher Hinweis auf mögliche Umkehr – keine Bestätigung und kein Signal.",
      takeaway: "CHoCH = erster Gegen-Close; Warnung, keine Bestätigung.",
      mistake: "CHoCH als garantierten Reversal-Entry behandeln.",
      longLbl: "CHoCH up",
      shortLbl: "CHoCH down",
      qs: [
        ["CHoCH im Aufwärtstrend oft?", ["Close unter letztem HL", "Docht über HH", "Funding-Flip"], 0, "Erster Close gegen die Up-Idee."],
        ["CHoCH heißt?", ["Immer bestätigte Umkehr", "Frühe Warnung – keine Bestätigung", "Gratis-Hebel"], 1, "Nur Warnung."],
      ],
    },
  }],
  ["4.4", "liq", "Liquidity, sweep, inducement", {
    en: {
      lead: "Liquidity pools beyond equal highs/lows; a sweep takes it and closes back.",
      body: "Stops often cluster beyond obvious swing highs/lows and equal highs/lows. A sweep is a wick beyond that pool with close back inside. Inducement is a shallow move that invites breakout traders before a larger opposite move. All are chart readings – not orders to copy.",
      takeaway: "Sweep = wick beyond liquidity + close back; not a signal by itself.",
      mistake: "Calling every wick a sweep without the liquidity context.",
      longLbl: "Sweep lows",
      shortLbl: "Sweep highs",
      qs: [
        ["A sweep typically has?", ["Wick beyond liquidity and close back inside", "Only a Doji body", "Zero volume always"], 0, "Wick out, close back."],
        ["Inducement here means?", ["A shallow lure before a larger opposite move", "Guaranteed profit", "API key"], 0, "Shallow invite, then opposite move – still not a signal."],
      ],
    },
    de: {
      title: "Liquidität, Sweep, Inducement",
      lead: "Liquidität jenseits Equal Highs/Lows; Sweep nimmt sie und schließt zurück.",
      body: "Stops cluster oft jenseits offensichtlicher Swing Highs/Lows und Equal Highs/Lows. Sweep = Docht darüber/darunter mit Close zurück. Inducement = flache Bewegung, die Breakout-Trader anlockt, bevor eine größere Gegenbewegung kommt. Alles Chart-Lesarten – keine Orders zum Kopieren.",
      takeaway: "Sweep = Docht jenseits Liquidität + Close zurück; allein kein Signal.",
      mistake: "Jeden Docht ohne Liquiditäts-Kontext Sweep nennen.",
      longLbl: "Sweep Tiefs",
      shortLbl: "Sweep Hochs",
      qs: [
        ["Ein Sweep hat typisch?", ["Docht jenseits Liquidität und Close zurück", "Nur Doji-Körper", "Immer Volumen null"], 0, "Docht raus, Close zurück."],
        ["Inducement hier heißt?", ["Flacher Köder vor größerer Gegenbewegung", "Garantierter Profit", "API-Key"], 0, "Flache Einladung, dann Gegenbewegung – weiterhin kein Signal."],
      ],
    },
  }],
  ["4.5", "disp", "Displacement & imbalance", {
    en: {
      lead: "Displacement is a strong impulsive push; imbalance is the inefficiency left behind.",
      body: "A displacement candle (or short run) covers ground quickly with decisive closes. The inefficiency left is often discussed as imbalance and may appear as an FVG. Retests of that area are common study points – they do not guarantee a bounce.",
      takeaway: "Displacement leaves imbalance; retest ≠ guaranteed reaction.",
      mistake: "Assuming every large candle is institutional ‘intent’ you must trade.",
      longLbl: "Bull displacement",
      shortLbl: "Bear displacement",
      qs: [
        ["Displacement is?", ["A strong impulsive push", "A maker fee", "A spot airdrop"], 0, "Fast impulsive movement."],
        ["Imbalance often relates to?", ["FVG-style inefficiency", "2FA", "Language packs"], 0, "Gap/inefficiency after impulse."],
      ],
    },
    de: {
      title: "Displacement & Imbalance",
      lead: "Displacement ist ein starker Impuls; Imbalance die zurückgelassene Ineffizienz.",
      body: "Eine Displacement-Kerze (oder kurze Serie) legt schnell Strecke mit entscheidenden Closes zurück. Die Ineffizienz wird oft als Imbalance diskutiert und kann als FVG erscheinen. Retests sind übliche Lernpunkte – kein garantierter Bounce.",
      takeaway: "Displacement hinterlässt Imbalance; Retest ≠ garantierte Reaktion.",
      mistake: "Jede große Kerze als institutionelle ‚Absicht‘ handeln müssen.",
      longLbl: "Bullisches Displacement",
      shortLbl: "Bärisches Displacement",
      qs: [
        ["Displacement ist?", ["Starker Impuls-Schub", "Maker-Fee", "Spot-Airdrop"], 0, "Schnelle impulsive Bewegung."],
        ["Imbalance oft bezogen auf?", ["FVG-artige Ineffizienz", "2FA", "Sprachpakete"], 0, "Lücke/Ineffizienz nach Impuls."],
      ],
    },
  }],
  ["4.6", "fvg", "FVG – Fair Value Gap", {
    en: {
      lead: "FVG is a 3-candle imbalance.",
      body: "Bull FVG: High(c1) < Low(c3); zone from High(c1) to Low(c3). Bear FVG: Low(c1) > High(c3); zone from High(c3) to Low(c1). Candle 2 is the impulse. Price often retests or fills the gap; filled means the entire zone was traversed. Not a signal.",
      takeaway: "FVG is a 3-candle gap; filled = whole zone traded through.",
      mistake: "Calling every small space an FVG without the 3-candle rule.",
      longLbl: "Bull FVG",
      shortLbl: "Bear FVG",
      qs: [
        ["Bull FVG needs?", ["High(c1) < Low(c3)", "Open = Close", "Only volume"], 0, "Gap between c1 high and c3 low."],
        ["When is an FVG filled?", ["Entire zone traversed", "One wick touch only always", "Never"], 0, "Whole zone traded through."],
      ],
    },
    de: {
      title: "FVG – Fair Value Gap",
      lead: "FVG ist eine 3-Kerzen-Imbalance.",
      body: "Bullisches FVG: High(c1) < Low(c3); Zone High(c1)→Low(c3). Bärisches FVG: Low(c1) > High(c3); Zone High(c3)→Low(c1). Kerze 2 ist der Impuls. Preis testet oft erneut oder füllt; gefüllt = gesamte Zone durchlaufen. Kein Signal.",
      takeaway: "FVG ist eine 3-Kerzen-Lücke; gefüllt = ganze Zone gehandelt.",
      mistake: "Jeden kleinen Abstand ohne 3-Kerzen-Regel FVG nennen.",
      longLbl: "Bullisches FVG",
      shortLbl: "Bärisches FVG",
      qs: [
        ["Bullisches FVG braucht?", ["High(c1) < Low(c3)", "Open = Close", "Nur Volumen"], 0, "Lücke zwischen High(c1) und Low(c3)."],
        ["Wann ist ein FVG gefüllt?", ["Gesamte Zone durchlaufen", "Immer nur ein Docht-Touch", "Nie"], 0, "Ganze Zone gehandelt."],
      ],
    },
  }],
  ["4.7", "ob", "Order Block", {
    en: {
      lead: "Last opposite-color candle before displacement that leads to BOS.",
      body: "Bullish Order Block: last bearish candle before a bullish displacement with BOS. Bearish OB: last bullish candle before bearish displacement with BOS. Zone = High–Low of that candle (body-only is a common variant). Mitigation = price returning into the zone. Invalid when a later Close trades beyond the zone. A Breaker is an OB that failed and then flipped role. Mistake: every red candle is not an OB.",
      takeaway: "OB = last opposite candle before displacement+BOS; invalid on close beyond.",
      mistake: "Labeling every opposite candle an Order Block without displacement and BOS.",
      longLbl: "Bullish OB",
      shortLbl: "Bearish OB",
      qs: [
        ["Bullish OB is typically?", ["Last bearish candle before bullish displacement+BOS", "Any green Doji", "The funding candle"], 0, "Last opposite before impulse+BOS."],
        ["OB invalid when?", ["Close beyond the zone", "Any wick touch", "RSI=50"], 0, "Close beyond High–Low zone invalidates."],
      ],
    },
    de: {
      title: "Order Block",
      lead: "Letzte Gegenfarben-Kerze vor Displacement mit BOS.",
      body: "Bullischer Order Block: letzte bärische Kerze vor bullischem Displacement mit BOS. Bärischer OB: letzte bullische Kerze vor bärischem Displacement mit BOS. Zone = High–Low (Body-only Variante üblich). Mitigation = Preis kehrt in die Zone. Ungültig bei späterem Close jenseits der Zone. Breaker = gescheiterter OB mit Rollenwechsel. Fehler: nicht jede rote Kerze ist ein OB.",
      takeaway: "OB = letzte Gegenkerze vor Displacement+BOS; ungültig bei Close jenseits.",
      mistake: "Jede Gegenkerze ohne Displacement und BOS als Order Block labeln.",
      longLbl: "Bullischer OB",
      shortLbl: "Bärischer OB",
      qs: [
        ["Bullischer OB typisch?", ["Letzte bärische Kerze vor bullischem Displacement+BOS", "Jeder grüne Doji", "Die Funding-Kerze"], 0, "Letzte Gegenkerze vor Impuls+BOS."],
        ["OB ungültig wenn?", ["Close jenseits der Zone", "Jeder Docht-Touch", "RSI=50"], 0, "Close jenseits High–Low macht ungültig."],
      ],
    },
  }],
  ["4.8", "pd", "Premium / Discount, Fib, OTE", {
    en: {
      lead: "In a swing range, above 50% is Premium; below is Discount. OTE often cites 62–79%.",
      body: "Map swing low → swing high. Midpoint (~50%) splits Discount (below) and Premium (above) for that range. Fibonacci retracements are a common ruler; OTE (optimal trade entry) talk often points at the 62–79% region as a study zone – not a guaranteed entry and not advice.",
      takeaway: "Premium/Discount are range labels; Fib/OTE are rulers – not signals.",
      mistake: "Buying every OTE touch because a screenshot said so.",
      longLbl: "Discount zone",
      shortLbl: "Premium zone",
      qs: [
        ["Below 50% of swing range is often called?", ["Discount", "Premium", "Funding"], 0, "Below mid = discount for that range."],
        ["OTE talk often cites?", ["62–79%", "0–1% only", "Exactly 50.000%"], 0, "62–79% is a common OTE discussion band."],
      ],
    },
    de: {
      title: "Premium / Discount, Fib, OTE",
      lead: "In einer Swing-Range ist über 50% Premium; darunter Discount. OTE nennt oft 62–79%.",
      body: "Swing Low → Swing High kartieren. Mitte (~50%) teilt Discount (darunter) und Premium (darüber). Fibonacci-Retracements sind ein übliches Lineal; OTE-Diskussion zeigt oft 62–79% als Lernzone – kein garantierter Entry und keine Empfehlung.",
      takeaway: "Premium/Discount sind Range-Labels; Fib/OTE sind Lineale – keine Signale.",
      mistake: "Jeden OTE-Touch kaufen, weil ein Screenshot das sagte.",
      longLbl: "Discount-Zone",
      shortLbl: "Premium-Zone",
      qs: [
        ["Unter 50% der Swing-Range oft?", ["Discount", "Premium", "Funding"], 0, "Unter der Mitte = Discount."],
        ["OTE-Talk nennt oft?", ["62–79%", "Nur 0–1%", "Genau 50,000%"], 0, "62–79% ist eine übliche OTE-Diskussionszone."],
      ],
    },
  }],
  ["4.9", "flow", "Study flow Long + Short", {
    en: {
      lead: "A practice path – frequently fails; use it to train process, not to copy trades.",
      body: "Long study path: Sweep of lows → CHoCH up → Retest of FVG/Order Block → place a stop under the sweep low → size with the calculator. Short is the mirror: Sweep highs → CHoCH down → retest → stop above the sweep high. This flow frequently fails; practice process only.",
      takeaway: "Flow is a rehearsal checklist – not a signal service.",
      mistake: "Skipping the stop and size steps because the story ‘looked clean’.",
      longLbl: "Long study flow",
      shortLbl: "Short study flow",
      calc: true,
      qs: [
        ["After a long-path sweep of lows, study often watches?", ["CHoCH up then retest", "Delete the stop", "Max leverage"], 0, "Sweep → CHoCH → retest is the study path."],
        ["This flow is?", ["Guaranteed profit", "A practice checklist that often fails", "Exchange law"], 1, "Process practice only."],
      ],
    },
    de: {
      title: "Lernfluss Long + Short",
      lead: "Ein Übungspfad – scheitert oft; zum Prozess trainieren, nicht Trades kopieren.",
      body: "Long-Lernpfad: Sweep der Tiefs → CHoCH up → Retest von FVG/Order Block → Stop unter Sweep-Tief → Size mit Rechner. Short spiegelbildlich: Sweep Hochs → CHoCH down → Retest → Stop über Sweep-Hoch. Dieser Fluss scheitert häufig; nur Prozess üben.",
      takeaway: "Fluss ist eine Proben-Checkliste – kein Signal-Dienst.",
      mistake: "Stop und Size überspringen, weil die Story ‚sauber aussah‘.",
      longLbl: "Long-Lernfluss",
      shortLbl: "Short-Lernfluss",
      calc: true,
      qs: [
        ["Nach Long-Pfad Sweep der Tiefs oft?", ["CHoCH up dann Retest", "Stop löschen", "Max Hebel"], 0, "Sweep → CHoCH → Retest."],
        ["Dieser Fluss ist?", ["Garantierter Profit", "Übungs-Checkliste, die oft scheitert", "Börsengesetz"], 1, "Nur Prozess-Übung."],
      ],
    },
  }],
];
for (const row of S4) add(simpleCh(...row));

// ========== STAGE 5 ==========
const S5 = [
  ["5.1", "sessions", "Trading sessions", {
    en: {
      lead: "Asia, London, New York overlap – liquidity and ranges differ.",
      body: "Crypto trades 24/7, but activity often clusters around Asia, London and New York hours. Overlaps can show more participation. Session labels are context for volatility – not a clock-based buy/sell rule.",
      takeaway: "Sessions shape participation; they are not timed signals.",
      mistake: "Only trading a session name because a thread said it ‘always works’.",
      longLbl: "London open",
      shortLbl: "Quiet hours",
      practice: false,
      qs: [
        ["Session overlap often means?", ["More participation potential", "Guaranteed profit", "No spreads"], 0, "More activity possible – not a signal."],
        ["Crypto markets?", ["Only Mon–Fri", "24/7 with uneven activity", "Only NYSE hours"], 1, "Always open, activity uneven."],
      ],
    },
    de: {
      title: "Handels-Sessions",
      lead: "Asien, London, New York Overlap – Liquidität und Ranges unterscheiden sich.",
      body: "Krypto handelt 24/7, Aktivität clustert oft um Asien-, London- und New-York-Stunden. Overlaps können mehr Teilnahme zeigen. Session-Labels sind Volatilitäts-Kontext – keine Uhrzeit-Kaufregel.",
      takeaway: "Sessions formen Teilnahme; keine zeitgesteuerten Signale.",
      mistake: "Nur eine Session handeln, weil ein Thread sagte, sie ‚funktioniere immer‘.",
      longLbl: "London Open",
      shortLbl: "Ruhige Stunden",
      practice: false,
      qs: [
        ["Session-Overlap heißt oft?", ["Mehr Teilnahme möglich", "Garantierter Profit", "Keine Spreads"], 0, "Mehr Aktivität möglich – kein Signal."],
        ["Krypto-Märkte?", ["Nur Mo–Fr", "24/7 mit ungleicher Aktivität", "Nur NYSE-Zeiten"], 1, "Immer offen, Aktivität ungleich."],
      ],
    },
  }],
  ["5.2", "events", "Economic events", {
    en: {
      lead: "High-impact releases can widen spreads and whip prices.",
      body: "CPI, NFP, central-bank decisions and similar events can spike volatility. Spreads may widen and stops can slip. Lotwise Markets today lists calendar facts – information only. Events are not trade instructions.",
      takeaway: "Know the calendar; volatility ≠ a signal to enter.",
      mistake: "Gambling size into an unknown release ‘for the move’.",
      longLbl: "Pre-event calm",
      shortLbl: "Post-release whip",
      practice: false,
      qs: [
        ["Around high-impact news, expect?", ["Possibly wider spreads / slippage", "Free fills always", "No volatility"], 0, "Liquidity can thin and whip."],
        ["Calendar facts are?", ["Orders to buy", "Information only", "API secrets"], 1, "Facts ≠ instructions."],
      ],
    },
    de: {
      title: "Wirtschaftsereignisse",
      lead: "High-Impact-Releases können Spreads weiten und Preise peitschen.",
      body: "CPI, NFP, Notenbank-Entscheidungen u.ä. können Volatilität spiken. Spreads weiten, Stops rutschen. Lotwise Markt heute listet Kalender-Fakten – nur Information. Events sind keine Trade-Anweisungen.",
      takeaway: "Kalender kennen; Volatilität ≠ Entry-Signal.",
      mistake: "Größe in unbekannten Release ‚für den Move‘ zocken.",
      longLbl: "Ruhe vor Event",
      shortLbl: "Peitsche nach Release",
      practice: false,
      qs: [
        ["Um High-Impact-News erwarten?", ["Evtl. weitere Spreads / Slippage", "Immer Gratis-Fills", "Keine Volatilität"], 0, "Liquidität kann dünn werden."],
        ["Kalender-Fakten sind?", ["Kauforders", "Nur Information", "API-Geheimnisse"], 1, "Fakten ≠ Anweisungen."],
      ],
    },
  }],
  ["5.3", "btcCorr", "BTC correlation", {
    en: {
      lead: "Many alts often move with BTC – correlation changes over time.",
      body: "Altcoins frequently share risk-on/off waves with BTC, but correlation is not stable at 1.0. A quiet BTC day can still see idiosyncratic moves. Treat BTC as context for crypto risk, not a copy-trade trigger.",
      takeaway: "BTC is often context for alts – correlation is imperfect.",
      mistake: "Assuming every alt must mirror BTC tick-for-tick.",
      longLbl: "Alts with BTC",
      shortLbl: "Idiosyncratic move",
      practice: false,
      qs: [
        ["BTC–alt correlation is?", ["Always exactly 1.0", "Often present but imperfect", "Illegal"], 1, "Often linked, never perfect."],
        ["Use BTC mainly as?", ["Context for crypto risk", "A mandatory mirror trade", "2FA"], 0, "Context, not copy orders."],
      ],
    },
    de: {
      title: "BTC-Korrelation",
      lead: "Viele Alts bewegen sich oft mit BTC – Korrelation ändert sich.",
      body: "Altcoins teilen häufig Risk-on/off-Wellen mit BTC, aber Korrelation ist nicht stabil 1,0. Ein ruhiger BTC-Tag kann dennoch idiosynkratische Moves sehen. BTC als Kontext für Krypto-Risiko, nicht als Copy-Trade-Trigger.",
      takeaway: "BTC oft Kontext für Alts – Korrelation unperfekt.",
      mistake: "Annehmen, jeder Alt müsse BTC Tick für Tick spiegeln.",
      longLbl: "Alts mit BTC",
      shortLbl: "Idiosynkratischer Move",
      practice: false,
      qs: [
        ["BTC–Alt-Korrelation ist?", ["Immer genau 1,0", "Oft da, aber unperfekt", "Illegal"], 1, "Oft verknüpft, nie perfekt."],
        ["BTC vor allem als?", ["Kontext für Krypto-Risiko", "Pflicht-Spiegeltrade", "2FA"], 0, "Kontext, keine Copy-Orders."],
      ],
    },
  }],
  ["5.4", "metals", "Gold & silver context", {
    en: {
      lead: "Gold and silver have their own sessions and drivers.",
      body: "XAU/XAG react to rates expectations, USD strength and risk sentiment as well as their own flows. Lotwise Markets today shows session highs/lows as facts. Metals context is education – not a metals trading signal.",
      takeaway: "Metals have distinct drivers; facts ≠ signals.",
      mistake: "Forcing crypto SMC labels onto metals without learning their sessions.",
      longLbl: "XAU session",
      shortLbl: "XAG move",
      practice: false,
      qs: [
        ["Gold often sensitive to?", ["Rates / USD / risk sentiment", "Only meme volume", "CSV exports"], 0, "Macro drivers matter for XAU."],
        ["Markets today metals data is?", ["A buy call", "Factual context", "Guaranteed TP"], 1, "Information only."],
      ],
    },
    de: {
      title: "Gold & Silber Kontext",
      lead: "Gold und Silber haben eigene Sessions und Treiber.",
      body: "XAU/XAG reagieren auf Zinserwartungen, USD-Stärke und Risk Sentiment sowie eigene Flows. Lotwise Markt heute zeigt Session-Hoch/Tief als Fakten. Metall-Kontext ist Bildung – kein Metall-Trading-Signal.",
      takeaway: "Metalle haben eigene Treiber; Fakten ≠ Signale.",
      mistake: "Krypto-SMC-Labels auf Metalle zwingen ohne deren Sessions.",
      longLbl: "XAU-Session",
      shortLbl: "XAG-Move",
      practice: false,
      qs: [
        ["Gold oft sensitiv auf?", ["Zinsen / USD / Risk Sentiment", "Nur Meme-Volumen", "CSV-Exports"], 0, "Makro-Treiber zählen für XAU."],
        ["Markt-heute Metalldaten sind?", ["Kaufaufruf", "Faktischer Kontext", "Garantiertes TP"], 1, "Nur Information."],
      ],
    },
  }],
];
for (const row of S5) add(simpleCh(...row));

// ========== STAGE 6 ==========
const S6 = [
  ["6.1", "rr", "Risk & R:R", {
    en: {
      lead: "Define risk first; R:R compares target distance to risk distance.",
      body: "Risk per trade is the money lost if the stop is hit (plus fees/slippage). Reward-to-risk (R:R) compares target distance to risk distance. Size positions from that risk, not from hope. For how win rate and average win/loss combine into expectancy – and a worked formula example – see chapter 6.2. Numbers educate; they do not promise profit.",
      takeaway: "Size from risk; R:R is distance math – expectancy is covered in 6.2.",
      mistake: "Chasing high R:R screenshots without a fixed risk per trade.",
      longLbl: "1R risk",
      shortLbl: "R-multiple",
      calc: true,
      qs: [
        ["Risk per trade is mainly?", ["Loss if stop hit (+ costs)", "Account leverage only", "Twitter likes"], 0, "Stop distance × size (+ costs)."],
        ["R:R compares?", ["Target distance to risk distance", "Leverage to funding", "Followers to likes"], 0, "Reward distance vs risk distance."],
      ],
    },
    de: {
      title: "Risiko & R:R",
      lead: "Zuerst Risiko definieren; R:R vergleicht Ziel- mit Risikoabstand.",
      body: "Risiko pro Trade ist der Verlust beim Stop (plus Fees/Slippage). R:R vergleicht Ziel- mit Risikoabstand. Positionen aus diesem Risiko sizen, nicht aus Hoffnung. Wie Trefferquote und durchschnittlicher Gewinn/Verlust zur Expectancy werden – inkl. Rechenbeispiel – steht in Kapitel 6.2. Zahlen bilden; sie versprechen keinen Profit.",
      takeaway: "Size aus Risiko; R:R ist Abstands-Mathe – Expectancy folgt in 6.2.",
      mistake: "Hohe R:R-Screenshots jagen ohne festes Risiko pro Trade.",
      longLbl: "1R Risiko",
      shortLbl: "R-Multiple",
      calc: true,
      qs: [
        ["Risiko pro Trade vor allem?", ["Verlust bei Stop (+ Kosten)", "Nur Konto-Hebel", "Twitter-Likes"], 0, "Stop-Abstand × Size (+ Kosten)."],
        ["R:R vergleicht?", ["Zielabstand mit Risikoabstand", "Hebel mit Funding", "Follower mit Likes"], 0, "Reward- vs Risikoabstand."],
      ],
    },
  }],
  ["6.2", "expectancy", "Expectancy", {
    en: {
      lead: "Expectancy is the average R you expect per trade from win rate and average win/loss.",
      body: "A simple form: Expectancy (R) = (Win% × AvgWinR) − (Loss% × AvgLossR). Example: 40% wins at +2R and 60% losses at −1R → E = (0.40 × 2) − (0.60 × 1) = 0.80 − 0.60 = +0.20R per trade. A positive expectancy process can still have long losing streaks. Fees and slippage shrink real expectancy. Numbers educate; they do not promise profit.",
      takeaway: "E = (Win% × AvgWin) − (Loss% × AvgLoss); +EV still allows streaks – no profit promise.",
      mistake: "Treating a short lucky sample as proven positive expectancy.",
      longLbl: "+EV sample",
      shortLbl: "Streak reality",
      practice: false,
      qs: [
        ["With 40% wins at +2R and 60% losses at −1R, E is?", ["+0.20R", "+2R", "Always zero"], 0, "(0.4×2)−(0.6×1)=+0.20R."],
        ["Positive expectancy means?", ["You never lose", "Average outcome can be >0 while streaks still happen", "Fees disappear"], 1, "Streaks happen even with +EV process."],
      ],
    },
    de: {
      title: "Expectancy",
      lead: "Expectancy ist das erwartete durchschnittliche R pro Trade aus Trefferquote und Ø Gewinn/Verlust.",
      body: "Einfache Form: Expectancy (R) = (Win% × ØWinR) − (Loss% × ØLossR). Beispiel: 40% Wins bei +2R und 60% Losses bei −1R → E = (0,40 × 2) − (0,60 × 1) = 0,80 − 0,60 = +0,20R pro Trade. Ein Prozess mit positiver Expectancy kann lange Verlustserien haben. Fees und Slippage schrumpfen die reale Expectancy. Zahlen bilden; sie versprechen keinen Profit.",
      takeaway: "E = (Win% × ØWin) − (Loss% × ØLoss); +EV erlaubt trotzdem Serien – kein Profitversprechen.",
      mistake: "Eine kurze Glücksphase als bewiesene positive Expectancy verkaufen.",
      longLbl: "+EV-Beispiel",
      shortLbl: "Serien-Realität",
      practice: false,
      qs: [
        ["Bei 40% Wins +2R und 60% Losses −1R ist E?", ["+0,20R", "+2R", "Immer null"], 0, "(0,4×2)−(0,6×1)=+0,20R."],
        ["Positive Expectancy heißt?", ["Du verlierst nie", "Ø-Ergebnis kann >0 sein, Serien trotzdem möglich", "Fees verschwinden"], 1, "Serien gibt es auch bei +EV."],
      ],
    },
  }],
  ["6.3", "limits", "Personal limits", {
    en: {
      lead: "Daily loss limits and max trades protect you from tilt.",
      body: "Write a max loss per day/week and a max number of trades. When the limit hits, stop – practice is over. Limits are personal risk controls, not performance targets.",
      takeaway: "Pre-commit to loss and trade-count limits.",
      mistake: "Raising the limit mid-day to ‘win it back’.",
      longLbl: "Limit hit → stop",
      shortLbl: "Tilt spiral",
      practice: false,
      qs: [
        ["When a daily loss limit hits?", ["Stop trading for the day", "Double size", "Disable 2FA"], 0, "Stop means stop."],
        ["Limits are?", ["Personal risk controls", "Profit guarantees", "Exchange bonuses"], 0, "Controls, not targets."],
      ],
    },
    de: {
      title: "Persönliche Limits",
      lead: "Tagesverlust-Limits und Max-Trades schützen vor Tilt.",
      body: "Schreibe Max-Verlust pro Tag/Woche und Max-Trade-Zahl. Limit erreicht → Schluss. Limits sind persönliche Risikokontrollen, keine Performance-Ziele.",
      takeaway: "Verlust- und Trade-Count-Limits vorher festlegen.",
      mistake: "Limit mittags erhöhen, um ‚zurückzugewinnen‘.",
      longLbl: "Limit erreicht → Stop",
      shortLbl: "Tilt-Spirale",
      practice: false,
      qs: [
        ["Tagesverlust-Limit erreicht?", ["Handel für den Tag beenden", "Size verdoppeln", "2FA aus"], 0, "Stop heißt Stop."],
        ["Limits sind?", ["Persönliche Risikokontrollen", "Profitgarantien", "Börsenboni"], 0, "Kontrollen, keine Ziele."],
      ],
    },
  }],
  ["6.4", "plan", "Trading plan template", {
    en: {
      lead: "A short written plan beats memory under stress.",
      body: "Capture markets you study, sessions, max risk %, setup checklist, invalidation, and review cadence. Save locally and export JSON from this chapter. A plan is a process document – not a promise of returns.",
      takeaway: "Write the plan before the session; review after.",
      mistake: "Keeping the plan only in your head.",
      longLbl: "Plan card",
      shortLbl: "No plan",
      practice: false,
      qs: [
        ["A trading plan should include?", ["Risk limits and invalidation", "Guaranteed tips", "Someone else’s API key"], 0, "Process and risk rules."],
        ["Exporting the plan helps?", ["Backup / review", "Bypass liquidation", "Hide losses from yourself"], 0, "Backup and review."],
      ],
    },
    de: {
      title: "Trading-Plan Vorlage",
      lead: "Ein kurzer schriftlicher Plan schlägt Gedächtnis unter Stress.",
      body: "Märkte, Sessions, Max-Risiko-%, Setup-Checkliste, Invalidierung und Review-Rhythmus notieren. Lokal speichern und JSON aus diesem Kapitel exportieren. Ein Plan ist Prozessdokument – kein Renditeversprechen.",
      takeaway: "Plan vor der Session schreiben; danach reviewen.",
      mistake: "Den Plan nur im Kopf behalten.",
      longLbl: "Plan-Karte",
      shortLbl: "Kein Plan",
      practice: false,
      qs: [
        ["Ein Trading-Plan sollte enthalten?", ["Risiko-Limits und Invalidierung", "Garantierte Tipps", "API-Key von anderen"], 0, "Prozess- und Risikoregeln."],
        ["Plan exportieren hilft?", ["Backup / Review", "Liquidation umgehen", "Verluste vor sich verstecken"], 0, "Backup und Review."],
      ],
    },
  }],
  ["6.5", "journal", "Journal", {
    en: {
      lead: "Log process, emotions and rule breaks – on this device.",
      body: "The Lotwise journal stores trades locally with checklists and stats. Note what you learned and which rules you broke. Review weekly. Export backups – browsers can clear unused data.",
      takeaway: "Journal the process; export backups regularly.",
      mistake: "Only logging winners.",
      longLbl: "Honest log",
      shortLbl: "Skipped review",
      practice: false,
      qs: [
        ["Journal data in Lotwise lives?", ["On this device (localStorage)", "On Lotwise servers", "On-chain"], 0, "Local only."],
        ["Useful journal habit?", ["Review rule breaks weekly", "Delete losers always", "Never export"], 0, "Review process weekly."],
      ],
    },
    de: {
      title: "Journal",
      lead: "Prozess, Emotionen und Regelbrüche loggen – auf diesem Gerät.",
      body: "Das Lotwise-Journal speichert Trades lokal mit Checklisten und Stats. Notiere Learnings und Regelbrüche. Wöchentlich reviewen. Backups exportieren – Browser können ungenutzte Daten löschen.",
      takeaway: "Prozess journalen; Backups regelmäßig exportieren.",
      mistake: "Nur Gewinner loggen.",
      longLbl: "Ehrliches Log",
      shortLbl: "Review übersprungen",
      practice: false,
      qs: [
        ["Journal-Daten in Lotwise liegen?", ["Auf diesem Gerät (localStorage)", "Auf Lotwise-Servern", "On-chain"], 0, "Nur lokal."],
        ["Nützliche Journal-Gewohnheit?", ["Regelbrüche wöchentlich reviewen", "Verlierer immer löschen", "Nie exportieren"], 0, "Prozess wöchentlich reviewen."],
      ],
    },
  }],
  ["6.6", "replay", "Replay backtest practice", {
    en: {
      lead: "Replay lets you practice decisions candle-by-candle without peeking.",
      body: "Use Practice → Replay with a stop and fixed risk. Learning overlays (Structure / FVG / Order Blocks) are aids on closed candles – not signals. Grade your process, not luck.",
      takeaway: "Replay trains process; overlays are study aids only.",
      mistake: "Skipping ahead until the perfect hindsight entry appears.",
      longLbl: "Step forward",
      shortLbl: "No peeking",
      qs: [
        ["Replay practice should include?", ["Stop + fixed risk", "Live API keys", "Guaranteed tips"], 0, "Always with stop and risk."],
        ["Overlays are?", ["Signals to copy", "Learning aids on closed candles", "Broker orders"], 1, "Aids, not signals."],
      ],
    },
    de: {
      title: "Replay-Backtest üben",
      lead: "Replay lässt dich Entscheidungen Kerze für Kerze üben ohne zu peeken.",
      body: "Üben → Replay mit Stop und festem Risiko. Lern-Overlays (Struktur / FVG / Order Blocks) sind Hilfen auf geschlossenen Kerzen – keine Signale. Bewerte den Prozess, nicht Glück.",
      takeaway: "Replay trainiert Prozess; Overlays nur Lernhilfen.",
      mistake: "Vorspulen, bis der perfekte Hindsight-Entry erscheint.",
      longLbl: "Schritt vor",
      shortLbl: "Nicht peeken",
      qs: [
        ["Replay-Übung sollte enthalten?", ["Stop + festes Risiko", "Live-API-Keys", "Garantierte Tipps"], 0, "Immer mit Stop und Risiko."],
        ["Overlays sind?", ["Signale zum Kopieren", "Lernhilfen auf geschlossenen Kerzen", "Broker-Orders"], 1, "Hilfen, keine Signale."],
      ],
    },
  }],
  ["6.7", "psych", "Psychology basics", {
    en: {
      lead: "Tilt, FOMO and revenge trading break plans faster than bad indicators.",
      body: "Notice urges to move stops farther, add size after a loss, or chase a move you missed. Pause, re-read your limits, and journal the urge. Psychology work is part of risk – not a motivational slogan.",
      takeaway: "Name the urge; follow the written limit.",
      mistake: "Calling emotions ‘edge’ when they override the plan.",
      longLbl: "Pause",
      shortLbl: "Revenge loop",
      practice: false,
      qs: [
        ["After a loss, doubling size to recover is?", ["Often revenge trading", "Always smart", "Required by R:R"], 0, "Revenge sizing breaks plans."],
        ["Healthy response to FOMO?", ["Pause and re-read limits", "Market buy immediately", "Disable stops"], 0, "Pause beats chase."],
      ],
    },
    de: {
      title: "Psychologie-Basics",
      lead: "Tilt, FOMO und Revenge Trading zerstören Pläne schneller als schlechte Indikatoren.",
      body: "Merke Impulse, Stops zu verschieben, nach Verlust Size zu erhöhen oder Moves hinterherzujagen. Pause, Limits lesen, Impuls journalen. Psychologie ist Teil vom Risiko – kein Motivationsspruch.",
      takeaway: "Impuls benennen; geschriebenes Limit befolgen.",
      mistake: "Emotionen ‚Edge‘ nennen, wenn sie den Plan überstimmen.",
      longLbl: "Pause",
      shortLbl: "Revenge-Loop",
      practice: false,
      qs: [
        ["Nach Verlust Size verdoppeln ist?", ["Oft Revenge Trading", "Immer schlau", "Von R:R verlangt"], 0, "Revenge-Sizing bricht Pläne."],
        ["Gesunde FOMO-Reaktion?", ["Pause und Limits lesen", "Sofort Market-Buy", "Stops aus"], 0, "Pause schlägt Chase."],
      ],
    },
  }],
];
for (const row of S6) add(simpleCh(...row));

// ========== STAGE 7 ==========
const S7 = [
  ["7.1", "scams", "Scams & fake support", {
    en: {
      lead: "Nobody from ‘support’ needs your seed phrase or remote control.",
      body: "Phishing DMs, fake apps, giveaway traps and ‘recovery agents’ are common. Lotwise never asks for keys or funds. Verify URLs, use official stores when applicable, and treat unsolicited help as hostile.",
      takeaway: "No support needs your seed; Lotwise never asks for keys.",
      mistake: "Sharing screenshots that include API secrets or balances to strangers.",
      longLbl: "Official URL",
      shortLbl: "Phish DM",
      practice: false,
      qs: [
        ["If a stranger asks for your seed phrase?", ["Refuse – it is a scam pattern", "Send it for ‘verification’", "Post it publicly"], 0, "Never share seeds."],
        ["Lotwise asks for funds?", ["Never", "Weekly", "Only on Fridays"], 0, "Lotwise never asks for keys or funds."],
      ],
    },
    de: {
      title: "Betrug & Fake-Support",
      lead: "Niemand vom ‚Support‘ braucht deine Seed-Phrase oder Fernwartung.",
      body: "Phishing-DMs, Fake-Apps, Giveaway-Fallen und ‚Recovery Agents‘ sind üblich. Lotwise fragt nie nach Keys oder Geld. URLs prüfen, offizielle Stores nutzen, unaufgeforderte Hilfe als feindlich behandeln.",
      takeaway: "Kein Support braucht deinen Seed; Lotwise fragt nie nach Keys.",
      mistake: "Screenshots mit API-Secrets oder Balances an Fremde senden.",
      longLbl: "Offizielle URL",
      shortLbl: "Phish-DM",
      practice: false,
      qs: [
        ["Fremder will Seed-Phrase?", ["Ablehnen – Betrugsmuster", "Zur ‚Verifizierung‘ senden", "Öffentlich posten"], 0, "Seeds nie teilen."],
        ["Lotwise will Geld?", ["Nie", "Wöchentlich", "Nur freitags"], 0, "Lotwise fragt nie nach Keys oder Geld."],
      ],
    },
  }],
  ["7.2", "twofa", "2FA", {
    en: {
      lead: "Use app-based 2FA; prefer hardware keys when you can.",
      body: "Enable two-factor authentication on exchange and email accounts. Authenticator apps beat SMS where possible. Store backup codes offline. 2FA reduces account-takeover risk; it does not make trading ‘safe’.",
      takeaway: "App 2FA on exchange + email; back up codes offline.",
      mistake: "Keeping backup codes only in the same email inbox.",
      longLbl: "App 2FA",
      shortLbl: "SMS-only risk",
      practice: false,
      qs: [
        ["Prefer which 2FA when possible?", ["Authenticator app / hardware key", "SMS only forever", "No 2FA"], 0, "App/hardware > SMS."],
        ["Backup codes should be?", ["Stored offline securely", "Tweeted", "Shared with Discord mods"], 0, "Offline secure storage."],
      ],
    },
    de: {
      title: "2FA",
      lead: "App-basierte 2FA nutzen; Hardware-Keys wenn möglich.",
      body: "Zwei-Faktor auf Börsen- und E-Mail-Konten. Authenticator-Apps schlagen SMS oft. Backup-Codes offline. 2FA senkt Account-Takeover-Risiko; Trading wird dadurch nicht ‚sicher‘.",
      takeaway: "App-2FA auf Börse + Mail; Codes offline sichern.",
      mistake: "Backup-Codes nur in derselben Mailbox lassen.",
      longLbl: "App-2FA",
      shortLbl: "Nur-SMS-Risiko",
      practice: false,
      qs: [
        ["Welche 2FA bevorzugen?", ["Authenticator-App / Hardware-Key", "Für immer nur SMS", "Keine 2FA"], 0, "App/Hardware > SMS."],
        ["Backup-Codes sollten?", ["Offline sicher liegen", "Getweetet werden", "An Discord-Mods"], 0, "Offline sicher."],
      ],
    },
  }],
  ["7.3", "api", "API keys", {
    en: {
      lead: "Lotwise needs no API keys. If you create keys elsewhere, restrict them hard.",
      body: "Never enable withdraw on API keys used for read/trade bots unless you fully understand the risk. IP-restrict when available. Rotate and delete unused keys. Lotwise runs in your browser without exchange API access.",
      takeaway: "Lotwise needs no keys; elsewhere: least privilege, no withdraw if unsure.",
      mistake: "Pasting API secrets into random ‘portfolio tracker’ sites.",
      longLbl: "Read-only key",
      shortLbl: "Withdraw enabled",
      practice: false,
      qs: [
        ["Does Lotwise need your exchange API key?", ["No", "Yes, always", "Only for Learn"], 0, "Lotwise needs none."],
        ["If unsure about a key’s purpose?", ["Do not enable withdraw", "Enable all permissions", "Post the secret"], 0, "Least privilege."],
      ],
    },
    de: {
      title: "API-Keys",
      lead: "Lotwise braucht keine API-Keys. Wenn du woanders Keys erstellst, stark einschränken.",
      body: "Withdraw auf Keys für Read/Trade-Bots nicht aktivieren, wenn du das Risiko nicht verstehst. IP-Restrict nutzen. Ungenutzte Keys rotieren/löschen. Lotwise läuft im Browser ohne Exchange-API-Zugang.",
      takeaway: "Lotwise braucht keine Keys; sonst: Least Privilege, kein Withdraw bei Unsicherheit.",
      mistake: "API-Secrets in zufällige ‚Portfolio-Tracker‘-Seiten kleben.",
      longLbl: "Read-only Key",
      shortLbl: "Withdraw an",
      practice: false,
      qs: [
        ["Braucht Lotwise deinen Exchange-API-Key?", ["Nein", "Ja, immer", "Nur für Lernen"], 0, "Lotwise braucht keine."],
        ["Bei Unklarheit zum Key-Zweck?", ["Withdraw nicht aktivieren", "Alle Rechte an", "Secret posten"], 0, "Least Privilege."],
      ],
    },
  }],
  ["7.4", "afford", "Only risk affordable money", {
    en: {
      lead: "Only risk money you can afford to lose – including with paper practice habits.",
      body: "Trading can lose the entire margin quickly. Do not use rent, tuition or emergency funds. Paper trading still trains habits that can transfer to real money – keep risk psychology honest. If stress dominates, pause and seek appropriate professional help outside Lotwise.",
      takeaway: "Affordable-loss money only; pause if stress takes over.",
      mistake: "Sizing as if losses were theoretical forever.",
      longLbl: "Affordable risk",
      shortLbl: "Money you need",
      practice: false,
      qs: [
        ["You should risk?", ["Only money you can afford to lose", "Rent money", "Borrowed funds always"], 0, "Affordable loss only."],
        ["If trading stress dominates?", ["Pause; seek help outside Lotwise if needed", "Increase leverage", "Disable stops"], 0, "Pause beats forced trading."],
      ],
    },
    de: {
      title: "Nur verkraftbares Geld riskieren",
      lead: "Nur Geld riskieren, das du verlieren kannst – auch mit Paper-Gewohnheiten.",
      body: "Trading kann Margin schnell vernichten. Kein Geld für Miete, Studium oder Notfall. Paper Trading trainiert Gewohnheiten, die auf Echtgeld übergehen können – Risikopsychologie ehrlich halten. Dominiert Stress, pause und hole dir außerhalb von Lotwise passende Hilfe.",
      takeaway: "Nur verkraftbares Geld; Pause wenn Stress übernimmt.",
      mistake: "Sizen, als wären Verluste ewig theoretisch.",
      longLbl: "Verkraftbares Risiko",
      shortLbl: "Geld das du brauchst",
      practice: false,
      qs: [
        ["Du solltest riskieren?", ["Nur Geld, das du verlieren kannst", "Mietgeld", "Immer geliehene Mittel"], 0, "Nur verkraftbarer Verlust."],
        ["Wenn Trading-Stress dominiert?", ["Pause; ggf. Hilfe außerhalb Lotwise", "Hebel erhöhen", "Stops aus"], 0, "Pause schlägt Zwangshandel."],
      ],
    },
  }],
];
for (const row of S7) add(simpleCh(...row));

// Fill missing lang fields for chapters that only have en/de by copying en (simpleCh already does this)

// —— Lexicon ——
function packLex(en, de) {
  return { en, de, tr: en, ar: en, es: en, ru: en, pt: en };
}

const LEX = [
  ["ATH", packLex("All-time high: highest price in the available history.", "All-time high: höchster Preis der verfügbaren Historie.")],
  ["ATR", packLex("Average True Range – volatility / typical range measure (often 14).", "Average True Range – Maß für Volatilität / typische Range (oft 14).")],
  ["BOS", packLex("Break of Structure: Close beyond last swing high (up) or swing low (down). Wick alone is not BOS.", "Break of Structure: Close jenseits letztem Swing High (up) oder Swing Low (down). Docht allein ist kein BOS.")],
  ["CHoCH", packLex("Change of Character: first Close against the trend idea (below last HL in uptrend, above last LH in downtrend).", "Change of Character: erster Close gegen die Trendidee (unter letztem HL im Aufwärtstrend, über letztem LH im Abwärtstrend).")],
  ["Discount", packLex("Below ~50% of a mapped swing range.", "Unter ~50% einer kartierten Swing-Range.")],
  ["Displacement", packLex("Strong impulsive push that covers ground quickly.", "Starker Impuls-Schub, der schnell Strecke macht.")],
  ["Doji", packLex("Candle with open ≈ close.", "Kerze mit Open ≈ Close.")],
  ["EMA", packLex("Exponential moving average – weights recent closes more.", "Exponentieller gleitender Durchschnitt – gewichtet aktuelle Closes stärker.")],
  ["Engulfing", packLex("Body2 fully engulfs body1 with opposite color.", "Körper2 umschließt Körper1 vollständig mit Gegenfarbe.")],
  ["Equal Highs/Lows", packLex("Similar highs or lows where stops often cluster.", "Ähnliche Hochs/Tiefs, an denen Stops oft clustern.")],
  ["Expectancy", packLex("Average outcome of a process from win rate and average win/loss – not a profit promise.", "Durchschnittliches Prozess-Ergebnis aus Trefferquote und Ø Gewinn/Verlust – kein Profitversprechen.")],
  ["FVG", packLex("Fair Value Gap: 3-candle imbalance (bull: High(c1)<Low(c3); bear: Low(c1)>High(c3)). Filled when entire zone traversed.", "Fair Value Gap: 3-Kerzen-Imbalance (bull: High(c1)<Low(c3); bear: Low(c1)>High(c3)). Gefüllt wenn gesamte Zone durchlaufen.")],
  ["Funding", packLex("Periodic transfer between Longs and Shorts on perpetuals.", "Periodischer Transfer zwischen Longs und Shorts bei Perpetuals.")],
  ["HH/HL/LH/LL", packLex("Higher high, higher low, lower high, lower low – structure labels.", "Higher high, higher low, lower high, lower low – Struktur-Labels.")],
  ["Imbalance", packLex("Inefficiency left by an impulse; often discussed as an FVG.", "Ineffizienz nach einem Impuls; oft als FVG diskutiert.")],
  ["Inducement", packLex("Shallow move that invites breakout traders before a larger opposite move.", "Flache Bewegung, die Breakout-Trader anlockt, bevor eine größere Gegenbewegung kommt.")],
  ["Liquidity", packLex("Stops beyond equal highs/lows and swing highs/lows.", "Stops jenseits Equal Highs/Lows und Swing Highs/Lows.")],
  ["MACD", packLex("Moving Average Convergence Divergence – typically 12/26/9 EMA-based.", "Moving Average Convergence Divergence – typisch 12/26/9 auf EMA-Basis.")],
  ["Mark vs Last", packLex("Mark ≈ fair/index-style price used for liquidation on many venues; Last = last trade.", "Mark ≈ Fair-/Index-Preis für Liquidation an vielen Börsen; Last = letzter Trade.")],
  ["OTE", packLex("Optimal trade entry talk often cites the 62–79% Fib region as a study zone – not a signal.", "Optimal trade entry – Diskussion nennt oft 62–79% Fib als Lernzone – kein Signal.")],
  ["Order Block", packLex("Last opposite-color candle before displacement that leads to BOS; zone High–Low; invalid on close beyond.", "Letzte Gegenfarben-Kerze vor Displacement mit BOS; Zone High–Low; ungültig bei Close jenseits.")],
  ["Premium", packLex("Above ~50% of a mapped swing range.", "Über ~50% einer kartierten Swing-Range.")],
  ["RSI", packLex("Relative Strength Index – often period 14; >70/<30 classic labels; can stay extreme in trends.", "Relative Strength Index – oft Periode 14; >70/<30 klassische Labels; kann in Trends extrem bleiben.")],
  ["Retest", packLex("Price returns to a broken level/zone after the break.", "Preis kehrt nach dem Break zum Level/zur Zone zurück.")],
  ["SMA", packLex("Simple moving average of closes.", "Einfacher gleitender Durchschnitt der Closes.")],
  ["Sweep", packLex("Wick beyond liquidity and close back inside.", "Docht jenseits der Liquidität und Close zurück.")],
  ["Swing", packLex("Local extreme confirmed by two candles left and right.", "Lokales Extrem, bestätigt durch zwei Kerzen links und rechts.")],
  ["VWAP", packLex("Volume-weighted average price; crypto charts often reset 00:00 UTC.", "Volumengewichteter Durchschnittspreis; Krypto-Charts oft Reset 00:00 UTC.")],
  ["Wick", packLex("High or Low extreme beyond the candle body (Docht).", "High- oder Low-Extrem außerhalb des Kerzenkörpers (Docht).")],
];

// Better lexicon translations for non-en/de: keep EN technical + short local gloss where UI expects page language.
// For tr/ar/es/ru/pt use EN definition (site pattern often keeps EN defs) — improve key ones:
const LEX_I18N = {
  tr: {
    BOS: "BOS — Break of Structure: Trend yönünde son swing’in ötesinde Close. Fitil tek başına BOS değildir.",
    CHoCH: "CHoCH — Change of Character: Trende karşı ilk Close (yükselişte son HL altı, düşüşte son LH üstü).",
    FVG: "FVG — Fair Value Gap: 3 mumluk dengesizlik. Dolu = tüm bölge geçilmiş.",
    "Order Block": "Order Block — Displacement+BOS öncesi son zıt renkli mum; bölge High–Low; Close ötesinde geçersiz.",
  },
  ar: {
    BOS: "BOS — Break of Structure: إغلاق Beyond آخر Swing مع الاتجاه. الذيل وحده ليس BOS.",
    CHoCH: "CHoCH — Change of Character: أول إغلاق ضد فكرة الاتجاه.",
    FVG: "FVG — Fair Value Gap: عدم توازن من 3 شموع. ممتلئ = اجتياز المنطقة بالكامل.",
    "Order Block": "Order Block — آخر شمعة معاكسة قبل Displacement+BOS؛ المنطقة High–Low؛ باطل عند إغلاق Beyond.",
  },
  es: {
    BOS: "BOS — Break of Structure: Close más allá del último swing a favor de la tendencia. La mecha sola no es BOS.",
    CHoCH: "CHoCH — Change of Character: primer Close contra la idea de tendencia.",
    FVG: "FVG — Fair Value Gap: desequilibrio de 3 velas. Lleno = se atravesó toda la zona.",
    "Order Block": "Order Block — última vela de color opuesto antes de displacement+BOS; zona High–Low; inválido si Close más allá.",
  },
  ru: {
    BOS: "BOS — Break of Structure: Close за последним swing по тренду. Тень сама по себе не BOS.",
    CHoCH: "CHoCH — Change of Character: первый Close против идеи тренда.",
    FVG: "FVG — Fair Value Gap: 3-свечной дисбаланс. Заполнено = пройдена вся зона.",
    "Order Block": "Order Block — последняя свеча противоположного цвета перед displacement+BOS; зона High–Low; недействителен при Close за зоной.",
  },
  pt: {
    BOS: "BOS — Break of Structure: Close além do último swing na direção da tendência. Pavio sozinho não é BOS.",
    CHoCH: "CHoCH — Change of Character: primeiro Close contra a ideia de tendência.",
    FVG: "FVG — Fair Value Gap: desequilíbrio de 3 candles. Preenchido = zona inteira atravessada.",
    "Order Block": "Order Block — último candle de cor oposta antes de displacement+BOS; zona High–Low; inválido no close além.",
  },
};

const lexicon = LEX.map(([term, def]) => {
  const d = { ...def };
  for (const lang of ["tr", "ar", "es", "ru", "pt"]) {
    if (LEX_I18N[lang] && LEX_I18N[lang][term]) d[lang] = LEX_I18N[lang][term];
  }
  return { term, def: d };
});

// —— Stage tests (8–10 Q each, drawn from chapter quizzes + extras) ——
function stageTests() {
  const tests = {};
  for (const st of STAGES) {
    const qs = [];
    for (const id of st.chapters) {
      const ch = CHAPTERS[id];
      if (!ch || !ch.quiz) continue;
      for (let i = 0; i < ch.quiz.length; i++) {
        qs.push({ id: id + "-q" + i, ...ch.quiz[i] });
      }
    }
    // Keep up to 10
    tests[st.n] = qs.slice(0, 10);
  }
  return tests;
}

// Fill remaining langs for chapter titles from EN when missing – simpleCh already did.

const COURSE = {
  version: "1.8.1",
  ui: UI,
  stages: STAGES,
  chapters: CHAPTERS,
  lexicon,
  stageTests: stageTests(),
};

const banner = "/* Generated by scripts/gen-learn-course*.mjs – do not edit by hand */\n";
const body =
  banner +
  "(function (root) {\n" +
  "  var COURSE = " +
  JSON.stringify(COURSE) +
  ";\n" +
  "  if (typeof module !== 'undefined' && module.exports) module.exports = COURSE;\n" +
  "  root.LotwiseLearnCourse = COURSE;\n" +
  "})(typeof globalThis !== 'undefined' ? globalThis : this);\n";

fs.writeFileSync(OUT, body);
console.log("Wrote", OUT, "chapters:", Object.keys(CHAPTERS).length, "bytes:", body.length);
