import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { auditRepository } from '../api/auditRepository';
import { mdkPruefungRepository } from '../api/mdkPruefungRepository';
import { runMdkGapCheck } from '../domain/mdkGapCheck';
import type { Patient } from '../domain/types';
import { useMdkPruefung, usePflegeplanung, useSuggestions } from '../hooks/queries';
import { MdkGapPanel } from './MdkGapPanel';

// 1:1 verschobene MDK-Lückenprüfung (M5) aus der ursprünglichen
// PatientCaseView. Logik unverändert, nur in einen eigenen Tab ausgelagert.
export function MdkPruefungTab({ patient }: { patient: Patient }) {
  const patientId = patient.id;
  const queryClient = useQueryClient();
  const { data: suggestions = [] } = useSuggestions(patientId);
  const { data: plan } = usePflegeplanung(patientId);
  const { data: mdkPruefung } = useMdkPruefung(patientId);
  const [fehler, setFehler] = useState<string | null>(null);

  const istFreigegeben = Boolean(plan?.freigegeben);

  const gapCheckMutation = useMutation({
    mutationFn: async () => {
      const kriterien = runMdkGapCheck(patient, suggestions);
      const ergebnis = { patientId, durchgefuehrtAm: new Date().toISOString(), kriterien };
      await mdkPruefungRepository.save(ergebnis);
      await auditRepository.append({
        typ: 'mdk_lueckenpruefung_durchgefuehrt',
        patientId,
        akteur: 'System (regelbasierte Prüfung, keine KI)',
        details: {
          gruen: kriterien.filter((k) => k.status === 'gruen').length,
          gelb: kriterien.filter((k) => k.status === 'gelb').length,
          rot: kriterien.filter((k) => k.status === 'rot').length,
        },
      });
    },
    onSuccess: () => {
      setFehler(null);
      queryClient.invalidateQueries({ queryKey: ['mdk-pruefung', patientId] });
      queryClient.invalidateQueries({ queryKey: ['audit'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-kennzahlen', patientId] });
    },
    onError: (err) => setFehler((err as Error).message),
  });

  if (!istFreigegeben) {
    return (
      <div className="tab-panel">
        <p className="hinweis-leer">Die Pflegeplanung muss zuerst im Tab „Pflegeplanung" freigegeben werden.</p>
      </div>
    );
  }

  return (
    <div className="tab-panel">
      {fehler && <p className="fehler-hinweis">{fehler}</p>}
      <button type="button" className="btn btn--primary" onClick={() => gapCheckMutation.mutate()} disabled={gapCheckMutation.isPending}>
        {gapCheckMutation.isPending ? 'Prüfe…' : 'MDK-Lückenprüfung durchführen'}
      </button>
      {mdkPruefung && <MdkGapPanel pruefung={mdkPruefung} />}
    </div>
  );
}
