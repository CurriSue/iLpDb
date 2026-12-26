export type Schulstufe = "primar" | "sek1" | "sek2";
export type Schulart = "grundschule" | "oberschule" | "gymnasium";

export const SCHULSTUFEN: Record<Schulstufe, string> = {
  primar: "Primarstufe",
  sek1: "Sekundarstufe I",
  sek2: "Sekundarstufe II",
};

export const SCHULARTEN: Record<Schulart, string> = {
  grundschule: "Grundschule",
  oberschule: "Oberschule",
  gymnasium: "Gymnasium",
};

export function istSchulstufe(wert: string | undefined): wert is Schulstufe {
  return wert !== undefined && wert in SCHULSTUFEN;
}

export function istSchulart(wert: string | undefined): wert is Schulart {
  return wert !== undefined && wert in SCHULARTEN;
}

export interface SodixMaterial {
  titel: string;
  url: string;
  typ?: string;
}

export interface AisVorschlag {
  titel: string;
  art: "Erarbeitung" | "Übung";
  beschreibung?: string;
  url?: string;
}

export interface Ressourcen {
  sodix?: SodixMaterial[];
  aisChat?: AisVorschlag[];
}

export interface Lernziel {
  id: string;
  text: string;
  klassenstufe: string;
  ressourcen?: Ressourcen;
}

export interface Kompetenz {
  id: string;
  titel: string;
  lernziele: Lernziel[];
}

export interface Lernbereich {
  id: string;
  titel: string;
  klassenstufen: string[];
  kompetenzen: Kompetenz[];
}

export interface Lehrplan {
  id: string;
  titel: string;
  schulstufe: Schulstufe;
  schulart: Schulart;
  fach: string;
  fachbezeichnung: string;
  status: "entwurf" | "veroeffentlicht";
  quelle: { name: string; url: string };
  klassenstufen: string[];
  lernbereiche: Lernbereich[];
}

export interface IndexEintrag {
  id: string;
  titel: string;
  schulstufe: Schulstufe;
  schulart: Schulart;
  fach: string;
  fachbezeichnung: string;
  status: Lehrplan["status"];
  pfad: string;
}

export interface Index {
  version: number;
  lehrplaene: IndexEintrag[];
}
