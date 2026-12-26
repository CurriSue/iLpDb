import type { Index, Lehrplan } from "../types/lehrplan";

const basis = `${import.meta.env.BASE_URL}data`;

async function ladeJson<T>(url: string): Promise<T> {
  const antwort = await fetch(url);
  if (!antwort.ok) {
    throw new Error(`Laden fehlgeschlagen (${antwort.status}): ${url}`);
  }
  return (await antwort.json()) as T;
}

export function ladeIndex(): Promise<Index> {
  return ladeJson<Index>(`${basis}/index.json`);
}

/** @param pfad relativ zu public/data, z. B. lehrplaene/primar/grundschule/mathematik.json */
export function ladeLehrplan(pfad: string): Promise<Lehrplan> {
  return ladeJson<Lehrplan>(`${basis}/${pfad}`);
}
