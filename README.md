# iLpDb

Prototyp einer interaktiven Lehrplandatenbank (Sachsen).

**Online:** https://currisue.github.io/iLpDb/

## Inhalt

- `index.html`: Frontend, übernommen aus dem curri-Projekt (generierte Ausgabe)
- `data/<fach>.js`: Fachdaten, werden beim Öffnen eines Faches nachgeladen
- `data/index.js`: ID-Index für Deep-Links

Enthalten: Sekundarstufe I, Oberschule (Biologie, Deutsch, Englisch, Geographie, Geschichte, Informatik, Mathematik, Physik).

Nicht enthalten: Grundschule (Lehrplandatei fehlerhaft).

## Aktualisierung

Die Dateien entstehen im curri-Projekt per Build-Schritt und werden hierher kopiert. Dieses Repository enthält keinen Build-Schritt.

## Veraltet

Das frühere React-Gerüst (`src/`, `public/`, `scripts/`, `schema/`, `docs/`, `package.json`, `vite.config.ts`, `tsconfig.json`) wird nicht mehr verwendet und kann entfernt werden.
