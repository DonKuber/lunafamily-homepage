// Preise und Paketvergleich für /preise.
//
// Quelle sind die Pakete, die LunaFamily selbst aus dem ControlPanel bezieht
// (öffentliche Route GET /api/registration/plans der App). Die Seite wird zur
// Bauzeit damit gefüllt und lädt die Daten beim Aufruf im Browser neu: Ändert
// sich im CP ein Preis, ein Paket oder ein Modul, zeigt die Seite das ohne
// neuen Homepage-Bau.
//
// Ob ein Modul nur On-Premise läuft, steht im On-Premise-Katalog des CP
// (deploymentScope je Modul, Route /onprem/v1/packages). Der CP erlaubt dafür
// keinen Abruf aus dem Browser, deshalb kommt dieser Teil zur Bauzeit.
// Bereiche, die es noch nicht als Modul gibt, aber nur On-Premise geben wird
// (Gesundheit, Schule, Kalorientracking), kommen aus data/features.ts.
//
// Die Funktionen hier laufen im Bau (Astro) und im Browser – kein Node, kein DOM.

import type { Sprache } from '../i18n/sprache';

export const PLAENE_URL = 'https://app.lunafamily.eu/api/registration/plans';

// ── Rohdaten ────────────────────────────────────────────────────────────────

export interface CloudPlan {
  id: string;
  planId?: string | null;
  name: string;
  description?: string | null;
  category?: string | null;
  displayOrder?: number | null;
  isActive?: boolean;
  isPublic?: boolean;
  isFeatured?: boolean;
  modules?: { moduleKey: string; moduleName?: string | null; isActive?: boolean }[];
  limits?: { maxUsers?: number | null; maxStorageMB?: number | null; maxContacts?: number | null; maxCompanies?: number | null } | null;
  pricing?: { grossMonthly?: number | null; monthly?: number | null; currency?: string | null; vatRate?: number | null; priceMode?: string | null } | null;
}

/** Was aus dem On-Premise-Katalog gebraucht wird, zur Bauzeit verdichtet. */
export interface OnpremAuszug {
  /** Modulschlüssel → CLOUD | ONPREM | BOTH */
  bereich: Record<string, string>;
  /** CP-Paket-Id (= planId der App) → Modulschlüssel im On-Premise-Paket */
  pakete: Record<string, string[]>;
  /** Modulschlüssel → Name */
  namen: Record<string, string>;
}

/** Nur-On-Premise-Bereiche aus data/features.ts (noch keine CP-Module). */
export interface KommendeZeile {
  name: string;
  /** Gesetzt, solange es noch nicht verfügbar ist (Demnächst, Geplant …). */
  status?: string;
}

// ── Modell ──────────────────────────────────────────────────────────────────

export type Zelle = 'ja' | 'nein' | 'onprem' | 'cloud' | 'zusatz';

export interface Paket {
  name: string;
  beschreibung: string;
  preis: number;
  waehrung: string;
  benutzer: number | null;
  speicherMB: number | null;
  kontakte: number | null;
  firmen: number | null;
  hervorgehoben: boolean;
}

export interface Zusatz {
  name: string;
  beschreibung: string;
  preis: number;
  waehrung: string;
}

export interface Modell {
  pakete: Paket[];
  zeilen: { name: string; zellen: Zelle[]; status?: string; gruppe?: string; key?: string }[];
  zusaetze: Zusatz[];
  mwst: number | null;
}

const preisVon = (p: CloudPlan) => Number(p.pricing?.grossMonthly ?? p.pricing?.monthly ?? 0) || 0;
const sichtbar = (p: CloudPlan) => p.isActive !== false && p.isPublic !== false;

// Englische Modulnamen; fehlt einer, steht der Name aus dem CP da.
const MODUL_EN: Record<string, string> = {
  ai: 'AI assistant', calendar: 'Calendar', companies: 'Companies', contacts: 'Contacts', contracts: 'Contracts',
  'document-inbox': 'Document inbox', documents: 'Documents', 'financial-overview': 'Financial overview',
  'integration-caldav': 'CalDAV', 'integration-carddav': 'CardDAV', inventory: 'Inventory', letters: 'Letters',
  'mail-history': 'Email history', mails: 'Email', scanner: 'Scanner', shopping: 'Shopping list', tasks: 'Tasks',
  workflows: 'Workflows', diary: 'Diary', loans: 'Loans', statistics: 'Statistics', fritzbox: 'FRITZ!Box',
  'phone-calls': 'Phone calls', manuals: 'Manuals', correspondence: 'Correspondence', 'family-members': 'Family members',
  integrations: 'Integrations', templates: 'Templates', paperless: 'Paperless-ngx',
};

// Oberbegriffe der Vergleichstabelle, in dieser Reihenfolge. Module, die hier
// fehlen (neu im CP), landen unter „Weitere Module“ – die Seite bricht nicht.
export const GRUPPEN: { id: string; de: string; en: string; module: string[] }[] = [
  { id: 'planen', de: 'Planen & Organisieren', en: 'Planning & organising', module: ['calendar', 'tasks', 'workflows', 'statistics'] },
  { id: 'familie', de: 'Familie & Kontakte', en: 'Family & contacts', module: ['family-members', 'contacts', 'companies', 'diary'] },
  { id: 'dokumente', de: 'Dokumente & Briefe', en: 'Documents & letters', module: ['documents', 'document-inbox', 'scanner', 'paperless', 'letters', 'templates', 'correspondence', 'manuals'] },
  { id: 'haushalt', de: 'Finanzen & Haushalt', en: 'Finances & household', module: ['financial-overview', 'contracts', 'loans', 'inventory', 'shopping'] },
  { id: 'kommunikation', de: 'Kommunikation', en: 'Communication', module: ['mails', 'mail-history', 'phone-calls'] },
  { id: 'verbindungen', de: 'KI & Verbindungen', en: 'AI & connections', module: ['ai', 'integrations', 'integration-caldav', 'integration-carddav', 'fritzbox'] },
];
const WEITERE = { id: 'weitere', de: 'Weitere Module', en: 'More modules' };

function gruppeVon(key: string): string {
  return GRUPPEN.find((g) => g.module.includes(key))?.id ?? WEITERE.id;
}

export function baueModell(plaene: CloudPlan[], onprem: OnpremAuszug | null, kommend: KommendeZeile[], sprache: Sprache): Modell {
  const haupt = plaene
    .filter((p) => sichtbar(p) && p.category === 'MAIN_PACKAGE')
    .sort((a, b) => preisVon(a) - preisVon(b) || (a.limits?.maxStorageMB ?? 0) - (b.limits?.maxStorageMB ?? 0) || (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

  const name = (key: string, cpName?: string | null) =>
    (sprache === 'en' ? MODUL_EN[key] : undefined) ?? cpName ?? onprem?.namen[key] ?? key;

  // Alle Module, die in einem Paket stecken (Cloud oder On-Premise), einmal.
  const namen = new Map<string, string>();
  for (const p of plaene.filter(sichtbar)) {
    for (const m of p.modules ?? []) if (m.isActive !== false && !namen.has(m.moduleKey)) namen.set(m.moduleKey, name(m.moduleKey, m.moduleName));
  }
  for (const keys of Object.values(onprem?.pakete ?? {})) for (const k of keys) if (!namen.has(k)) namen.set(k, name(k));

  // Module, die man über ein Zusatzpaket (z. B. Paperless) dazubuchen kann
  const zusatzModule = new Set(
    plaene.filter((p) => sichtbar(p) && p.category !== 'MAIN_PACKAGE').flatMap((p) => (p.modules ?? []).filter((m) => m.isActive !== false).map((m) => m.moduleKey)),
  );
  const sortierer = new Intl.Collator(sprache === 'en' ? 'en' : 'de');
  const zeilen: Modell['zeilen'] = [...namen.entries()]
    .sort((a, b) => sortierer.compare(a[1], b[1]))
    .map(([key, n]) => ({
      key,
      gruppe: gruppeVon(key),
      name: n,
      zellen: haupt.map((p): Zelle => {
        const bereich = onprem?.bereich[key] ?? 'BOTH';
        const inCloud = (p.modules ?? []).some((m) => m.moduleKey === key && m.isActive !== false) && bereich !== 'ONPREM';
        if (inCloud) return bereich === 'CLOUD' ? 'cloud' : 'ja';
        const inOnprem = p.planId ? (onprem?.pakete[p.planId] ?? []).includes(key) : false;
        if (inOnprem || bereich === 'ONPREM') return 'onprem';
        return zusatzModule.has(key) ? 'zusatz' : 'nein';
      }),
    }));
  for (const k of kommend) {
    if (namen.has(k.name) || [...namen.values()].includes(k.name)) continue;
    zeilen.push({ name: k.name, zellen: haupt.map((): Zelle => 'onprem'), status: k.status });
  }

  const zusaetze = plaene
    .filter((p) => sichtbar(p) && p.category !== 'MAIN_PACKAGE' && preisVon(p) > 0)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
    .map((p) => ({ name: p.name, beschreibung: p.description ?? '', preis: preisVon(p), waehrung: p.pricing?.currency || 'EUR' }));

  return {
    pakete: haupt.map((p) => ({
      name: p.name,
      beschreibung: p.description ?? '',
      preis: preisVon(p),
      waehrung: p.pricing?.currency || 'EUR',
      benutzer: p.limits?.maxUsers ?? null,
      speicherMB: p.limits?.maxStorageMB ?? null,
      kontakte: p.limits?.maxContacts ?? null,
      firmen: p.limits?.maxCompanies ?? null,
      hervorgehoben: Boolean(p.isFeatured),
    })),
    zeilen,
    zusaetze,
    mwst: haupt.find((p) => p.pricing?.vatRate != null)?.pricing?.vatRate ?? null,
  };
}

// ── Darstellung ─────────────────────────────────────────────────────────────

export const TEXT = {
  de: {
    titel: 'Preise',
    untertitel: 'Alle Pakete und Module im Überblick – monatlich kündbar.',
    modul: 'Modul',
    proMonat: '/ Monat',
    kostenlos: 'kostenlos',
    benutzer: 'Benutzer',
    speicher: 'Speicher',
    kontakte: 'Kontakte',
    firmen: 'Firmen',
    module: 'Enthaltene Module',
    kommend: 'In Planung, nur On-Premise',
    ja: 'enthalten',
    nein: 'nicht enthalten',
    onprem: 'nur in der On-Premise-Version',
    cloud: 'nur in der Cloud',
    zusatz: 'als Zusatzpaket buchbar',
    zusatzTitel: 'Zusätzlich buchbar',
    zusatzText: 'Zu jedem Paket monatlich dazu buchbar.',
    hinweis: (mwst: number | null) =>
      `Alle Preise ${mwst != null ? `inkl. ${mwst} % MwSt.` : 'brutto'}, monatliche Abrechnung, monatlich kündbar.`,
    legende: 'Zeichen',
    live: 'Preise und Module kommen direkt aus LunaFamily und sind immer aktuell.',
    fehlt: 'Die Preise konnten gerade nicht geladen werden. Bitte versucht es später noch einmal.',
    starten: 'Kostenlos starten',
  },
  en: {
    titel: 'Pricing',
    untertitel: 'All packages and modules at a glance – cancel monthly.',
    modul: 'Module',
    proMonat: '/ month',
    kostenlos: 'free',
    benutzer: 'Users',
    speicher: 'Storage',
    kontakte: 'Contacts',
    firmen: 'Companies',
    module: 'Included modules',
    kommend: 'Planned, On-Premise only',
    ja: 'included',
    nein: 'not included',
    onprem: 'On-Premise version only',
    cloud: 'cloud only',
    zusatz: 'available as add-on',
    zusatzTitel: 'Add-ons',
    zusatzText: 'Can be added to any package, billed monthly.',
    hinweis: (mwst: number | null) =>
      `All prices ${mwst != null ? `incl. ${mwst} % VAT` : 'gross'}, billed monthly, cancel monthly.`,
    legende: 'Legend',
    live: 'Prices and modules come straight from LunaFamily and are always up to date.',
    fehlt: 'Prices could not be loaded right now. Please try again later.',
    starten: 'Start for free',
  },
} as const;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function preisText(wert: number, waehrung: string, sprache: Sprache): string {
  if (!wert) return TEXT[sprache].kostenlos;
  return new Intl.NumberFormat(sprache === 'en' ? 'en-IE' : 'de-DE', { style: 'currency', currency: waehrung, minimumFractionDigits: wert % 1 ? 2 : 0 }).format(wert);
}

function speicherText(mb: number | null, sprache: Sprache): string {
  if (mb == null) return '–';
  const gb = mb / 1024;
  return `${new Intl.NumberFormat(sprache === 'en' ? 'en' : 'de-DE', { maximumFractionDigits: 1 }).format(gb)} GB`;
}

const SYMBOL: Record<Zelle, string> = {
  ja: '<svg class="w-5 h-5 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  nein: '<svg class="w-4 h-4 text-muted-foreground/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  onprem: '<svg class="w-5 h-5 text-stone-600 dark:text-stone-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg>',
  zusatz: '<svg class="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  cloud: '<svg class="w-5 h-5 text-sky-600 dark:text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
};

export function symbol(z: Zelle): string {
  return SYMBOL[z];
}

/** Vergleichstabelle als HTML (Bau und Browser). */
export function tabelleHtml(m: Modell, sprache: Sprache): string {
  const t = TEXT[sprache];
  const zelle = (z: Zelle) => `<td class="px-1 sm:px-3 py-2.5 text-center"><span class="inline-flex justify-center" title="${esc(t[z])}">${SYMBOL[z]}<span class="sr-only">${esc(t[z])}</span></span></td>`;
  const kopf = m.pakete
    .map(
      (p) => `<th scope="col" class="px-1 sm:px-3 py-4 align-bottom min-w-[5rem] sm:min-w-[9.5rem] ${p.hervorgehoben ? 'bg-primary/5' : ''}">
        <div class="font-display text-sm sm:text-base font-semibold text-foreground">${esc(p.name)}</div>
        <div class="mt-1"><span class="text-base sm:text-2xl font-bold text-foreground">${esc(preisText(p.preis, p.waehrung, sprache))}</span>${p.preis ? `<span class="block sm:inline text-xs text-muted-foreground"> ${t.proMonat}</span>` : ''}</div>
      </th>`,
    )
    .join('');
  const grenze = (label: string, werte: string[]) =>
    `<tr class="border-t border-border"><th scope="row" class="lf-erste px-3 sm:px-4 py-2.5 text-left font-medium text-foreground">${label}</th>${werte.map((w) => `<td class="px-1 sm:px-3 py-2.5 text-center text-foreground">${esc(w)}</td>`).join('')}</tr>`;
  const zahl = (n: number | null) => (n == null ? '–' : String(n));
  const gruppe = (label: string) =>
    `<tr class="border-t border-border bg-muted/40"><th scope="rowgroup" colspan="${m.pakete.length + 1}" class="lf-erste px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">${label}</th></tr>`;
  const modulZeilen = (zeilen: Modell['zeilen']) =>
    zeilen
      .map(
        (r) =>
          `<tr class="border-t border-border hover:bg-muted/30"><th scope="row" class="lf-erste px-3 sm:px-4 py-2.5 text-left font-normal text-foreground">${esc(r.name)}${r.status ? ` <span class="ml-1 text-xs text-muted-foreground">(${esc(r.status)})</span>` : ''}</th>${r.zellen.map(zelle).join('')}</tr>`,
      )
      .join('');
  // Module je Oberbegriff, in der Reihenfolge von GRUPPEN; innerhalb wie im Oberbegriff aufgeführt.
  const jetzt = m.zeilen.filter((r) => !r.status);
  const spaeter = m.zeilen.filter((r) => r.status);
  const bloecke = [...GRUPPEN, WEITERE]
    .map((g) => {
      const reihe = 'module' in g ? (g.module as string[]) : [];
      const zeilen = jetzt
        .filter((r) => r.gruppe === g.id)
        .sort((a, b) => {
          const ia = reihe.indexOf(a.key ?? ''), ib = reihe.indexOf(b.key ?? '');
          return ia === ib ? a.name.localeCompare(b.name) : (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
        });
      return zeilen.length ? gruppe(g[sprache]) + modulZeilen(zeilen) : '';
    })
    .join('');
  return `<table class="w-full text-sm border-collapse">
    <thead><tr><th scope="col" class="lf-erste px-4 py-4 text-left align-bottom text-xs font-semibold uppercase tracking-wider text-muted-foreground">${t.modul}</th>${kopf}</tr></thead>
    <tbody>
      ${grenze(t.benutzer, m.pakete.map((p) => zahl(p.benutzer)))}
      ${grenze(t.speicher, m.pakete.map((p) => speicherText(p.speicherMB, sprache)))}
      ${grenze(t.kontakte, m.pakete.map((p) => zahl(p.kontakte)))}
      ${grenze(t.firmen, m.pakete.map((p) => zahl(p.firmen)))}
      ${bloecke}
      ${spaeter.length ? gruppe(t.kommend) + modulZeilen(spaeter) : ''}
    </tbody>
  </table>`;
}

/** Karten der Zusatzpakete als HTML (Bau und Browser). */
export function zusaetzeHtml(m: Modell, sprache: Sprache): string {
  const t = TEXT[sprache];
  return m.zusaetze
    .map(
      (z) => `<div class="rounded-kachel border border-border bg-card p-5 flex flex-col">
        <div class="flex items-baseline justify-between gap-3">
          <h3 class="font-display font-semibold text-foreground">${esc(z.name)}</h3>
          <p class="whitespace-nowrap"><span class="text-lg font-bold text-foreground">${esc(preisText(z.preis, z.waehrung, sprache))}</span><span class="text-xs text-muted-foreground"> ${t.proMonat}</span></p>
        </div>
        ${z.beschreibung ? `<p class="mt-2 text-sm text-muted-foreground leading-relaxed">${esc(z.beschreibung)}</p>` : ''}
      </div>`,
    )
    .join('');
}

/** Paketbeschreibungen als Karten (Bau und Browser). */
export function paketeHtml(m: Modell, sprache: Sprache): string {
  return m.pakete
    .map(
      (p) => `<div class="rounded-kachel border ${p.hervorgehoben ? 'border-primary' : 'border-border'} bg-card p-5">
        <div class="flex items-baseline justify-between gap-3">
          <h3 class="font-display font-semibold text-foreground">${esc(p.name)}</h3>
          <p class="whitespace-nowrap"><span class="text-lg font-bold text-foreground">${esc(preisText(p.preis, p.waehrung, sprache))}</span>${p.preis ? `<span class="text-xs text-muted-foreground"> ${TEXT[sprache].proMonat}</span>` : ''}</p>
        </div>
        ${p.beschreibung ? `<p class="mt-2 text-sm text-muted-foreground leading-relaxed">${esc(p.beschreibung)}</p>` : ''}
      </div>`,
    )
    .join('');
}

// ── Abruf zur Bauzeit ───────────────────────────────────────────────────────

export async function holePlaene(): Promise<CloudPlan[]> {
  try {
    const res = await fetch(PLAENE_URL, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const j = (await res.json()) as { plans?: CloudPlan[] };
    return j.plans ?? [];
  } catch (e) {
    console.warn(`[preise] Pakete nicht erreichbar (${e instanceof Error ? e.message : String(e)})`);
    return [];
  }
}

export async function holeOnprem(): Promise<OnpremAuszug | null> {
  const basis = import.meta.env.CP_API_BASE_URL ? String(import.meta.env.CP_API_BASE_URL).replace(/\/+$/, '') : null;
  if (!basis) {
    console.warn('[preise] CP_API_BASE_URL fehlt – On-Premise-Kennzeichen nur aus features.ts');
    return null;
  }
  try {
    const res = await fetch(`${basis}/onprem/v1/packages?appIdentifier=LF_ONPREM`, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const j = (await res.json()) as {
      packages?: { packageId?: string; isActive?: boolean; modules?: { moduleKey: string; moduleName?: string; deploymentScope?: string; isActive?: boolean }[] }[];
    };
    const aus: OnpremAuszug = { bereich: {}, pakete: {}, namen: {} };
    for (const p of j.packages ?? []) {
      if (p.isActive === false) continue;
      const keys: string[] = [];
      for (const m of p.modules ?? []) {
        if (m.isActive === false) continue;
        keys.push(m.moduleKey);
        if (m.deploymentScope) aus.bereich[m.moduleKey] = m.deploymentScope;
        if (m.moduleName && !aus.namen[m.moduleKey]) aus.namen[m.moduleKey] = m.moduleName;
      }
      if (p.packageId) aus.pakete[p.packageId] = keys;
    }
    return aus;
  } catch (e) {
    console.warn(`[preise] On-Premise-Katalog nicht erreichbar (${e instanceof Error ? e.message : String(e)})`);
    return null;
  }
}
