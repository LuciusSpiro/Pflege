import { v4 as uuid } from 'uuid';
import type { Medikament } from '../domain/types';
import { delay, delayCompute, readCollection, writeCollection } from './localDb';
import { syntheticMedikamente } from '../data/syntheticMedikamente';
import { datumsSchluessel } from '../domain/datum';

const COLLECTION = 'medikamente';

function ensureSeeded(): Medikament[] {
  const existing = readCollection<Medikament>(COLLECTION);
  if (existing.length > 0) return existing;
  writeCollection(COLLECTION, syntheticMedikamente);
  return syntheticMedikamente;
}

export const medikamentRepository = {
  async listByPatient(patientId: string): Promise<Medikament[]> {
    return delayCompute(() => ensureSeeded().filter((m) => m.patientId === patientId));
  },
  // Nicht im PoC-UI verdrahtet (kein Anlegen/Absetzen-Formular), aber als
  // vollwertige Repository-Funktion vorgesehen für eine spätere Erweiterung.
  async create(input: Omit<Medikament, 'id' | 'angesetztAm'>): Promise<Medikament> {
    const items = ensureSeeded();
    const neu: Medikament = { id: uuid(), angesetztAm: datumsSchluessel(), ...input };
    writeCollection(COLLECTION, [...items, neu]);
    return delay(neu, 150);
  },
  async absetzen(id: string): Promise<Medikament> {
    const items = ensureSeeded();
    const index = items.findIndex((m) => m.id === id);
    if (index === -1) throw new Error(`Medikament ${id} nicht gefunden.`);
    const updated: Medikament = { ...items[index], abgesetztAm: datumsSchluessel() };
    items[index] = updated;
    writeCollection(COLLECTION, items);
    return delay(updated, 150);
  },
};
