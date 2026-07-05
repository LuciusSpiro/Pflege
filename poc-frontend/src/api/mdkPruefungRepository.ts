import type { MdkLueckenpruefung } from '../domain/types';
import { delay, delayCompute, readCollection, writeCollection } from './localDb';

const COLLECTION = 'mdk_pruefungen';

// Es wird jeweils nur das letzte Prüfergebnis pro Patient aufbewahrt; die
// vollständige Historie ergibt sich aus dem Audit-Log.
export const mdkPruefungRepository = {
  async getByPatient(patientId: string): Promise<MdkLueckenpruefung | undefined> {
    return delayCompute(() => readCollection<MdkLueckenpruefung>(COLLECTION).find((p) => p.patientId === patientId));
  },
  async save(pruefung: MdkLueckenpruefung): Promise<MdkLueckenpruefung> {
    const items = readCollection<MdkLueckenpruefung>(COLLECTION).filter((p) => p.patientId !== pruefung.patientId);
    writeCollection(COLLECTION, [...items, pruefung]);
    return delay(pruefung, 150);
  },
};
