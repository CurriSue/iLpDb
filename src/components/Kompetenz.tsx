import type { Kompetenz as KompetenzDaten } from "../types/lehrplan";
import Lernziel from "./Lernziel";

export default function Kompetenz({ kompetenz, klassenstufe }: { kompetenz: KompetenzDaten; klassenstufe: string }) {
  const ziele = kompetenz.lernziele.filter((z) => z.klassenstufe === klassenstufe);
  if (ziele.length === 0) return null;

  return (
    <section className="kompetenz">
      <h3>{kompetenz.titel}</h3>
      <ul style={{ padding: 0 }}>
        {ziele.map((z) => (
          <Lernziel key={z.id} lernziel={z} />
        ))}
      </ul>
    </section>
  );
}
