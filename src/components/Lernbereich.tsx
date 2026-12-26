import type { Lernbereich as LernbereichDaten } from "../types/lehrplan";
import Kompetenz from "./Kompetenz";

export default function Lernbereich({ lernbereich, klassenstufe }: { lernbereich: LernbereichDaten; klassenstufe: string }) {
  if (!lernbereich.klassenstufen.includes(klassenstufe)) return null;

  return (
    <article className="lernbereich">
      <h2>{lernbereich.titel}</h2>
      {lernbereich.kompetenzen.map((k) => (
        <Kompetenz key={k.id} kompetenz={k} klassenstufe={klassenstufe} />
      ))}
    </article>
  );
}
