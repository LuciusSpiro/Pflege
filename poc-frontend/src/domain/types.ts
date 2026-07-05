// Domänenmodell des PoC. Bewusst deckungsgleich mit den Begriffen aus dem
// Konzeptpapier (docs/CareConnect_Konzeptpapier_v2(1).docx, Abschnitt 3, M2/M5),
// damit sich das Modell später 1:1 auf eine echte Backend-API übertragen lässt.

export type NbaModulKey = 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6';

export const NBA_MODULE: Record<NbaModulKey, string> = {
  M1: 'Mobilität',
  M2: 'Kognitive und kommunikative Fähigkeiten',
  M3: 'Verhaltensweisen und psychische Problemlagen',
  M4: 'Selbstversorgung',
  M5: 'Bewältigung von krankheits-/therapiebedingten Anforderungen',
  M6: 'Gestaltung des Alltagslebens und sozialer Kontakte',
};

export type NbaEinstufung =
  | 'keine_beeintraechtigung'
  | 'geringe_beeintraechtigung'
  | 'erhebliche_beeintraechtigung'
  | 'schwere_beeintraechtigung'
  | 'schwerste_beeintraechtigung';

export const NBA_EINSTUFUNG_LABEL: Record<NbaEinstufung, string> = {
  keine_beeintraechtigung: 'keine Beeinträchtigung',
  geringe_beeintraechtigung: 'geringe Beeinträchtigung',
  erhebliche_beeintraechtigung: 'erhebliche Beeinträchtigung',
  schwere_beeintraechtigung: 'schwere Beeinträchtigung',
  schwerste_beeintraechtigung: 'schwerste Beeinträchtigung',
};

export interface NbaModulStatus {
  modul: NbaModulKey;
  einstufung: NbaEinstufung;
}

export interface Patient {
  id: string;
  name: string;
  geburtsjahr: number;
  pflegegrad: 1 | 2 | 3 | 4 | 5;
  biografieStichpunkte: string[];
  nbaEinstufungen: NbaModulStatus[];
}

export type Zeittaktung = 'morgens' | 'mittags' | 'abends' | 'nachts';

export type VorschlagStatus = 'vorgeschlagen' | 'angenommen' | 'abgelehnt' | 'geaendert';

// Inhaltlicher Teil, den die KI liefert – bewusst getrennt von den
// Verwaltungsfeldern (id/status/…), damit die Zod-Validierung des
// LLM-Outputs exakt diese Form prüfen kann (siehe ai/suggestionSchema.ts).
export interface KiVorschlagInhalt {
  nbaModul: NbaModulKey;
  massnahme: string;
  begruendung: string;
  prophylaxeBezug?: string;
  zeittaktung: Zeittaktung[];
  konfidenzhinweis: string;
  quelle: string;
}

// Woher die Maßnahme stammt. `herkunft` fehlt bei Datensätzen, die vor
// Einführung dieses Feldes im localStorage gespeichert wurden – überall dort
// gelesen als `vorschlag.herkunft ?? 'ki'` (alte Vorschläge waren zwingend
// KI-generiert, siehe suggestionService.ts).
export type VorschlagHerkunft = 'ki' | 'manuell';

export interface KiVorschlag extends KiVorschlagInhalt {
  id: string;
  patientId: string;
  erzeugtAm: string;
  modell: string;
  status: VorschlagStatus;
  herkunft?: VorschlagHerkunft;
  bearbeiteteMassnahme?: string;
  fachkraftBegruendung?: string;
  bearbeitetAm?: string;
}

export interface Pflegeplanung {
  patientId: string;
  freigegeben: boolean;
  freigegebenAm?: string;
}

export type AmpelStatus = 'gruen' | 'gelb' | 'rot';

export interface MdkPruefkriterium {
  id: string;
  bezeichnung: string;
  nbaModul?: NbaModulKey;
  status: AmpelStatus;
  hinweis: string;
}

export interface MdkLueckenpruefung {
  patientId: string;
  durchgefuehrtAm: string;
  kriterien: MdkPruefkriterium[];
}

export type AuditEventType =
  | 'ki_vorschlag_generiert'
  | 'vorschlag_angenommen'
  | 'vorschlag_abgelehnt'
  | 'vorschlag_geaendert'
  | 'massnahme_manuell_erfasst'
  | 'pflegeplanung_freigegeben'
  | 'mdk_lueckenpruefung_durchgefuehrt';

export interface AuditLogEintrag {
  id: string;
  timestamp: string;
  typ: AuditEventType;
  patientId: string;
  akteur: string;
  details: Record<string, unknown>;
}

// --- Pflegebericht / Verlaufsdokumentation (M1, KI-unabhängig) ---

export type PflegeberichtKategorie = 'allgemein' | 'ernaehrung' | 'mobilitaet' | 'beobachtung' | 'medikation';

export const PFLEGEBERICHT_KATEGORIE_LABEL: Record<PflegeberichtKategorie, string> = {
  allgemein: 'Allgemein',
  ernaehrung: 'Ernährung',
  mobilitaet: 'Mobilität',
  beobachtung: 'Beobachtung',
  medikation: 'Medikation',
};

// Wie AuditLogEintrag bewusst append-only: kein update()/delete() im
// zugehörigen Repository. Ein Pflegebericht ist eine rechtlich relevante
// Verlaufsdokumentation, keine editierbare Notiz.
export interface PflegeberichtEintrag {
  id: string;
  patientId: string;
  timestamp: string;
  kategorie: PflegeberichtKategorie;
  text: string;
  erstellerKuerzel: string;
}

// --- Medikamentenplan (M1, KI-unabhängig) ---

export interface Medikament {
  id: string;
  patientId: string;
  name: string;
  dosis: string;
  zeitpunkte: Zeittaktung[];
  hinweis?: string;
  angesetztAm: string;
  abgesetztAm?: string;
}

export interface MedikamentenGabe {
  id: string;
  patientId: string;
  medikamentId: string;
  datum: string;
  zeitpunkt: Zeittaktung;
  verabreichtAm: string;
  erstellerKuerzel: string;
}
