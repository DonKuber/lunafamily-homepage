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

/**
 * Englische Rechtstexte aus dem CP (legal-pages?lang=en). Solange sie dort
 * fehlen, gibt es keine /en/impressum usw.; die englische Seite verlinkt die
 * deutschen Rechtstexte mit Hinweis (Kuba 2026-12-16: ohne Rechtstexte
 * starten). Auf true gesetzt, ist der Abruf streng: fehlt eine englische
 * Fassung, bricht der Bau ab.
 */
export const ENGLISCHE_RECHTSTEXTE = false;

export const RECHTSSEITEN = ['/impressum', '/datenschutz', '/agb'] as const;

/** Link auf einen Rechtstext: deutsch, solange es die Sprachfassung nicht gibt. */
export function rechtsLink(sprache: Sprache, pfad: (typeof RECHTSSEITEN)[number]): string {
  return ENGLISCHE_RECHTSTEXTE ? link(sprache, pfad) : pfad;
}

/** Seiten, die es in jeder Sprache gibt (Sprachwechsel auf dieselbe Seite, hreflang). */
export function istZweisprachig(basis: string): boolean {
  const p = basis.replace(/\/$/, '');
  return p === '' || p === '/preise' || /^\/funktionen\/[^/]+$/.test(p) || (ENGLISCHE_RECHTSTEXTE && (RECHTSSEITEN as readonly string[]).includes(p));
}
