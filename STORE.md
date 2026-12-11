# Lotwise – Echte Apps für Google Play & App Store

**Nur Vorbereitung.** In diesem Schritt (und in diesem Repo) wird **nichts bezahlt**, **kein** Google-/Apple-Entwicklerkonto angelegt und **nichts** hochgeladen oder eingereicht.

Fertig vorbereitet sind Projekte, Texte, Screenshots, Asset Links und ein signiertes **Test**-`.aab`. Später reichen im Wesentlichen: Konto anlegen → Paket/Archive hochladen → Listing ausfüllen.

Live-Website: https://lotwise-app.github.io/  
Paket- / Bundle-ID: `io.github.denizyaman752.lotwise`  
App-Name: **Lotwise**

---

## Checkliste – was brauche ich *später* (nicht jetzt)?

### Allgemein
- [ ] Fertige Store-Texte (unten) und Screenshots unter `store/screenshots/`
- [ ] App-Icon `store/icon-1024.png` (1024×1024, **ohne Transparenz**, für Apple)
- [ ] Datenschutz-URL: https://lotwise-app.github.io/datenschutz/
- [ ] Support-URL: https://lotwise-app.github.io/kontakt/
- [ ] Klarstellung: Lern-/Simulations-App, virtuelles Geld, keine echten Orders, keine Signale, keine Anlageberatung

### Google Play *(erst wenn du veröffentlichen willst – kostet Geld)*
- [ ] Google-Konto
- [ ] Google-Play-Entwicklerkonto anlegen und Gebühr zahlen (Betrag in der Play Console prüfen)
- [ ] Optional lokal: JDK 17 / Android SDK / Bubblewrap, falls du das `.aab` neu bauen willst (Test-`.aab` liegt schon unter `apps/android/`)
- [ ] Eigenen Upload-Keystore erzeugen und **sicher aufbewahren** (nicht ins Git)
- [ ] `.well-known/assetlinks.json`: SHA-256 des Play-App-Signing-Zertifikats ergänzen (Upload-Key ist eingetragen)

### Apple *(erst wenn du veröffentlichen willst – kostet Geld, braucht Mac)*
- [ ] Apple-ID
- [ ] Apple-Developer-Programm beitreten und Gebühr zahlen (Betrag auf developer.apple.com prüfen)
- [ ] **Mac** mit aktueller **Xcode**-Version + CocoaPods
- [ ] Signing Team in Xcode (Automatic Signing)

---

## 1. Android (Trusted Web Activity / Bubblewrap)

### 1.1 Was liegt im Repo?
| Pfad | Inhalt |
| --- | --- |
| `apps/android/` | Bubblewrap-TWA-Projekt (Gradle) |
| `apps/android/twa-manifest.json` | TWA-Konfiguration (Name, Farben, Host, Icons) |
| `apps/android/app-release-bundle.aab` | Signiertes **Test**-App-Bundle – **Build-Ausgabe, nicht mehr im Repo** (das Repo ist zugleich die öffentliche Website). Neu bauen mit `bubblewrap build` (unten); die alte v1.4-Datei liegt in der Git-Historie (`git show 7c862c2:apps/android/app-release-bundle.aab > app-release-bundle.aab`) und im Tag `backup/pre-v3.2.1`. |
| `apps/android-signing/` | **Lokal**, gitignored: Keystore + SHA – **nie committen** |

Die Android-App öffnet die PWA unter `https://lotwise-app.github.io/` in einer Trusted Web Activity (Chrome Custom Tabs / TWA). Icons, Splash und Farben kommen aus dem Web-Manifest (`#0B1220`).

### 1.2 Signaturschlüssel selbst erzeugen (und sicher aufbewahren)

```bash
mkdir -p apps/android-signing
keytool -genkeypair -v \
  -keystore apps/android-signing/lotwise-upload.jks \
  -alias lotwise \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass 'DEIN_STARKES_PASSWORT' \
  -keypass 'DEIN_STARKES_PASSWORT' \
  -dname "CN=Lotwise, OU=Dev, O=Lotwise, L=City, ST=State, C=TR"
```

SHA-256 anzeigen:

```bash
keytool -list -v \
  -keystore apps/android-signing/lotwise-upload.jks \
  -alias lotwise \
  -storepass 'DEIN_STARKES_PASSWORT' | grep SHA256
```

**Aufbewahren:** Keystore + Passwörter in einem Passwortmanager / verschlüsseltem Backup.  
**Verloren =** du kannst Updates der App nicht mehr mit demselben Upload-Schlüssel signieren (Play App Signing mildert das, aber der Upload-Key bleibt wichtig).  
**Nie** `.jks` / `.keystore` / Passwörter ins Git legen (stehen in `.gitignore`).

### 1.3 Digital Asset Links
Datei: `.well-known/assetlinks.json`  
- `package_name`: `io.github.denizyaman752.lotwise`  
- Ein Fingerprint ist der **Test**-Upload-Key aus der lokalen Erzeugung (falls vorhanden).  
- Vor dem Play-Release den SHA-256 aus der **Play Console → App-Signatur** als **zweiten** Eintrag in `sha256_cert_fingerprints` ergänzen (Format `AA:BB:…`, 32 Bytes; kein Platzhaltertext – die Datei ist öffentlich).  
Nach dem Deploy: https://lotwise-app.github.io/.well-known/assetlinks.json im Browser öffnen (HTTP 200).

### 1.4 Projekt neu bauen (optional)

```bash
# Voraussetzungen: JDK 17, Android SDK, Bubblewrap
export JAVA_HOME=…   # JDK 17
export ANDROID_HOME=…
export BUBBLEWRAP_KEYSTORE_PASSWORD='…'
export BUBBLEWRAP_KEY_PASSWORD='…'
cd apps/android
bubblewrap build --skipPwaValidation \
  --signingKeyPath="../android-signing/lotwise-upload.jks" \
  --signingKeyAlias=lotwise
# Ergebnis: app-release-bundle.aab
```

### 1.5 Google Play – später, Schritt für Schritt (Anfänger)

*Alles hier ist Zukunftsmusik. Jetzt weder Konto noch Upload.*

1. **Konto:** https://play.google.com/console → Entwicklerkonto anlegen und bezahlen.  
2. **App anlegen:** „App erstellen“ → Name **Lotwise**, Sprache, App (nicht nur Spiel), kostenlos.  
3. **Paket hochladen:** Release → Testen → Geschlossener Test → neues Release → `.aab` (`apps/android/app-release-bundle.aab`) hochladen.  
4. **Store-Eintrag:** Texte EN/DE/TR (unten), Kategorie **Bildung / Education** (nicht Finanzen), Screenshots, Icon, Datenschutz- und Support-URL.  
5. **Data Safety:** Keine von der App gesammelten Nutzerdaten; Abruf öffentlicher Marktdaten bei Börsen erwähnen (siehe Abschnitt 5).  
6. **Geschlossener Test:** Mindestens **12 Tester** einladen, App **mindestens 14 Tage** im geschlossenen Test lassen (Regel für viele private Konten – aktuelle Play-Hilfe prüfen).  
7. **Produktion beantragen:** Erst danach Produktions-Track / Prüfung anstoßen.  
8. **Nicht vergessen:** Asset Links live, sonst keine stabile TWA-Vollbildanzeige.

---

## 2. iPhone (Capacitor – lokale Assets)

### 2.1 Was liegt im Repo?
| Pfad | Inhalt |
| --- | --- |
| `apps/ios/` | Capacitor-Projekt |
| `apps/ios/www/` | Lokale Kopie der Lotwise-Seiten (nach `npm run build` + Sync) |
| `apps/ios/ios/` | Xcode-Projekt (`io.github.denizyaman752.lotwise`) |
| Plugins | Share, Filesystem, Haptics, StatusBar |

Die App lädt **nicht** nur die Remote-Website: HTML/CSS/JS liegen im App-Paket (`www` → `App/public`). `App/public` ist Build-Ausgabe von `cap sync` und wird **nicht** committet (sonst wäre eine alte App-Kopie auf lotwise-app.github.io erreichbar); vor jedem Xcode-Build `node scripts/sync-www.mjs` ausführen. Rechner, Journal, Lektionen und Hilfe-Assistent funktionieren offline. Marktkurse brauchen Online-Zugriff, wenn Live-Daten gewünscht sind.

### 2.2 Native Funktionen (gegen Apple 4.2 „nur Webseite“)
- **Teilen:** Rechner-Ergebnis über natives Share-Sheet (`lotwise-native.js`)  
- **Journal / Paper Export:** JSON über Share/Filesystem; Import über Dateien-App (`<input type=file>`, `UIFileSharingEnabled`)  
- **Haptik:** leichtes Feedback bei Buttons  
- **Statusleiste:** dunkler Stil passend zu `#0B1220`

### 2.3 Auf dem Mac bauen

```bash
# Im Repo-Root:
npm run build
cd apps/ios
npm install
node scripts/sync-www.mjs   # kopiert Build nach www + cap sync
cd ios/App
pod install                 # einmal / nach Plugin-Änderungen
open App.xcworkspace        # Xcode
```

In Xcode:
1. Team unter Signing & Capabilities wählen (Automatic).  
2. Bundle-ID `io.github.denizyaman752.lotwise` belassen.  
3. Gerät / „Any iOS Device“ → **Product → Archive**.  
4. Organizer → **Distribute App** → App Store Connect.  
5. In App Store Connect Texte, Screenshots, Datenschutz, Altersfreigabe ausfüllen → zur Prüfung einreichen (**erst wenn du wirklich veröffentlichen willst**).

### 2.4 Apple – Schritt für Schritt (Anfänger)

1. **Developer-Konto:** https://developer.apple.com → Programm beitreten.  
2. **App Store Connect:** Neue App, Bundle-ID registrieren, Name Lotwise.  
3. **Xcode:** Projekt öffnen, Signing, Archive, Upload.  
4. **Listing:** Kategorie **Education / Bildung**, Untertitel, Beschreibung EN/DE/TR, Keywords, Screenshots (iPhone 6,7"), Icon 1024.  
5. **App Privacy:** Keine Datenerfassung; Netzwerkzugriff auf Börsen-APIs für öffentliche Kurse deklarieren.  
6. **Richtlinie 4.2:** In den Prüfer-Notizen erwähnen: Offline-Rechner/Journal/Lektionen/Hilfe, Share, Datei-Export/Import, Haptik – echte App-Funktionen, keine reine Web-Wrapper-URL.

---

## 3. Store-Einträge (EN / DE / TR / AR / ES / RU / PT-BR)

**Kategorie:** Bildung / Education (**nicht** Finanzen / Finance)  
**Altersfreigabe:** in den Formularen ehrlich ausfüllen (kein Glücksspiel, Lern-/Simulationsinhalt).

### App-Name
Lotwise (alle Sprachen)

### Untertitel (≈ 30 Zeichen)

| | Text |
| --- | --- |
| EN | Futures risk, paper trading |
| DE | Futures-Risiko & Paper-Trading |
| TR | Vadeli risk ve paper trading |
| AR | مخاطر العقود والتداول الورقي |
| ES | Riesgo futures y paper trading |
| RU | Риск фьючерсов и paper trading |
| PT | Risco em futuros e paper trading |

### Kurzbeschreibung

| | Text |
| --- | --- |
| EN | Learn futures risk with a calculator, paper trading and a journal. Virtual money only – no real orders. |
| DE | Futures-Risiko lernen: Rechner, Paper-Trading und Journal. Nur virtuelles Geld – keine echten Orders. |
| TR | Vadeli risk öğren: hesaplayıcı, paper trading ve günlük. Yalnızca sanal para – gerçek emir yok. |
| AR | تعلّم مخاطر العقود الآجلة مع حاسبة وتداول ورقي ويومية. أموال افتراضية فقط – بلا أوامر حقيقية. |
| ES | Aprende riesgo en futuros con calculadora, paper trading y diario. Solo dinero virtual – sin órdenes reales. |
| RU | Учитесь риск-менеджменту фьючерсов: калькулятор, paper trading и журнал. Только виртуальные деньги – без реальных ордеров. |
| PT | Aprenda risco em futuros com calculadora, paper trading e diário. Só dinheiro virtual – sem ordens reais. |

### Langbeschreibung

**EN**  
Lotwise is a learning and simulation app for futures risk management.

- Position size calculator (risk %, stop, fees, R:R)  
- Paper trading with charts (virtual balance only)  
- Replay practice and a trading journal  
- Short lessons and an offline help assistant  

Lotwise does **not** place real orders, does **not** give trading signals or coin tips, does **not** provide investment advice, and does **not** promise profits. Market prices are loaded from public exchange APIs for learning only.

**DE**  
Lotwise ist eine Lern- und Simulations-App für Futures-Risikomanagement.

- Positionsgrößen-Rechner (Risiko-%, Stop, Gebühren, R:R)  
- Paper-Trading mit Charts (nur virtuelles Guthaben)  
- Replay-Übung und Trading-Journal  
- Kurze Lektionen und Offline-Hilfe  

Lotwise platziert **keine** echten Orders, gibt **keine** Signale oder Coin-Tipps, keine Anlageberatung und **keine** Gewinnversprechen. Kurse kommen von öffentlichen Börsen-APIs nur zum Lernen.

**TR**  
Lotwise, vadeli işlem risk yönetimi için bir öğrenme ve simülasyon uygulamasıdır.

- Pozisyon boyutu hesaplayıcı (risk %, stop, komisyon, R:R)  
- Grafiklerle paper trading (yalnızca sanal bakiye)  
- Replay pratiği ve işlem günlüğü  
- Kısa dersler ve çevrimdışı yardım  

Lotwise gerçek emir göndermez, sinyal veya coin önerisi vermez, yatırım tavsiyesi sunmaz ve kâr vaat etmez. Fiyatlar yalnızca öğrenme için herkese açık borsa API’lerinden alınır.

**AR**  
Lotwise تطبيق تعلّم ومحاكاة لإدارة مخاطر العقود الآجلة.

- حاسبة حجم المركز (نسبة المخاطرة، Stop-Loss، الرسوم، R:R)  
- تداول ورقي مع الرسوم البيانية (رصيد افتراضي فقط)  
- تدريب Replay ويومية تداول  
- دروس قصيرة ومساعد مساعدة دون اتصال  

Lotwise **لا** يرسل أوامر حقيقية، و**لا** يعطي إشارات أو توصيات عملات، و**لا** يقدم استشارات استثمارية، و**لا** يعد بأرباح. تُحمَّل الأسعار من واجهات البورصات العامة للتعلّم فقط.

**ES**  
Lotwise es una app de aprendizaje y simulación para la gestión del riesgo en futuros.

- Calculadora de tamaño de posición (riesgo %, stop, comisiones, R:R)  
- Paper trading con gráficos (solo saldo virtual)  
- Práctica Replay y diario de trading  
- Lecciones cortas y ayuda offline  

Lotwise **no** coloca órdenes reales, **no** da señales ni tips de monedas, **no** ofrece asesoramiento de inversión y **no** promete beneficios. Los precios vienen de APIs públicas de exchanges solo para aprender.

**RU**  
Lotwise — обучающее и симуляционное приложение для риск-менеджмента фьючерсов.

- Калькулятор размера позиции (риск %, стоп, комиссии, R:R)  
- Paper trading с графиками (только виртуальный баланс)  
- Практика Replay и торговый журнал  
- Короткие уроки и офлайн-помощь  

Lotwise **не** размещает реальные ордера, **не** даёт сигналы или советы по монетам, **не** оказывает инвестиционных консультаций и **не** обещает прибыль. Цены загружаются из публичных API бирж только для обучения.

**PT**  
Lotwise é um app de aprendizagem e simulação para gestão de risco em futuros.

- Calculadora de tamanho de posição (risco %, stop, taxas, R:R)  
- Paper trading com gráficos (apenas saldo virtual)  
- Prática Replay e diário de trading  
- Lições curtas e ajuda offline  

A Lotwise **não** envia ordens reais, **não** dá sinais nem dicas de moedas, **não** presta assessoria de investimento e **não** promete lucros. Os preços vêm de APIs públicas de exchanges só para aprender.

### Stichwörter (Beispiele)
`education,trading,risk,futures,calculator,journal,paper trading,learning,crypto education`  
(DE/TR sinngemäß; Store-Limits beachten.)

---

## 4. Screenshots & Icon

| Datei | Verwendung |
| --- | --- |
| `store/icon-1024.png` | Apple App-Icon (opak) |
| `store/screenshots/iphone67-*.png` | iPhone 6,7" |
| `store/screenshots/android-*.png` | Android-Handy |
| `store/screenshots/01-…` usw. | zusätzliche Handy-Shots |

Vor dem Upload: Texte und UI-Sprache je Store-Listing prüfen.

---

## 5. Data Safety (Google) / App Privacy (Apple)

**Kurzform für die Formulare:**

- Die App **sammelt keine** personenbezogenen Analytics-/Werbe-/Konto-Daten auf eigenen Servern.  
- Rechner-, Journal- und Paper-Daten bleiben **lokal auf dem Gerät** (z. B. localStorage / App-Speicher).  
- Optional ruft die App **öffentliche Marktdaten** von Börsen-APIs ab (Kurse/Kerzen) – das sind keine Nutzer-Uploads an Lotwise.  
- Hilfe-Assistent und FAQ laufen **offline** im Paket; kein Chat-Server.  
- Wenn später tawk.to oder ähnliche Dienste aktiviert werden: gesondert in Datenschutz und Store-Angaben deklarieren (nur nach Nutzerklick).

Datenschutz-Seite: https://lotwise-app.github.io/datenschutz/

---

## 6. Was Lotwise in den Stores ist / nicht ist

| Ist | Ist nicht |
| --- | --- |
| Lern- und Simulations-App | Broker / Exchange |
| Virtuelles / Paper-Geld | Echte Orders |
| Risikorechner & Journal | Trading-Signale |
| Bildung | Finanz-/Anlageberatung |
| Offline-Übungen | Gewinnversprechen |
