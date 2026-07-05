import type { Patient } from '../domain/types';
import { delayCompute, readCollection, writeCollection } from './localDb';
import { syntheticPatients } from '../data/syntheticPatients';

const COLLECTION = 'patients';

function ensureSeeded(): Patient[] {
  const existing = readCollection<Patient>(COLLECTION);
  if (existing.length > 0) return existing;
  writeCollection(COLLECTION, syntheticPatients);
  return syntheticPatients;
}

// Form und Namensgebung bewusst an eine REST-Ressource "/api/patients"
// angelehnt, damit ein Austausch gegen echte HTTP-Calls später nur diese
// Datei betrifft.
export const patientRepository = {
  async list(): Promise<Patient[]> {
    return delayCompute(() => ensureSeeded());
  },
  async getById(id: string): Promise<Patient | undefined> {
    return delayCompute(() => ensureSeeded().find((p) => p.id === id));
  },
};
