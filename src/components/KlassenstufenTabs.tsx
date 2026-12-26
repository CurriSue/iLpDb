type Props = {
  stufen: string[];
  aktiv: string;
  onWechseln: (stufe: string) => void;
};

export default function KlassenstufenTabs({ stufen, aktiv, onWechseln }: Props) {
  return (
    <div role="tablist" aria-label="Klassenstufen" className="tabs">
      {stufen.map((stufe) => {
        const ausgewaehlt = stufe === aktiv;
        return (
          <button
            key={stufe}
            type="button"
            role="tab"
            aria-selected={ausgewaehlt}
            className={ausgewaehlt ? "tab aktiv" : "tab"}
            onClick={() => onWechseln(stufe)}
          >
            Klasse {stufe}
          </button>
        );
      })}
    </div>
  );
}
