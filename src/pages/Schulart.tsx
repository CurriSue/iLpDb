import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import FachKachel from "../components/FachKachel";
import { ladeIndex } from "../services/ladeDaten";
import { SCHULARTEN, SCHULSTUFEN, istSchulart, istSchulstufe, type IndexEintrag } from "../types/lehrplan";

export default function Schulart() {
  const { schulstufe, schulart } = useParams();
  const [eintraege, setEintraege] = useState<IndexEintrag[] | null>(null);
  const [fehler, setFehler] = useState<string | null>(null);

  useEffect(() => {
    ladeIndex()
      .then((index) => setEintraege(index.lehrplaene))
      .catch((err: Error) => setFehler(err.message));
  }, []);

  if (!istSchulstufe(schulstufe) || !istSchulart(schulart)) {
    return (
      <main>
        <p>Unbekannte Schulart.</p>
        <Link to="/">Zur Startseite</Link>
      </main>
    );
  }

  const faecher = (eintraege ?? []).filter((e) => e.schulstufe === schulstufe && e.schulart === schulart);

  return (
    <main>
      <Link to={`/${schulstufe}`}>← {SCHULSTUFEN[schulstufe]}</Link>
      <h1>{SCHULARTEN[schulart]}</h1>
      {fehler && <p role="alert">{fehler}</p>}
      {eintraege === null && !fehler && <p>Lade Fächer …</p>}
      {eintraege && faecher.length === 0 && <p>Für diese Schulart sind noch keine Lehrpläne hinterlegt.</p>}
      <div className="kacheln">
        {faecher.map((e) => (
          <FachKachel key={e.id} eintrag={e} />
        ))}
      </div>
    </main>
  );
}
