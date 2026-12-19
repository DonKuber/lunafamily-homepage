// Daten für /onpremise aus dem ControlPanel, zur Bauzeit (wie fetchLegal.ts).
// Adressen stehen nur dort; fehlt eine, zeigt die Seite keinen Befehl.
const APP = 'LF_ONPREM';

export interface OnpremAdressen {
  installUrl: string | null;
}

export interface OnpremPaket {
  name: string;
  beschreibung: string | null;
  monatlich: string;
  jaehrlich: string | null;
}

/** Öffentliche Basis der On-Premise-Routen des Lizenzservers. */
const onpremBasis: string | null = import.meta.env.CP_API_BASE_URL
  ? `${String(import.meta.env.CP_API_BASE_URL).replace(/\/+$/, '')}/onprem/v1`
  : null;

async function hole<T>(pfad: string): Promise<T | null> {
  if (!onpremBasis) {
    console.warn('[onprem] CP_API_BASE_URL fehlt');
    return null;
  }
  try {
    const res = await fetch(`${onpremBasis}${pfad}?appIdentifier=${APP}`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch (e) {
    console.warn(`[onprem] ${pfad} nicht erreichbar (${e instanceof Error ? e.message : String(e)})`);
    return null;
  }
}

/**
 * Nur eine vollständige https-Adresse ohne Zeichen, die im Terminal etwas
 * bewirken. Liefert das CP nur den Host (z. B. https://get.lunafamily.eu),
 * hängt die Seite /install.sh an — dorthin leitet get.lunafamily.eu weiter,
 * ebenso …/install.sh.cosign.bundle.
 */
export function sichereAdresse(wert: unknown): string | null {
  if (typeof wert !== 'string') return null;
  const nurHost = /^https:\/\/[a-z0-9.-]+\/?$/.test(wert);
  const adresse = nurHost ? `${wert.replace(/\/+$/, '')}/install.sh` : wert;
  return /^https:\/\/[a-z0-9.-]+\/[A-Za-z0-9._/-]+$/.test(adresse) ? adresse : null;
}

export async function fetchOnpremAdressen(): Promise<OnpremAdressen> {
  const a = await hole<{ installUrl?: unknown }>('/self-service/addresses');
  return { installUrl: sichereAdresse(a?.installUrl) };
}

interface CpPaket {
  displayName?: string | null;
  name: string;
  shortDescription?: string | null;
  category?: string | null;
  isActive?: boolean;
  monthlyGrossPrice?: number | null;
  yearlyGrossPrice?: number | null;
  currency?: string | null;
  displayOrder?: number | null;
}

/** Bestellbare Hauptpakete mit Bruttopreisen; Zusatzpakete bucht man später in LunaFamily. Ohne Antwort leer. */
export async function fetchOnpremPakete(): Promise<OnpremPaket[]> {
  const a = await hole<{ packages?: CpPaket[] }>('/packages');
  const preis = (wert: number, waehrung: string) =>
    new Intl.NumberFormat('de-DE', { style: 'currency', currency: waehrung }).format(wert);
  return (a?.packages ?? [])
    .filter((p) => p.isActive !== false && p.category === 'MAIN_PACKAGE' && typeof p.monthlyGrossPrice === 'number')
    .sort((x, y) => (x.displayOrder ?? 0) - (y.displayOrder ?? 0))
    .map((p) => {
      const waehrung = p.currency || 'EUR';
      return {
        name: p.displayName || p.name,
        beschreibung: p.shortDescription ?? null,
        monatlich: p.monthlyGrossPrice ? preis(p.monthlyGrossPrice, waehrung) : 'kostenlos',
        jaehrlich: p.yearlyGrossPrice ? preis(p.yearlyGrossPrice, waehrung) : null,
      };
    });
}
