// Einwilligungen der On-Premise-Registrierung aus der Antwort von GET onprem/v1/legal.
// Angezeigt wird genau der Text, dessen Fassung gesendet wird. Verlangt das CP eine
// Einwilligung, zu der es keinen Text liefert, gibt es keine Registrierung über die Seite.
interface Fassung {
  text?: string;
  version?: string;
  hash?: string;
}
export interface LegalAntwort {
  privacyPolicyVersion?: string;
  agbVersion?: string;
  requiredConsentTypes?: string[];
  texts?: { privacyPolicy?: string; agb?: string };
  hashes?: { privacyPolicy?: string; agb?: string };
  withdrawalPolicy?: Fassung;
  betaAgreement?: Fassung;
  dataLocation?: Fassung;
}
export interface Punkt {
  type: string;
  titel: string;
  haekchen: string;
  text: string;
  version: string;
  hash: string;
}

/** Setzt das CP selbst, sobald der Code aus der E-Mail stimmt. */
const SETZT_DAS_CP = new Set(['EMAIL_VERIFIED']);

export function punkteAus(l: LegalAntwort): { punkte: Punkt[]; fehlend: string[] } {
  const quellen: Record<string, { titel: string; haekchen: string; f: Fassung | undefined }> = {
    AGB_CONSENT: {
      titel: 'Allgemeine Geschäftsbedingungen',
      haekchen: 'Ich stimme den Allgemeinen Geschäftsbedingungen zu.',
      f: { text: l.texts?.agb, version: l.agbVersion, hash: l.hashes?.agb },
    },
    PRIVACY_NOTICE_ACKNOWLEDGED: {
      titel: 'Datenschutzerklärung',
      haekchen: 'Ich habe die Datenschutzerklärung zur Kenntnis genommen.',
      f: { text: l.texts?.privacyPolicy, version: l.privacyPolicyVersion, hash: l.hashes?.privacyPolicy },
    },
    WITHDRAWAL_ACKNOWLEDGED: {
      titel: 'Widerrufsbelehrung',
      haekchen: 'Ich habe die Widerrufsbelehrung zur Kenntnis genommen.',
      f: l.withdrawalPolicy,
    },
    DATA_LOCATION_CONSENT: {
      titel: 'Datenstandort',
      haekchen: 'Ich bin mit dem beschriebenen Datenstandort einverstanden.',
      f: l.dataLocation,
    },
    BETA_AGREEMENT: {
      titel: 'Beta-Vereinbarung',
      haekchen: 'Ich stimme der Beta-Vereinbarung zu.',
      f: l.betaAgreement,
    },
  };
  const punkte: Punkt[] = [];
  const fehlend: string[] = [];
  const verlangt = new Set(
    (l.requiredConsentTypes ?? [])
      .map((t) => (t === 'GDPR_CONSENT' ? 'PRIVACY_NOTICE_ACKNOWLEDGED' : t))
      .filter((t) => !SETZT_DAS_CP.has(t)),
  );
  // AGB und Datenschutz immer, auch wenn die Pflichtliste leer käme
  for (const type of new Set(['AGB_CONSENT', 'PRIVACY_NOTICE_ACKNOWLEDGED', ...verlangt])) {
    const q = quellen[type];
    if (!q?.f?.text || !q.f.hash) {
      fehlend.push(type);
      continue;
    }
    const version = q.f.version?.trim() || `Stand#${q.f.hash.slice(0, 12)}`;
    punkte.push({ type, titel: q.titel, haekchen: q.haekchen, text: q.f.text, version, hash: q.f.hash });
  }
  return { punkte, fehlend };
}
