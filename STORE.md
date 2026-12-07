# Lotwise – Store-Vorbereitung (nicht einreichen)

Diese Datei bereitet die Veröffentlichung in Google Play und im Apple App Store vor.
**Nichts einreichen**, bis die Platzhalter (Signatur-SHA-256, Bundle-IDs, Screenshots-Review) gesetzt und geprüft sind.

Live-Website: https://denizyaman752-commits.github.io/

---

## 1. Google Play (Trusted Web Activity)

### 1.1 Paket erzeugen
1. Option A – **PWABuilder**: https://www.pwabuilder.com → URL der Live-Site eingeben → Android-Paket (TWA) erzeugen.
2. Option B – **Bubblewrap** (CLI):
   ```bash
   npm i -g @bubblewrap/cli
   bubblewrap init --manifest https://denizyaman752-commits.github.io/manifest.webmanifest
   bubblewrap build
   ```
3. Package-Name vorschlagen: `io.github.denizyaman752commits.lotwise.twa` (muss mit `assetlinks.json` übereinstimmen).

### 1.2 Digital Asset Links
- Datei im Repo: `.well-known/assetlinks.json` (wird von GitHub Pages ausgeliefert; `.nojekyll` liegt im Repo-Root).
- Platzhalter `BITTE_SHA256_SIGNATURSCHLUESSEL_EINTRAGEN` durch den **SHA-256-Fingerprint des Upload-/App-Signing-Zertifikats** ersetzen (Play Console → App-Signatur).
- Nach dem Ersetzen: `https://denizyaman752-commits.github.io/.well-known/assetlinks.json` im Browser prüfen (HTTP 200, `application/json`).

### 1.3 Geschlossener Test (private Konten)
Für **private / persönliche** Google-Play-Entwicklerkonten gilt oft:
- Mindestens **12 Tester** dem geschlossenen Testtrack zuweisen,
- App **mindestens 14 Tage** im geschlossenen Test belassen,
- bevor eine Produktion-/öffentliche Freigabe möglich ist.
Details in der aktuellen Play Console-Hilfe prüfen – die Regeln können sich ändern.

### 1.4 Was Lotwise in den Stores ist
Lern- und Simulations-App (Rechner, Paper-Trading, Journal). **Keine** echten Orders, **keine** Handelssignale, **keine** Anlageberatung, **keine** Gewinnversprechen.

---

## 2. Apple App Store

### 2.1 Paketweg
1. Option A – **Capacitor**: Web-Assets einbinden, iOS-Projekt erzeugen, in Xcode auf dem Mac bauen und signieren.
2. Option B – **PWABuilder** iOS-Paket → Xcode-Projekt öffnen.
3. Build und Archive **nur auf einem Mac** mit Xcode; TestFlight / App Store Connect.

### 2.2 Richtlinie 4.2 (Minimum Functionality)
Apple kann reine Webseiten-Wrapper ablehnen. Darum:
- Offline-Nutzung von Rechner, Journal und Lektionen (Service Worker / PWA),
- Installierbarkeit und App-ähnliche Navigation (`standalone`),
- klarer Nutzen als Lern-/Simulations-App, nicht nur ein Bookmark zur Website.

### 2.3 Bundle-ID (Platzhalter)
Vorschlag: `io.github.denizyaman752commits.lotwise` – in Xcode / App Store Connect festlegen.

---

## 3. Store-Texte

### Kurzbeschreibung (≤ 80 Zeichen empfohlen)

**EN:** Learn futures risk with a calculator, paper trading and a journal. No real orders.

**DE:** Futures-Risiko lernen: Rechner, Paper-Trading und Journal. Keine echten Orders.

**TR:** Vadeli işlem riskini öğren: hesaplayıcı, paper trading ve günlük. Gerçek emir yok.

### Langbeschreibung

**EN**
Lotwise helps you practice futures risk management without putting real money at risk.

- Position size calculator with risk, stop and take-profit
- Paper trading against public market data (simulation only)
- Trading journal for setups and reviews
- Lessons on risk, liquidation and process

Lotwise does **not** place real orders, does **not** give trading signals, does **not** provide investment advice, and does **not** promise profits. Market data comes from public exchange APIs for learning and simulation only.

**DE**
Lotwise hilft dir, Futures-Risikomanagement zu üben – ohne echtes Geld zu riskieren.

- Positionsgrößen-Rechner mit Risiko, Stop und Take-Profit
- Paper-Trading mit öffentlichen Marktdaten (nur Simulation)
- Trading-Journal für Setups und Reviews
- Lektionen zu Risiko, Liquidation und Prozess

Lotwise platziert **keine** echten Orders, gibt **keine** Handelssignale, keine Anlageberatung und **keine** Gewinnversprechen. Marktdaten dienen nur dem Lernen und der Simulation.

**TR**
Lotwise, gerçek para riske atmadan vadeli işlem risk yönetimini pratik etmenize yardımcı olur.

- Risk, stop ve take-profit ile pozisyon boyutu hesaplayıcı
- Kamuya açık piyasa verileriyle paper trading (yalnızca simülasyon)
- Setup ve inceleme için işlem günlüğü
- Risk, likidasyon ve süreç dersleri

Lotwise gerçek emir göndermez, alım-satım sinyali vermez, yatırım tavsiyesi sunmaz ve kâr vaat etmez. Piyasa verileri yalnızca öğrenme ve simülasyon içindir.

---

## 4. Screenshots

Handy-Format-Screenshots (Playwright) liegen unter:

`store/screenshots/`

Empfohlen für die Stores (Hochformat, z. B. 390×844):

| Datei | Inhalt |
| --- | --- |
| `01-calculator-en.png` | Rechner (EN) |
| `02-paper-en.png` | Paper-Trading (EN) |
| `03-journal-en.png` | Journal (EN) |
| `04-calculator-de.png` | Rechner (DE) |
| `05-paper-tr.png` | Paper-Trading (TR) |

Vor dem Einreichen: Texte und Datenschutzerklärung in den Store-Formularen noch einmal gegen die Live-Site prüfen.

---

## 5. Checkliste vor dem Einreichen

- [ ] `assetlinks.json` SHA-256 ersetzt und öffentlich erreichbar
- [ ] TWA / iOS-Paket mit korrekter Package-/Bundle-ID gebaut
- [ ] Screenshots und Store-Texte final
- [ ] Datenschutz-URL und Support-URL gesetzt
- [ ] Klarstellung „Simulation / no real orders“ in der Beschreibung
- [ ] Google: 12 Tester / 14 Tage geschlossener Test (falls zutreffend)
- [ ] Apple: Offline-/App-Funktionalität für Richtlinie 4.2 dokumentieren
