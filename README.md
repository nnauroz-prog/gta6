# gta6

Statischer Spiel-Guide für GTA 6: durchsuchbar, nach Kategorien filterbar, mit Fortschrittsanzeige (wird lokal im Browser gespeichert).

## Starten

Einfach `index.html` im Browser öffnen. Es gibt keine Build-Schritte und keine Abhängigkeiten.

## Inhalte pflegen

Alle Inhalte stehen in `data/guide.js`:

- `categories`: Kategorien für Filter und Badges.
- `entries`: einzelne Einträge mit `id`, `category`, `title`, `summary`, `details`, `tags`.

Die aktuellen Einträge sind **Platzhalter** (`placeholder: true`). Sie werden durch einen Hinweis im Interface markiert. Ersetze sie durch geprüfte Inhalte und entferne das Flag.

## Dateien

- `index.html`: Seitenstruktur
- `styles.css`: Styles inkl. Dark Mode
- `app.js`: Suche, Filter, Fortschritt
- `data/guide.js`: Inhalte
