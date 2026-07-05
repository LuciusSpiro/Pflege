import { usePatients } from '../hooks/queries';
import { useDashboardKennzahlen } from '../hooks/useDashboardKennzahlen';
import { PatientKennzahlenCard } from './PatientKennzahlenCard';

export function DashboardView({ onFallOeffnen }: { onFallOeffnen: (patientId: string) => void }) {
  const { data: patients = [], isLoading: patientsLaden } = usePatients();
  const kennzahlenQueries = useDashboardKennzahlen(patients);

  if (patientsLaden) return <p>Lade Dashboard…</p>;

  return (
    <div>
      <p className="hinweis-box">
        Alle Fälle sind fiktive Testdaten. Karten mit rotem Rand zeigen akuten Handlungsbedarf (überfällige
        Medikamentengabe oder rote MDK-Ampel), gelbe Karten sollten beobachtet werden.
      </p>
      <div className="kennzahlen-grid-dashboard">
        {patients.map((patient, index) => (
          <PatientKennzahlenCard
            key={patient.id}
            patient={patient}
            kennzahlen={kennzahlenQueries[index]?.data}
            isLoading={kennzahlenQueries[index]?.isLoading ?? true}
            onOeffnen={onFallOeffnen}
          />
        ))}
      </div>
    </div>
  );
}
