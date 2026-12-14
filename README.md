# Umsatzberechnung 2027 – Vertriebs-Tool

Web-Tool als Ersatz für `Umsatzberechnung_2027.xlsx`. Läuft als geteiltes Artefakt in claude.ai,
mit gemeinsamer Datenbank und Rollen (Admin = Vertriebsleitung, Mitarbeitende = NDR, MGA, CFA).

- `index.html` – die komplette App (Erfassung, Dashboards, Team & Regeln, Excel-Export)
- `test/mock.js`, `test/run.js` – lokaler Test mit simulierter Datenbank (`node test/run.js <ausgabeordner>`)

Zugriffsregeln der Datenbank:
- `config/*` (Team, Faktoren): alle lesen, nur Admins schreiben
- `entries/<nutzer>/items/*`: jede Person liest/schreibt nur die eigenen Einträge, Admins alle
- `requests/<nutzer>`: Zuordnungsanfrage „Wer bist du?“, Admins geben frei
