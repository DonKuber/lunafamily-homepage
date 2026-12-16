export interface LegalPages {
  programId: string;
  impressumText?: string;
  privacyPolicyText?: string;
  agbText?: string;
  cookiePolicyText?: string;
  lastUpdatedAt?: string;

  // Firmen-Pflichtangaben (aufgelöst über Program.myBusinessId → LegalSettings im
  // ControlPanel) — Quelle für Impressum + "Verantwortlicher"-Block im Datenschutz.
  companyName?: string;
  managingDirector?: string;
  street?: string;
  postalCode?: string;
  city?: string;
  phone?: string;
  email?: string;
  website?: string;
  registryCourt?: string;
  registryNumber?: string;
  vatId?: string;
  wirtschaftsIdNr?: string;
}

export async function fetchLegalPages(): Promise<LegalPages | null> {
  const base = import.meta.env.CP_API_BASE_URL;
  const programId = import.meta.env.LUNAFAMILY_PROGRAM_ID;

  if (!base || !programId) {
    console.warn('[legal] CP_API_BASE_URL oder LUNAFAMILY_PROGRAM_ID fehlt');
    return null;
  }

  try {
    const res = await fetch(`${base}/programs/homepage/${programId}/legal-pages`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as LegalPages;
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.warn(`[legal] API nicht erreichbar (${msg}), Fallback-Platzhalter wird angezeigt`);
    return null;
  }
}

/** Dokumentarten wie im CP (`textLanguages`), je Seite der Homepage. */
export const RECHTSTEXTE = {
  impressum: { art: 'IMPRESSUM', feld: 'impressumText' },
  datenschutz: { art: 'PRIVACY', feld: 'privacyPolicyText' },
  agb: { art: 'AGB', feld: 'agbText' },
} as const;
export type Rechtstext = keyof typeof RECHTSTEXTE;

interface LegalPagesMitSprache extends LegalPages {
  language?: string;
  /** Je Dokumentart die gelieferte Sprache, z. B. { AGB: "en", PRIVACY: "de" } */
  textLanguages?: Record<string, string>;
  /** Texte ohne Fassung in der angefragten Sprache (CP, nur mit ?lang=) */
  missing?: string[];
}

const streng = new Map<string, Promise<LegalPagesMitSprache>>();

/**
 * Rechtstexte in einer anderen Sprache als Deutsch, streng: Ohne CP-Antwort,
 * ohne Text oder wenn das CP für einen Text eine andere Sprache meldet
 * (Rückfall auf Deutsch), bricht der Bau ab. Kein deutscher Ersatz und kein
 * Platzhalter auf einer fremdsprachigen Seite (Betreiber 2026-12-16).
 */
export function fetchLegalPagesStreng(lang: string): Promise<LegalPagesMitSprache> {
  let p = streng.get(lang);
  if (!p) {
    p = holeStreng(lang);
    streng.set(lang, p);
  }
  return p;
}

async function holeStreng(lang: string): Promise<LegalPagesMitSprache> {
  const base = import.meta.env.CP_API_BASE_URL;
  const programId = import.meta.env.LUNAFAMILY_PROGRAM_ID;
  if (!base || !programId) throw new Error(`[legal:${lang}] CP_API_BASE_URL oder LUNAFAMILY_PROGRAM_ID fehlt`);
  const res = await fetch(
    `${base}/programs/homepage/${encodeURIComponent(programId)}/legal-pages?lang=${encodeURIComponent(lang)}`,
    { signal: AbortSignal.timeout(8000) },
  );
  if (!res.ok) throw new Error(`[legal:${lang}] CP antwortet HTTP ${res.status}`);
  const daten = (await res.json()) as LegalPagesMitSprache;
  // Ohne Feld missing kennt das CP ?lang= nicht und lieferte Deutsch.
  if (!Array.isArray(daten.missing)) throw new Error(`[legal:${lang}] CP-Antwort ohne missing – kennt die Route ?lang=?`);
  const fehlt = [
    ...daten.missing.map((m) => `${m} fehlt`),
    ...Object.values(RECHTSTEXTE)
      .filter(({ art, feld }) => (daten.textLanguages && daten.textLanguages[art] !== lang) || !String(daten[feld] ?? '').trim())
      .map(({ art }) => `${art}=${daten.textLanguages?.[art] ?? 'leer'}`),
  ];
  if (fehlt.length) throw new Error(`[legal:${lang}] Keine ${lang}-Fassung im CP: ${fehlt.join(', ')}`);
  return daten;
}
