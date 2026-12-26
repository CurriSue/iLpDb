import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import KlassenstufenTabs from "../components/KlassenstufenTabs";
import Lernbereich from "../components/Lernbereich";
import { ladeIndex, ladeLehrplan } from "../services/ladeDaten";
import type { Lehrplan as LehrplanDaten } from "../types/lehrplan";

export default function Lehrplan() {
  const { schulstufe, schulart, fach } = useParams();
  const [lehrplan, setLehrplan] = useState<LehrplanDaten | null>(null);
  const [klasse, setKlasse] = useState<string | null>(null);
  const [fehler, setFehler] = useState<string | null>(null);

  useEffect(() => {
    let aktiv = true;
    setLehrplan(null);
    setFehler(null);

    ladeIndex()
      .then(async (index) => {
        const treffer = index.lehrplaene.find(
          (e) => e.schulstufe === schulstufe && e.schulart === schulart && e.fach === fach,
        );
        if (!treffer) throw new Error("Dieser Lehrplan ist nicht verfügbar.");
        const daten = await ladeLehrplan(treffer.pfad);
        if (aktiv) {
          setLehrplan(daten);
          setKlasse(daten.klassenstufen[0] ?? null);
        }
      })
      .catch((err: Error) => {
        if (aktiv) setFehler(err.message);
      });

    return () => {
      aktiv = false;
    };
  }, [schulstufe, schulart, fach]);

  if (fehler) {
    return (
      <main>
        <Link to="/">← Startseite</Link>
        <p role="alert">{fehler}</p>
      </main>
    );
  }

  if (!lehrplan) {
    return (
      <main>
        <p>Lade Lehrplan …</p>
      </main>
    );
  }

  const statusText =
    lehrplan.status === "entwurf" ? "Entwurf – Inhalte noch nicht freigegeben" : "veröffentlicht";

  return (
    <main>
      <Link to={`/${schulstufe}/${schulart}`}>← Fächer</Link>
      <h1>{lehrplan.titel}</h1>
      <p className="hinweis">
        Status: {statusText}. Quelle:{" "}
        <a href={lehrplan.quelle.url} target="_blank" rel="noreferrer">
          {lehrplan.quelle.name}
        </a>
      </p>
      {klasse && lehrplan.klassenstufen.length > 0 && (
        <KlassenstufenTabs stufen={lehrplan.klassenstufen} aktiv={klasse} onWechseln={setKlasse} />
      )}
      {lehrplan.lernbereiche.length === 0 && <p>Für diesen Lehrplan sind noch keine Inhalte erfasst.</p>}
      {klasse &&
        lehrplan.lernbereiche.map((lb) => <Lernbereich key={lb.id} lernbereich={lb} klassenstufe={klasse} />)}
    </main>
  );
}
