import type { MedikationsSlot } from '../domain/medikationsRegeln';
import type { Medikament, Zeittaktung } from '../domain/types';

const ZEITTAKTUNG_SPALTEN: Zeittaktung[] = ['morgens', 'mittags', 'abends', 'nachts'];
const ZEITTAKTUNG_LABEL: Record<Zeittaktung, string> = {
  morgens: 'Morgens',
  mittags: 'Mittags',
  abends: 'Abends',
  nachts: 'Nachts',
};

interface MedikamentenplanTabelleProps {
  medikamente: Medikament[];
  slots: MedikationsSlot[];
  onVerabreichen: (medikamentId: string, zeitpunkt: Zeittaktung) => void;
  disabled: boolean;
}

export function MedikamentenplanTabelle({ medikamente, slots, onVerabreichen, disabled }: MedikamentenplanTabelleProps) {
  function slotFuer(medikamentId: string, zeitpunkt: Zeittaktung) {
    return slots.find((s) => s.medikamentId === medikamentId && s.zeitpunkt === zeitpunkt);
  }

  if (medikamente.length === 0) {
    return <p className="hinweis-leer">Kein aktiver Medikamentenplan.</p>;
  }

  return (
    <div className="medikamentenplan-tabelle-wrapper">
      <table className="medikamentenplan-tabelle">
        <thead>
          <tr>
            <th>Medikament</th>
            {ZEITTAKTUNG_SPALTEN.map((z) => (
              <th key={z}>{ZEITTAKTUNG_LABEL[z]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {medikamente.map((medikament) => (
            <tr key={medikament.id}>
              <td>
                <strong>{medikament.name}</strong>
                <div className="medikamentenplan-tabelle__dosis">
                  {medikament.dosis}
                  {medikament.hinweis ? ` · ${medikament.hinweis}` : ''}
                </div>
              </td>
              {ZEITTAKTUNG_SPALTEN.map((zeitpunkt) => {
                if (!medikament.zeitpunkte.includes(zeitpunkt)) {
                  return (
                    <td key={zeitpunkt} className="medikamentenplan-tabelle__leer">
                      –
                    </td>
                  );
                }
                const slot = slotFuer(medikament.id, zeitpunkt);
                if (!slot || slot.status === 'ausstehend' || slot.status === 'ueberfaellig') {
                  return (
                    <td key={zeitpunkt}>
                      <button
                        type="button"
                        className={slot?.status === 'ueberfaellig' ? 'btn btn--reject' : 'btn btn--muted'}
                        onClick={() => onVerabreichen(medikament.id, zeitpunkt)}
                        disabled={disabled}
                      >
                        {slot?.status === 'ueberfaellig' ? 'Überfällig – nachtragen' : 'Verabreichen'}
                      </button>
                    </td>
                  );
                }
                return (
                  <td key={zeitpunkt} className="medikamentenplan-tabelle__verabreicht">
                    ✓ {new Date(slot.gabe!.verabreichtAm).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} · {slot.gabe!.erstellerKuerzel}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
