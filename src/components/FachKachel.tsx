import { Link } from "react-router-dom";
import type { IndexEintrag } from "../types/lehrplan";

export default function FachKachel({ eintrag }: { eintrag: IndexEintrag }) {
  return (
    <Link to={`/${eintrag.schulstufe}/${eintrag.schulart}/${eintrag.fach}`} className="kachel">
      <strong>{eintrag.fachbezeichnung}</strong>
      <span className="hinweis">{eintrag.status === "entwurf" ? "Entwurf" : "Veröffentlicht"}</span>
    </Link>
  );
}
