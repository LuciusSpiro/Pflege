import { v4 as uuid } from 'uuid';
import type { PflegeberichtEintrag, PflegeberichtKategorie } from '../domain/types';
import { delay, delayCompute, readCollection, writeCollection } from './localDb';
import { syntheticPflegeberichte } from '../data/syntheticPflegeberichte';

const COLLECTION = 'pflegeberichte';

function ensureSeeded(): PflegeberichtEintrag[] {
  const existing = readCollection<PflegeberichtEintrag>(COLLECTION);
  if (existing.length > 0) return existing;
  writeCollection(COLLECTION, syntheticPflegeberichte);
  return syntheticPflegeberichte;
}

// Append-only wie auditRepository.ts: ein Pflegebericht ist eine rechtlich
// relevante Verlaufsdokumentation, kein editierbares Notizfeld.
export const pflegeberichtRepository = {
  async listByPatient(patientId: string): Promise<PflegeberichtEintrag[]> {
    return delayCompute(() =>
      ensureSeeded()
        .filter((e) => e.patientId === patientId)
        .sort((a, b) => b.timestamp.localeCompare(a.timestamp)),
    );
  },
  async append(eintrag: {
    patientId: string;
    kategorie: PflegeberichtKategorie;
    text: string;
    erstellerKuerzel: string;
  }): Promise<PflegeberichtEintrag> {
    const items = ensureSeeded();
    const neu: PflegeberichtEintrag = {
      id: uuid(),
      timestamp: new Date().toISOString(),
      ...eintrag,
    };
    writeCollection(COLLECTION, [...items, neu]);
    return delay(neu, 150);
  },
};
