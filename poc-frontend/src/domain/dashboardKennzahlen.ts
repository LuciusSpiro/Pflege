import { berechneTagesSlots } from './medikationsRegeln';
import type { AmpelStatus, Medikament, MedikamentenGabe, MdkLueckenpruefung, PflegeberichtEintrag } from './types';

export interface PatientKennzahlen {
  patientId: string;
  letzterBerichtEintrag?: PflegeberichtEintrag;
  medikationHeute: { gesamt: number; verabreicht: number; ueberfaellig: number };
  mdkZusammenfassung?: { schlechtesteAmpel: AmpelStatus; durchgefuehrtAm: string };
}

const AMPEL_RANG: Record<AmpelStatus, number> = { gruen: 0, gelb: 1, rot: 2 };

export function berechneKennzahlen(input: {
  patientId: string;
  berichte: PflegeberichtEintrag[];
  medikamente: Medikament[];
  gaben: MedikamentenGabe[];
  mdkPruefung?: MdkLueckenpruefung | null;
  datum: string;
  jetzt: Date;
}): PatientKennzahlen {
  const { patientId, berichte, medikamente, gaben, mdkPruefung, datum, jetzt } = input;

  const letzterBerichtEintrag = [...berichte].sort((a, b) => b.timestamp.localeCompare(a.timestamp))[0];

  const slots = berechneTagesSlots(medikamente, gaben, datum, jetzt);
  const medikationHeute = {
    gesamt: slots.length,
    verabreicht: slots.filter((s) => s.status === 'verabreicht').length,
    ueberfaellig: slots.filter((s) => s.status === 'ueberfaellig').length,
  };

  let mdkZusammenfassung: PatientKennzahlen['mdkZusammenfassung'];
  if (mdkPruefung && mdkPruefung.kriterien.length > 0) {
    const schlechtesteAmpel = mdkPruefung.kriterien.reduce<AmpelStatus>(
      (schlechteste, k) => (AMPEL_RANG[k.status] > AMPEL_RANG[schlechteste] ? k.status : schlechteste),
      'gruen',
    );
    mdkZusammenfassung = { schlechtesteAmpel, durchgefuehrtAm: mdkPruefung.durchgefuehrtAm };
  }

  return { patientId, letzterBerichtEintrag, medikationHeute, mdkZusammenfassung };
}
