import { berechneKennzahlen } from '../domain/dashboardKennzahlen';
import { datumsSchluessel } from '../domain/datum';
import { NBA_EINSTUFUNG_LABEL, NBA_MODULE } from '../domain/types';
import type { Patient } from '../domain/types';
import { useMdkPruefung, useMedikamente, useMedikamentenGaben, usePflegebericht } from '../hooks/queries';
import { AmpelDot } from './AmpelDot';

export function PatientUebersichtTab({ patient }: { patient: Patient }) {
  const patientId = patient.id;
  const datum = datumsSchluessel();
  const { data: berichte = [] } = usePflegebericht(patientId);
  const { data: medikamente = [] } = useMedikamente(patientId);
  const { data: gaben = [] } = useMedikamentenGaben(patientId, datum);
  const { data: mdkPruefung } = useMdkPruefung(patientId);

  const kennzahlen = berechneKennzahlen({
    patientId,
    berichte,
    medikamente,
    gaben,
    mdkPruefung,
    datum,
    jetzt: new Date(),
  });

  return (
    <div className="tab-panel">
      <ul className="patient-case__biografie">
        {patient.biografieStichpunkte.map((punkt) => (
          <li key={punkt}>{punkt}</li>
        ))}
      </ul>

      <div className="kennzahlen-grid">
        <div className="kennzahlen-grid__item">
          <span className="kennzahlen-grid__label">Letzter Berichtseintrag</span>
          {kennzahlen.letzterBerichtEintrag ? (
            <span className="kennzahlen-grid__wert">
              {new Date(kennzahlen.letzterBerichtEintrag.timestamp).toLocaleString('de-DE')}
            </span>
          ) : (
            <span className="kennzahlen-grid__wert kennzahlen-grid__wert--leer">Noch kein Eintrag</span>
          )}
        </div>
        <div className="kennzahlen-grid__item">
          <span className="kennzahlen-grid__label">Medikation heute</span>
          <span className="kennzahlen-grid__wert">
            {kennzahlen.medikationHeute.verabreicht}/{kennzahlen.medikationHeute.gesamt} verabreicht
            {kennzahlen.medikationHeute.ueberfaellig > 0 && (
              <span className="kennzahlen-grid__badge kennzahlen-grid__badge--danger">
                {kennzahlen.medikationHeute.ueberfaellig} überfällig
              </span>
            )}
          </span>
        </div>
        <div className="kennzahlen-grid__item">
          <span className="kennzahlen-grid__label">MDK-Status</span>
          {kennzahlen.mdkZusammenfassung ? (
            <AmpelDot status={kennzahlen.mdkZusammenfassung.schlechtesteAmpel} />
          ) : (
            <span className="kennzahlen-grid__wert kennzahlen-grid__wert--leer">Noch keine Prüfung</span>
          )}
        </div>
      </div>

      <h3 className="tab-panel__unterueberschrift">NBA-Einstufung</h3>
      <ul className="nba-uebersicht">
        {patient.nbaEinstufungen.map((m) => (
          <li key={m.modul} className="nba-uebersicht__item">
            <span>
              {m.modul} – {NBA_MODULE[m.modul]}
            </span>
            <span className="nba-uebersicht__einstufung">{NBA_EINSTUFUNG_LABEL[m.einstufung]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
