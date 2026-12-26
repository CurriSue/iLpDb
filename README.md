# iLpDb – interaktive Lehrplandatenbank

Prototyp zur Weiterentwicklung der dynamischen Lehrplan-Datenbank des Freistaates Sachsen (https://www.schulportal.sachsen.de/lplandb/index.php).

Ziel: Durch Klick auf ein Lernziel wird sichtbar, welche Materialien aus der **Sodix Mediathek** genutzt werden können und welche KI-generierten Vorschläge für Erarbeitung und Übung in **ais-chat.schule** zur Verfügung stehen.

## Live-Version

Die App wird über GitHub Pages veröffentlicht und ist unter folgender Adresse aufrufbar:

**https://currisue.github.io/iLpDb/**

Die `index.html` wird dabei automatisch ausgeliefert. Da es sich um ein Projekt-Repository handelt, liegt die App unter dem Pfad `/iLpDb/` und nicht direkt unter `currisue.github.io`. Die Veröffentlichung erfolgt bei jedem Push auf `main` über `.github/workflows/deploy.yml`.

## Struktur

- `public/data/lehrplaene/` – Lehrplan-Dateien als JSON (`<schulstufe>/<schulart>/<fach>.json`)
- `public/data/index.json` – wird aus den Lehrplan-Dateien erzeugt (Navigation)
- `schema/lehrplan.schema.json` – JSON-Schema für die Lehrplan-Dateien
- `scripts/validate.mjs` – prüft alle Lehrplan-Dateien gegen das Schema
- `scripts/build-index.mjs` – erzeugt `public/data/index.json`
- `src/` – React-App (Vite + TypeScript)
- `docs/datenmodell.md` – Beschreibung des Datenmodells
- `.github/workflows/validate.yml` – prüft bei jedem Push/Pull Request die Daten
- `.github/workflows/deploy.yml` – veröffentlicht die App (GitHub Pages)

## Lokal starten

```bash
npm install
node scripts/build-index.mjs
npm run dev
```

## Daten prüfen

```bash
node scripts/validate.mjs
node scripts/build-index.mjs
```

`validate.yml` bricht ab, wenn eine Datei nicht zum Schema passt oder `public/data/index.json` nicht aktuell ist.

## Datenmodell

Siehe [docs/datenmodell.md](docs/datenmodell.md).

## Status

Prototyp. Die Lehrplan-Dateien enthalten derzeit nur Metadaten; die Lernbereiche und Lernziele müssen aus der Lehrplan-Datenbank übernommen und gegen die Landesliste der Lehrpläne geprüft werden. Solange der Status `entwurf` ist, sind die Inhalte nicht freigegeben.
