import type { Pflegeplanung } from '../domain/types';
import { delay, delayCompute, readCollection, writeCollection } from './localDb';

const COLLECTION = 'pflegeplanungen';

export const pflegeplanungRepository = {
  async getByPatient(patientId: string): Promise<Pflegeplanung | undefined> {
    return delayCompute(() => readCollection<Pflegeplanung>(COLLECTION).find((p) => p.patientId === patientId));
  },
  async release(patientId: string): Promise<Pflegeplanung> {
    const items = readCollection<Pflegeplanung>(COLLECTION);
    const bestehende = items.find((p) => p.patientId === patientId);
    if (bestehende) {
      throw new Error('Pflegeplanung wurde bereits freigegeben.');
    }
    const neu: Pflegeplanung = {
      patientId,
      freigegeben: true,
      freigegebenAm: new Date().toISOString(),
    };
    writeCollection(COLLECTION, [...items, neu]);
    return delay(neu, 150);
  },
};
