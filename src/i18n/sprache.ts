// Sprachen der Homepage. Deutsch liegt ohne Präfix unter /, jede weitere
// Sprache unter /<code>/. Neue Sprachen erst vor Werbung in dem Land
// (PL/FR/IT), siehe openspec der Homepage.
export const SPRACHEN = ['de', 'en'] as const;
export type Sprache = (typeof SPRACHEN)[number];
export const STANDARD: Sprache = 'de';

export const SPRACHNAME: Record<Sprache, string> = { de: 'Deutsch', en: 'English' };
export const OG_LOCALE: Record<Sprache, string> = { de: 'de_DE', en: 'en_GB' };

/** Sprache aus dem Pfad einer Seite. */
export function spracheAus(pfad: string): Sprache {
  const erstes = pfad.split('/')[1];
  return (SPRACHEN as readonly string[]).includes(erstes) && erstes !== STANDARD ? (erstes as Sprache) : STANDARD;
}

/** Pfad ohne Sprachpräfix, beginnt mit /. */
export function ohneSprache(pfad: string): string {
  const s = spracheAus(pfad);
  if (s === STANDARD) return pfad || '/';
  return pfad.slice(s.length + 1) || '/';
}

/** Interner Link in der gewünschten Sprache; Anker und Abfragen bleiben erhalten. */
export function link(sprache: Sprache, pfad: string): string {
  if (sprache === STANDARD) return pfad;
  return pfad === '/' ? `/${sprache}/` : `/${sprache}${pfad.startsWith('/') ? '' : '/'}${pfad}`;
}

/** Seiten, die es in jeder Sprache gibt (Sprachwechsel auf dieselbe Seite, hreflang). */
export function istZweisprachig(basis: string): boolean {
  const p = basis.replace(/\/$/, '');
  return p === '' || /^\/funktionen\/[^/]+$/.test(p) || ['/impressum', '/datenschutz', '/agb'].includes(p);
}
