import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const datenDir = path.join(root, "public/data/lehrplaene");
const schema = JSON.parse(await readFile(path.join(root, "schema/lehrplan.schema.json"), "utf8"));

const ajv = new Ajv2020({ allErrors: true, strict: true });
addFormats(ajv);
const pruefe = ajv.compile(schema);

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

const dateien = await jsonDateien(datenDir);
const gesehen = new Map();
let fehler = 0;

function melde(datei, nachricht) {
  console.error(`✖ ${datei}: ${nachricht}`);
  fehler++;
}

if (dateien.length === 0) melde("public/data/lehrplaene", "keine Lehrplan-Dateien gefunden");

for (const datei of dateien) {
  const rel = path.relative(root, datei);
  let daten;
  try {
    daten = JSON.parse(await readFile(datei, "utf8"));
  } catch (err) {
    melde(rel, `kein gültiges JSON (${err.message})`);
    continue;
  }

  if (!pruefe(daten)) {
    for (const e of pruefe.errors) melde(rel, `${e.instancePath || "/"} ${e.message}`);
    continue;
  }

  // Ordnerstruktur <schulstufe>/<schulart>/<fach>.json muss zu den Metadaten passen
  const [stufe, art, dateiname] = path.relative(datenDir, datei).split(path.sep);
  const fach = dateiname.slice(0, -".json".length);
  if (daten.schulstufe !== stufe || daten.schulart !== art || daten.fach !== fach) {
    melde(
      rel,
      `Pfad passt nicht zu den Metadaten (erwartet ${stufe}/${art}/${fach}, gefunden ${daten.schulstufe}/${daten.schulart}/${daten.fach})`,
    );
  }

  // IDs müssen projektweit eindeutig sein
  if (gesehen.has(daten.id)) melde(rel, `id "${daten.id}" ist bereits in ${gesehen.get(daten.id)} vergeben`);
  gesehen.set(daten.id, rel);

  // Lernziel-IDs innerhalb einer Datei eindeutig, Klassenstufen müssen im Lehrplan vorkommen
  const lernziele = daten.lernbereiche.flatMap((lb) => lb.kompetenzen.flatMap((k) => k.lernziele));
  const ids = lernziele.map((z) => z.id);
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) {
    melde(rel, `Lernziel-id "${id}" kommt mehrfach vor`);
  }
  for (const z of lernziele) {
    if (!daten.klassenstufen.includes(z.klassenstufe)) {
      melde(rel, `Lernziel "${z.id}": Klassenstufe ${z.klassenstufe} fehlt in klassenstufen`);
    }
  }
}

if (fehler > 0) {
  console.error(`\n${fehler} Fehler gefunden.`);
  process.exit(1);
}
console.log(`✔ ${dateien.length} Lehrplan-Datei(en) sind gültig.`);
