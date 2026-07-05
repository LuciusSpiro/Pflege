import { datumsSchluessel } from './datum';
import type { Medikament, MedikamentenGabe, Zeittaktung } from './types';

// Bewusste Design-Entscheidung wie bei mdkGapCheck.ts: Der Medikamentenplan
// ist regelbasiert, keine KI. Ob eine Gabe fällig/überfällig ist, muss für
// jede Fachkraft ohne Rätselraten nachvollziehbar sein.

export type MedikationsSlotStatus = 'verabreicht' | 'ausstehend' | 'ueberfaellig';

export interface MedikationsSlot {
  medikamentId: string;
  zeitpunkt: Zeittaktung;
  status: MedikationsSlotStatus;
  gabe?: MedikamentenGabe;
}

// Feste Tagesgrenzen je Zeittaktung (PoC-Vereinfachung statt individueller
// Verordnungs-Uhrzeiten): nach dieser Stunde gilt eine noch offene Gabe für
// diesen Zeitpunkt als überfällig.
export const ZEITTAKTUNG_GRENZE_STUNDE: Record<Zeittaktung, number> = {
  morgens: 11,
  mittags: 14,
  abends: 20,
  nachts: 24,
};

function istMedikamentAktivAm(medikament: Medikament, datum: string): boolean {
  if (medikament.angesetztAm > datum) return false;
  if (medikament.abgesetztAm && medikament.abgesetztAm <= datum) return false;
  return true;
}

export function berechneTagesSlots(
  medikamente: Medikament[],
  gaben: MedikamentenGabe[],
  datum: string,
  jetzt: Date,
): MedikationsSlot[] {
  const heute = datum === datumsSchluessel(jetzt);
  const istVergangenerTag = datum < datumsSchluessel(jetzt);
  const slots: MedikationsSlot[] = [];

  for (const medikament of medikamente) {
    if (!istMedikamentAktivAm(medikament, datum)) continue;

    for (const zeitpunkt of medikament.zeitpunkte) {
      const gabe = gaben.find((g) => g.medikamentId === medikament.id && g.zeitpunkt === zeitpunkt);
      if (gabe) {
        slots.push({ medikamentId: medikament.id, zeitpunkt, status: 'verabreicht', gabe });
        continue;
      }

      const ueberfaellig = istVergangenerTag || (heute && jetzt.getHours() >= ZEITTAKTUNG_GRENZE_STUNDE[zeitpunkt]);
      slots.push({ medikamentId: medikament.id, zeitpunkt, status: ueberfaellig ? 'ueberfaellig' : 'ausstehend' });
    }
  }

  return slots;
}

// Rein informative Warnung, kein Blocker: mehrere aktive Medikamente mit
// demselben Einnahmezeitpunkt.
export function findeZeitgleicheEinnahmen(medikamente: Medikament[]): Partial<Record<Zeittaktung, Medikament[]>> {
  const aktive = medikamente.filter((m) => !m.abgesetztAm);
  const nachZeitpunkt: Partial<Record<Zeittaktung, Medikament[]>> = {};

  for (const medikament of aktive) {
    for (const zeitpunkt of medikament.zeitpunkte) {
      const liste = nachZeitpunkt[zeitpunkt] ?? [];
      liste.push(medikament);
      nachZeitpunkt[zeitpunkt] = liste;
    }
  }

  for (const zeitpunkt of Object.keys(nachZeitpunkt) as Zeittaktung[]) {
    if ((nachZeitpunkt[zeitpunkt]?.length ?? 0) < 2) {
      delete nachZeitpunkt[zeitpunkt];
    }
  }

  return nachZeitpunkt;
}
