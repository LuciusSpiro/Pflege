import { useState } from 'react';
import { usePatient } from '../hooks/queries';
import { MdkPruefungTab } from './MdkPruefungTab';
import { MedikamentenplanTab } from './MedikamentenplanTab';
import { PatientTabs } from './PatientTabs';
import type { PatientTabKey } from './PatientTabs';
import { PatientUebersichtTab } from './PatientUebersichtTab';
import { PflegeberichtTab } from './PflegeberichtTab';
import { PflegeplanungTab } from './PflegeplanungTab';

export function PatientCaseShell({ patientId, onZurueck }: { patientId: string; onZurueck: () => void }) {
  const { data: patient, isLoading } = usePatient(patientId);
  const [tab, setTab] = useState<PatientTabKey>('uebersicht');

  if (isLoading || !patient) {
    return <p>Lade Patientenfall…</p>;
  }

  return (
    <div className="patient-case">
      <button type="button" className="btn btn--muted patient-case__zurueck" onClick={onZurueck}>
        ← Zurück
      </button>

      <div className="patient-case__header">
        <h2>{patient.name}</h2>
        <p className="patient-case__meta">
          Geburtsjahr {patient.geburtsjahr} · Pflegegrad {patient.pflegegrad}
        </p>
      </div>

      <PatientTabs aktiv={tab} onWechseln={setTab} />

      {tab === 'uebersicht' && <PatientUebersichtTab patient={patient} />}
      {tab === 'pflegebericht' && <PflegeberichtTab patientId={patient.id} />}
      {tab === 'medikamente' && <MedikamentenplanTab patientId={patient.id} />}
      {tab === 'pflegeplanung' && <PflegeplanungTab patient={patient} />}
      {tab === 'mdk' && <MdkPruefungTab patient={patient} />}
    </div>
  );
}
