# Anleitung: Weiterleitung der alten Adresse

Diese Dateien gehören in ein **neues** Repository unter deinem persönlichen Konto:

`denizyaman752-commits/denizyaman752-commits.github.io`

Damit leitet `https://denizyaman752-commits.github.io/…` auf `https://lotwise-app.github.io/…` weiter.

## Schritte

1. Auf GitHub ein neues Repo **`denizyaman752-commits.github.io`** anlegen (öffentlich).
2. GitHub Pages aktivieren: Branch **`main`**, Ordner **`/` (root)**.
3. Den **gesamten Inhalt** von `redirect-old/` (nicht den Ordnernamen selbst) in die Root des neuen Repos legen:
   - `index.html`, `404.html`, `sw.js`
   - `google39e7b221d6f55c40.html`
   - Ordner `trade/`, `journal/`, `markets/`, `news/`, `kontakt/`, `datenschutz/`
   - Sprachordner `de/`, `tr/`, `ar/`, `es/`, `ru/`, `pt/` (jeweils mit denselben Unterseiten)
4. Committen und pushen. Nach dem Pages-Deploy prüfen:
   - `https://denizyaman752-commits.github.io/` springt ohne Daten sofort zur neuen Site.
   - Mit vorhandenen Journal-/Paper-Daten erscheint die Mitnahme-Seite (Export + Weiter).

## Verhalten

- **Ohne Lotwise-Daten** in `localStorage`: sofortige Weiterleitung (Meta-Refresh + JavaScript), inkl. `?query` und `#anker`.
- **Mit Daten** (`lw_journal` mit Trades und/oder nicht-leerem Paper-Trading-Konto): Hinweisseite in der Nutzersprache, Knopf **„Meine Daten mitnehmen“** (Download `lotwise-migrate.json`) und **„Weiter zur neuen Seite“**.
- `sw.js` meldet den alten Service Worker ab und löscht Caches.
- Alle Redirect-Seiten haben `noindex` und `canonical` auf die neue URL.

## Hinweis

`lotwise-migrate.json` kannst du auf der neuen Site importieren (Willkommenshinweis / Import auf Journal und Practice).
