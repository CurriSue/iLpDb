# Datenmodell

Jede Lehrplan-Datei beschreibt **ein Fach an einer Schulart** und liegt unter
`public/data/lehrplaene/<schulstufe>/<schulart>/<fach>.json`. Sie folgt `schema/lehrplan.schema.json`.

## Hierarchie

```
Lehrplan
└── Lernbereich
    └── Kompetenz
        └── Lernziel
            └── ressourcen
                ├── sodix      (Materialien aus der Sodix Mediathek)
                └── aisChat    (KI-Vorschläge aus ais-chat.schule)
```

| Ebene | Pflichtfelder | Hinweis |
| --- | --- | --- |
| Lehrplan | `id`, `titel`, `schulstufe`, `schulart`, `fach`, `fachbezeichnung`, `status`, `quelle`, `klassenstufen`, `lernbereiche` | Metadaten entsprechen Ordner und Dateiname |
| Lernbereich | `id`, `titel`, `klassenstufen`, `kompetenzen` | Klassenstufen, in denen der Lernbereich gilt |
| Kompetenz | `id`, `titel`, `lernziele` | Gruppiert Lernziele |
| Lernziel | `id`, `text`, `klassenstufe` | Klick darauf zeigt die Ressourcen |

## Ressourcen

- **sodix**: Liste von Materialien mit `titel`, `url`, optional `typ`.
- **aisChat**: Liste von Vorschlägen mit `titel`, `art` (`Erarbeitung` oder `Übung`), optional `beschreibung` und `url`.

Ressourcen sind optional. Fehlen sie, zeigt die App „Keine Materialien hinterlegt“.

## IDs

- Format: Kleinbuchstaben, Ziffern und Bindestriche (z. B. `gs-mathematik`).
- Die `id` des Lehrplans ist projektweit eindeutig.
- Lernziel-IDs sind innerhalb einer Datei eindeutig (`validate.mjs` prüft das).

## Klassenstufen

- Format: `5/6`, `7/8`, `9` (Einzelstufe oder Paar).
- `klassenstufen` des Lehrplans bestimmt die Tabs in der App.
- Jede `klassenstufe` eines Lernziels muss in `klassenstufen` des Lehrplans vorkommen.

## Navigation (`index.json`)

`public/data/index.json` wird von `scripts/build-index.mjs` erzeugt und nicht von Hand bearbeitet. Der Workflow `validate.yml` erzeugt die Datei neu und bricht ab, wenn sie im Commit nicht aktuell ist.

## Status

- `entwurf`: Inhalte sind noch nicht gegen die Lehrplan-Datenbank und die Landesliste der Lehrpläne geprüft.
- `veroeffentlicht`: Inhalte sind geprüft und freigegeben.

## Quellen

Die Lehrplaninhalte stammen aus der Lehrplan-Datenbank des Freistaates Sachsen (https://www.schulportal.sachsen.de/lplandb/index.php). Die Landesliste der Lehrpläne ist die verbindliche Grundlage für die Prüfung.

## Offene Punkte

- Klassenstufen je Schulart gegen die Lehrplan-Datenbank prüfen (aktuell vorläufig gesetzt).
- Gymnasium: Der Ordner liegt laut Vorgabe unter `sek2/`. Die Klassen 5 bis 10 sind fachlich der Sekundarstufe I zuzuordnen. Die Einordnung muss geklärt werden.
- Die maschinenlesbare Struktur der Lehrplan-Datenbank mit diesem Modell abgleichen und Felder bei Bedarf anpassen.
- Zuordnung von Sodix-Materialien und ais-chat.schule-Vorschlägen zu den Lernzielen pflegen.
