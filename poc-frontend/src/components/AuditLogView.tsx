import { useState } from 'react';
import { usePatients, useAuditLog } from '../hooks/queries';

const TYP_LABEL: Record<string, string> = {
  ki_vorschlag_generiert: 'KI-Vorschläge generiert',
  vorschlag_angenommen: 'Vorschlag angenommen',
  vorschlag_abgelehnt: 'Vorschlag abgelehnt',
  vorschlag_geaendert: 'Vorschlag geändert',
  massnahme_manuell_erfasst: 'Maßnahme manuell erfasst',
  pflegeplanung_freigegeben: 'Pflegeplanung freigegeben',
  mdk_lueckenpruefung_durchgefuehrt: 'MDK-Lückenprüfung durchgeführt',
};

export function AuditLogView() {
  const { data: patients = [] } = usePatients();
  const [filterPatientId, setFilterPatientId] = useState<string>('');
  const { data: eintraege = [], isLoading } = useAuditLog(filterPatientId || undefined);

  function patientName(id: string): string {
    return patients.find((p) => p.id === id)?.name ?? id;
  }

  return (
    <div>
      <p className="hinweis-box">
        Unveränderliches Protokoll aller KI-Interaktionen und Fachkraft-Entscheidungen (Art. 12 AI Act). Es gibt
        bewusst keine Bearbeiten-/Löschen-Funktion.
      </p>
      <label htmlFor="audit-filter">Nach Fall filtern:</label>
      <select id="audit-filter" value={filterPatientId} onChange={(e) => setFilterPatientId(e.target.value)}>
        <option value="">Alle Fälle</option>
        {patients.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>

      {isLoading ? (
        <p>Lade Protokoll…</p>
      ) : eintraege.length === 0 ? (
        <p>Noch keine Einträge.</p>
      ) : (
        <ul className="audit-log">
          {eintraege.map((eintrag) => (
            <li key={eintrag.id} className="audit-log__item">
              <div className="audit-log__zeile">
                <span className="audit-log__typ">{TYP_LABEL[eintrag.typ] ?? eintrag.typ}</span>
                <span className="audit-log__zeit">{new Date(eintrag.timestamp).toLocaleString('de-DE')}</span>
              </div>
              <div className="audit-log__zeile">
                <span>{patientName(eintrag.patientId)}</span>
                <span className="audit-log__akteur">{eintrag.akteur}</span>
              </div>
              <details>
                <summary>Details</summary>
                <pre>{JSON.stringify(eintrag.details, null, 2)}</pre>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
