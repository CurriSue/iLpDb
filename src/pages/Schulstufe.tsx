import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ladeIndex } from "../services/ladeDaten";
import { SCHULARTEN, SCHULSTUFEN, istSchulstufe, type IndexEintrag } from "../types/lehrplan";

export default function Schulstufe() {
  const { schulstufe } = useParams();
  const [eintraege, setEintraege] = useState<IndexEintrag[] | null>(null);
  const [fehler, setFehler] = useState<string | null>(null);

  useEffect(() => {
    ladeIndex()
      .then((index) => setEintraege(index.lehrplaene))
      .catch((err: Error) => setFehler(err.message));
  }, []);

  if (!istSchulstufe(schulstufe)) {
    return (
      <main>
        <p>Unbekannte Schulstufe.</p>
        <Link to="/">Zur Startseite</Link>
      </main>
    );
  }

  const arten = [...new Set((eintraege ?? []).filter((e) => e.schulstufe === schulstufe).map((e) => e.schulart))];

  return (
    <main>
      <Link to="/">← Startseite</Link>
      <h1>{SCHULSTUFEN[schulstufe]}</h1>
      {fehler && <p role="alert">{fehler}</p>}
      {eintraege === null && !fehler && <p>Lade Schularten …</p>}
      {eintraege && arten.length === 0 && <p>Für diese Schulstufe sind noch keine Lehrpläne hinterlegt.</p>}
      <nav className="kacheln" aria-label="Schularten">
        {arten.map((art) => (
          <Link key={art} to={`/${schulstufe}/${art}`} className="kachel">
            <strong>{SCHULARTEN[art]}</strong>
          </Link>
        ))}
      </nav>
    </main>
  );
}
