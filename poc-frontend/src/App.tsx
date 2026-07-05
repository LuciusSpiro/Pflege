import { useState } from 'react';
import { AuditLogView } from './components/AuditLogView';
import { DashboardView } from './components/DashboardView';
import { PatientCaseShell } from './components/PatientCaseShell';
import { PatientListView } from './components/PatientListView';
import { SettingsView } from './components/SettingsView';
import { Sidebar } from './components/Sidebar';
import type { Ansicht } from './components/Sidebar';
import './App.css';

function App() {
  const [ansicht, setAnsicht] = useState<Ansicht>('dashboard');
  const [ausgewaehlterPatient, setAusgewaehlterPatient] = useState<string | null>(null);

  function faelloeffnen(patientId: string) {
    setAusgewaehlterPatient(patientId);
  }

  function wechseln(a: Ansicht) {
    setAnsicht(a);
    setAusgewaehlterPatient(null);
  }

  return (
    <div className="app-shell">
      <Sidebar aktiv={ansicht} onWechseln={wechseln} />

      <div className="app-content">
        <main className="app-main">
          {ausgewaehlterPatient ? (
            // key sorgt dafür, dass der interne Tab-State der Shell beim
            // Fallwechsel automatisch zurückgesetzt wird.
            <PatientCaseShell key={ausgewaehlterPatient} patientId={ausgewaehlterPatient} onZurueck={() => setAusgewaehlterPatient(null)} />
          ) : ansicht === 'dashboard' ? (
            <DashboardView onFallOeffnen={faelloeffnen} />
          ) : ansicht === 'faelle' ? (
            <PatientListView onAuswaehlen={faelloeffnen} />
          ) : ansicht === 'audit' ? (
            <AuditLogView />
          ) : (
            <SettingsView />
          )}
        </main>

        <footer className="app-footer">
          Reiner Client-seitiger Prototyp. Alle Daten liegen im localStorage dieses Browsers, es gibt kein echtes
          Backend. Details siehe <code>docs/CareConnect_Bewertung_und_PoC-Konzept.md</code>.
        </footer>
      </div>
    </div>
  );
}

export default App;
