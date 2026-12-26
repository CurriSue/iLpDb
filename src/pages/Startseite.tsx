import { Link } from "react-router-dom";
import { SCHULSTUFEN, type Schulstufe } from "../types/lehrplan";

export default function Startseite() {
  return (
    <main>
      <h1>Interaktive Lehrplandatenbank</h1>
      <p>
        Wählen Sie eine Schulstufe. Klicken Sie anschließend auf ein Lernziel, um passende Materialien aus der
        Sodix Mediathek und KI-Vorschläge von ais-chat.schule zu sehen.
      </p>
      <nav className="kacheln" aria-label="Schulstufen">
        {(Object.keys(SCHULSTUFEN) as Schulstufe[]).map((id) => (
          <Link key={id} to={`/${id}`} className="kachel">
            <strong>{SCHULSTUFEN[id]}</strong>
          </Link>
        ))}
      </nav>
    </main>
  );
}
