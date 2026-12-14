# Umsatzberechnung 2027 – Vertriebs-Tool

Web-Tool als Ersatz für `Umsatzberechnung_2027.xlsx`. Läuft als geteiltes Artefakt in claude.ai,
mit gemeinsamer Datenbank und Rollen (Admin = nur der Eigentümer des Tools, Mitarbeitende = NDR, MGA, CFA).

- `index.html` – die komplette App (Erfassung, Dashboards, Team & Regeln, Excel-Export)
- `test/mock.js`, `test/run.js` – lokaler Test mit simulierter Datenbank (`node test/run.js <ausgabeordner>`)

Zugriffsregeln der Datenbank:
- `config/*` (Team, Faktoren): alle lesen, nur der Eigentümer schreibt
- `entries/<nutzer>/items/*`: jede Person liest/schreibt nur die eigenen Einträge, nur der Eigentümer sieht alle
- `requests/<nutzer>`: Zuordnungsanfrage „Wer bist du?“, der Eigentümer gibt frei
