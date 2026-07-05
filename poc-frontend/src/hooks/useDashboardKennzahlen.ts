import { useQueries } from '@tanstack/react-query';
import { pflegeberichtRepository } from '../api/pflegeberichtRepository';
import { medikamentRepository } from '../api/medikamentRepository';
import { medikamentGabeRepository } from '../api/medikamentGabeRepository';
import { mdkPruefungRepository } from '../api/mdkPruefungRepository';
import { berechneKennzahlen } from '../domain/dashboardKennzahlen';
import { datumsSchluessel } from '../domain/datum';
import type { Patient } from '../domain/types';

// Nutzt useQueries statt eines eigenen Aggregat-Repositorys: pro Patient
// werden die vorhandenen Repositories parallel abgefragt und lokal zu einer
// Kennzahl verdichtet. React Query cached/dedupliziert weiterhin über die
// jeweiligen queryKeys, auch wenn derselbe Patient z.B. gerade im Tab
// "Pflegebericht" offen ist.
export function useDashboardKennzahlen(patients: Patient[]) {
  return useQueries({
    queries: patients.map((patient) => ({
      queryKey: ['dashboard-kennzahlen', patient.id],
      queryFn: async () => {
        const datum = datumsSchluessel();
        const [berichte, medikamente, mdkPruefung, gaben] = await Promise.all([
          pflegeberichtRepository.listByPatient(patient.id),
          medikamentRepository.listByPatient(patient.id),
          mdkPruefungRepository.getByPatient(patient.id),
          medikamentGabeRepository.listByPatientAndDatum(patient.id, datum),
        ]);
        return berechneKennzahlen({
          patientId: patient.id,
          berichte,
          medikamente,
          gaben,
          mdkPruefung,
          datum,
          jetzt: new Date(),
        });
      },
    })),
  });
}
