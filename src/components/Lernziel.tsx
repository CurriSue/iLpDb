import { useState } from "react";
import type { Lernziel as LernzielDaten } from "../types/lehrplan";

export default function Lernziel({ lernziel }: { lernziel: LernzielDaten }) {
  const [offen, setOffen] = useState(false);
  const sodix = lernziel.ressourcen?.sodix ?? [];
  const ais = lernziel.ressourcen?.aisChat ?? [];
  const panelId = `ressourcen-${lernziel.id}`;

  return (
    <li className="lernziel" style={{ listStyle: "none", marginBottom: "0.5rem" }}>
      <button
        type="button"
        className="lernziel-kopf"
        aria-expanded={offen}
        aria-controls={panelId}
        onClick={() => setOffen((v) => !v)}
      >
        <span>{lernziel.text}</span>
        <span className="badge">
          {sodix.length} Mediathek · {ais.length} KI
        </span>
      </button>
      {offen && (
        <div id={panelId} className="ressourcen">
          <section>
            <h4>Sodix Mediathek</h4>
            {sodix.length === 0 ? (
              <p>Keine Materialien hinterlegt.</p>
            ) : (
              <ul>
                {sodix.map((m) => (
                  <li key={m.url}>
                    <a href={m.url} target="_blank" rel="noreferrer">
                      {m.titel}
                    </a>
                    {m.typ && <> ({m.typ})</>}
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section>
            <h4>Vorschläge aus ais-chat.schule</h4>
            {ais.length === 0 ? (
              <p>Keine Vorschläge hinterlegt.</p>
            ) : (
              <ul>
                {ais.map((v) => (
                  <li key={v.titel}>
                    <strong>{v.art}:</strong>{" "}
                    {v.url ? (
                      <a href={v.url} target="_blank" rel="noreferrer">
                        {v.titel}
                      </a>
                    ) : (
                      v.titel
                    )}
                    {v.beschreibung && <p>{v.beschreibung}</p>}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </li>
  );
}
