import { v4 as uuid } from 'uuid';
import type { Medikament, MedikamentenGabe, Zeittaktung } from '../domain/types';
import { delay, delayCompute, readCollection, writeCollection } from './localDb';
import { datumVorTagen, datumsSchluessel } from '../domain/datum';
import { syntheticMedikamente } from '../data/syntheticMedikamente';

const COLLECTION = 'medikamenten_gaben';
const KUERZEL_ROTATION = ['AB', 'CD', 'EF', 'GH'];

// Im Unterschied zu den übrigen Seed-Daten dürfen Gaben NICHT mit fest
// kodierten Zeitstempeln aus der Vergangenheit geseedet werden – sonst wirkt
// die Demo an jedem beliebigen Aufrufdatum "veraltet" (alles überfällig).
// Stattdessen wird beim allerersten Aufruf relativ zu "jetzt" erzeugt:
// gestern vollständig verabreicht, heute nur die Morgen-Gabe.
// Bekannte PoC-Einschränkung: einmal generiert, bleibt dieser Seed-Stand in
// localStorage fixiert und "altert" bei mehrtägiger Nutzung wie echte Daten.
function erzeugeSeedGaben(medikamente: Medikament[], jetzt: Date): MedikamentenGabe[] {
  const gestern = datumsSchluessel(datumVorTagen(1, jetzt));
  const heute = datumsSchluessel(jetzt);
  const gaben: MedikamentenGabe[] = [];
  let i = 0;

  function neueGabe(medikament: Medikament, datum: string, zeitpunkt: Zeittaktung, uhrzeit: string): MedikamentenGabe {
    return {
      id: uuid(),
      patientId: medikament.patientId,
      medikamentId: medikament.id,
      datum,
      zeitpunkt,
      verabreichtAm: `${datum}T${uhrzeit}:00.000Z`,
      erstellerKuerzel: KUERZEL_ROTATION[i++ % KUERZEL_ROTATION.length],
    };
  }

  for (const medikament of medikamente) {
    for (const zeitpunkt of medikament.zeitpunkte) {
      gaben.push(neueGabe(medikament, gestern, zeitpunkt, '08:00'));
    }
    if (medikament.zeitpunkte.includes('morgens')) {
      gaben.push(neueGabe(medikament, heute, 'morgens', '07:45'));
    }
  }

  return gaben;
}

function ensureSeeded(): MedikamentenGabe[] {
  const existing = readCollection<MedikamentenGabe>(COLLECTION);
  if (existing.length > 0) return existing;
  const seed = erzeugeSeedGaben(syntheticMedikamente, new Date());
  writeCollection(COLLECTION, seed);
  return seed;
}

export const medikamentGabeRepository = {
  async listByPatient(patientId: string): Promise<MedikamentenGabe[]> {
    return delayCompute(() => ensureSeeded().filter((g) => g.patientId === patientId));
  },
  async listByPatientAndDatum(patientId: string, datum: string): Promise<MedikamentenGabe[]> {
    return delayCompute(() => ensureSeeded().filter((g) => g.patientId === patientId && g.datum === datum));
  },
  async verabreichen(input: {
    patientId: string;
    medikamentId: string;
    datum: string;
    zeitpunkt: Zeittaktung;
    erstellerKuerzel: string;
  }): Promise<MedikamentenGabe> {
    const items = ensureSeeded();
    const bereitsErfasst = items.some(
      (g) => g.medikamentId === input.medikamentId && g.datum === input.datum && g.zeitpunkt === input.zeitpunkt,
    );
    if (bereitsErfasst) {
      throw new Error('Diese Gabe wurde für diesen Zeitpunkt bereits erfasst.');
    }
    const neu: MedikamentenGabe = { id: uuid(), verabreichtAm: new Date().toISOString(), ...input };
    writeCollection(COLLECTION, [...items, neu]);
    return delay(neu, 150);
  },
};
