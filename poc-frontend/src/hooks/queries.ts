import { useQuery } from '@tanstack/react-query';
import { patientRepository } from '../api/patientRepository';
import { suggestionRepository } from '../api/suggestionRepository';
import { pflegeplanungRepository } from '../api/pflegeplanungRepository';
import { auditRepository } from '../api/auditRepository';
import { mdkPruefungRepository } from '../api/mdkPruefungRepository';
import { pflegeberichtRepository } from '../api/pflegeberichtRepository';
import { medikamentRepository } from '../api/medikamentRepository';
import { medikamentGabeRepository } from '../api/medikamentGabeRepository';

export function usePatients() {
  return useQuery({ queryKey: ['patients'], queryFn: () => patientRepository.list() });
}

export function usePatient(id: string | undefined) {
  return useQuery({
    queryKey: ['patient', id],
    // React Query verbietet `undefined` als Query-Ergebnis – "nicht gefunden"
    // wird daher explizit als `null` modelliert (üblich bei REST-APIs, die
    // ein 404 in ein leeres Ergebnis statt `undefined` übersetzen).
    queryFn: () => patientRepository.getById(id as string).then((p) => p ?? null),
    enabled: Boolean(id),
  });
}

export function useSuggestions(patientId: string | undefined) {
  return useQuery({
    queryKey: ['suggestions', patientId],
    queryFn: () => suggestionRepository.listByPatient(patientId as string),
    enabled: Boolean(patientId),
  });
}

export function usePflegeplanung(patientId: string | undefined) {
  return useQuery({
    queryKey: ['pflegeplanung', patientId],
    queryFn: () => pflegeplanungRepository.getByPatient(patientId as string).then((p) => p ?? null),
    enabled: Boolean(patientId),
  });
}

export function useMdkPruefung(patientId: string | undefined) {
  return useQuery({
    queryKey: ['mdk-pruefung', patientId],
    queryFn: () => mdkPruefungRepository.getByPatient(patientId as string).then((p) => p ?? null),
    enabled: Boolean(patientId),
  });
}

export function useAuditLog(patientId?: string) {
  return useQuery({
    queryKey: ['audit', patientId ?? 'all'],
    queryFn: () => (patientId ? auditRepository.listByPatient(patientId) : auditRepository.listAll()),
  });
}

export function usePflegebericht(patientId: string | undefined) {
  return useQuery({
    queryKey: ['pflegebericht', patientId],
    queryFn: () => pflegeberichtRepository.listByPatient(patientId as string),
    enabled: Boolean(patientId),
  });
}

export function useMedikamente(patientId: string | undefined) {
  return useQuery({
    queryKey: ['medikamente', patientId],
    queryFn: () => medikamentRepository.listByPatient(patientId as string),
    enabled: Boolean(patientId),
  });
}

export function useMedikamentenGaben(patientId: string | undefined, datum?: string) {
  return useQuery({
    queryKey: ['medikamenten-gaben', patientId, datum ?? 'alle'],
    queryFn: () =>
      datum
        ? medikamentGabeRepository.listByPatientAndDatum(patientId as string, datum)
        : medikamentGabeRepository.listByPatient(patientId as string),
    enabled: Boolean(patientId),
  });
}
