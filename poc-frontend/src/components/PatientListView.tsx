import { usePatients } from '../hooks/queries';

export function PatientListView({ onAuswaehlen }: { onAuswaehlen: (patientId: string) => void }) {
  const { data: patients = [], isLoading } = usePatients();

  if (isLoading) return <p>Lade Testfälle…</p>;

  return (
    <div>
      <p className="hinweis-box">
        Alle Fälle sind fiktive Testdaten (kein Bezug zu echten Personen). Sie liegen nur lokal in Ihrem Browser
        (localStorage) – es findet keine Übertragung an ein Backend statt, außer den Prompts an das lokal
        konfigurierte Ollama.
      </p>
      <ul className="patient-list">
        {patients.map((patient) => (
          <li key={patient.id} className="patient-list__item">
            <button type="button" className="patient-list__button" onClick={() => onAuswaehlen(patient.id)}>
              <strong>{patient.name}</strong>
              <span>
                Geburtsjahr {patient.geburtsjahr} · Pflegegrad {patient.pflegegrad}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
