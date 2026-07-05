import type { KiVorschlag } from '../domain/types';
import { delay, delayCompute, readCollection, writeCollection } from './localDb';

const COLLECTION = 'vorschlaege';

export const suggestionRepository = {
  async listByPatient(patientId: string): Promise<KiVorschlag[]> {
    return delayCompute(() => readCollection<KiVorschlag>(COLLECTION).filter((v) => v.patientId === patientId));
  },
  async saveMany(vorschlaege: KiVorschlag[]): Promise<KiVorschlag[]> {
    const items = readCollection<KiVorschlag>(COLLECTION);
    writeCollection(COLLECTION, [...items, ...vorschlaege]);
    return delay(vorschlaege);
  },
  async updateStatus(
    id: string,
    patch: Pick<KiVorschlag, 'status'> & Partial<Pick<KiVorschlag, 'bearbeiteteMassnahme' | 'fachkraftBegruendung'>>,
  ): Promise<KiVorschlag> {
    const items = readCollection<KiVorschlag>(COLLECTION);
    const index = items.findIndex((v) => v.id === id);
    if (index === -1) {
      throw new Error(`Vorschlag ${id} nicht gefunden.`);
    }
    const updated: KiVorschlag = {
      ...items[index],
      ...patch,
      bearbeitetAm: new Date().toISOString(),
    };
    items[index] = updated;
    writeCollection(COLLECTION, items);
    return delay(updated, 100);
  },
};
