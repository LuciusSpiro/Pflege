import type { PatientKennzahlen } from '../domain/dashboardKennzahlen';
import type { Patient } from '../domain/types';
import { AmpelDot } from './AmpelDot';

interface PatientKennzahlenCardProps {
  patient: Patient;
  kennzahlen?: PatientKennzahlen;
  isLoading: boolean;
  onOeffnen: (patientId: string) => void;
}

export function PatientKennzahlenCard({ patient, kennzahlen, isLoading, onOeffnen }: PatientKennzahlenCardProps) {
  const handlungsbedarf =
    (kennzahlen?.medikationHeute.ueberfaellig ?? 0) > 0 || kennzahlen?.mdkZusammenfassung?.schlechtesteAmpel === 'rot';
  const beobachten = !handlungsbedarf && kennzahlen?.mdkZusammenfassung?.schlechtesteAmpel === 'gelb';

  const cardClass = [
    'kennzahlen-karte',
    handlungsbedarf && 'kennzahlen-karte--dringend',
    beobachten && 'kennzahlen-karte--beobachten',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={cardClass} onClick={() => onOeffnen(patient.id)}>
      <div className="kennzahlen-karte__kopf">
        <strong>{patient.name}</strong>
        <span className="kennzahlen-karte__pflegegrad">PG {patient.pflegegrad}</span>
      </div>

      {isLoading || !kennzahlen ? (
        <p className="kennzahlen-karte__laedt">Lade Kennzahlen…</p>
      ) : (
        <dl className="kennzahlen-karte__daten">
          <dt>Letzter Bericht</dt>
          <dd>
            {kennzahlen.letzterBerichtEintrag
              ? new Date(kennzahlen.letzterBerichtEintrag.timestamp).toLocaleDateString('de-DE')
              : 'Kein Eintrag'}
          </dd>
          <dt>Medikation heute</dt>
          <dd>
            {kennzahlen.medikationHeute.verabreicht}/{kennzahlen.medikationHeute.gesamt}
            {kennzahlen.medikationHeute.ueberfaellig > 0 && (
              <span className="kennzahlen-karte__ueberfaellig"> · {kennzahlen.medikationHeute.ueberfaellig} überfällig</span>
            )}
          </dd>
          <dt>MDK-Status</dt>
          <dd>{kennzahlen.mdkZusammenfassung ? <AmpelDot status={kennzahlen.mdkZusammenfassung.schlechtesteAmpel} /> : 'Keine Prüfung'}</dd>
        </dl>
      )}
    </button>
  );
}
