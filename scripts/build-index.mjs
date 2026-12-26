import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const datenWurzel = path.join(root, "public/data");
const datenDir = path.join(datenWurzel, "lehrplaene");
const indexDatei = path.join(datenWurzel, "index.json");
const STUFEN_REIHENFOLGE = ["primar", "sek1", "sek2"];

async function jsonDateien(verzeichnis) {
  const eintraege = await readdir(verzeichnis, { withFileTypes: true });
  const listen = await Promise.all(
    eintraege.map((e) => {
      const pfad = path.join(verzeichnis, e.name);
      if (e.isDirectory()) return jsonDateien(pfad);
      return e.name.endsWith(".json") ? [pfad] : [];
    }),
  );
  return listen.flat();
}

const lehrplaene = [];
for (const datei of await jsonDateien(datenDir)) {
  const daten = JSON.parse(await readFile(datei, "utf8"));
  lehrplaene.push({
    id: daten.id,
    titel: daten.titel,
    schulstufe: daten.schulstufe,
    schulart: daten.schulart,
    fach: daten.fach,
    fachbezeichnung: daten.fachbezeichnung,
    status: daten.status,
    pfad: path.relative(datenWurzel, datei).split(path.sep).join("/"),
  });
}

lehrplaene.sort(
  (a, b) =>
    STUFEN_REIHENFOLGE.indexOf(a.schulstufe) - STUFEN_REIHENFOLGE.indexOf(b.schulstufe) ||
    a.schulart.localeCompare(b.schulart) ||
    a.fach.localeCompare(b.fach),
);

await mkdir(datenWurzel, { recursive: true });
await writeFile(indexDatei, JSON.stringify({ version: 1, lehrplaene }, null, 2) + "\n", "utf8");
console.log(`✔ index.json mit ${lehrplaene.length} Eintrag/Einträgen geschrieben.`);
