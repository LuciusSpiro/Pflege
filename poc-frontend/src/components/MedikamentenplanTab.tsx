import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { medikamentGabeRepository } from '../api/medikamentGabeRepository';
import { loadUserSettings, saveUserSettings } from '../app/userSettingsStore';
import { datumsSchluessel } from '../domain/datum';
import { berechneTagesSlots, findeZeitgleicheEinnahmen } from '../domain/medikationsRegeln';
import type { Zeittaktung } from '../domain/types';
import { useMedikamente, useMedikamentenGaben } from '../hooks/queries';
import { MedikamentenplanTabelle } from './MedikamentenplanTabelle';

const ZEITTAKTUNG_LABEL: Record<Zeittaktung, string> = {
  morgens: 'morgens',
  mittags: 'mittags',
  abends: 'abends',
  nachts: 'nachts',
};

export function MedikamentenplanTab({ patientId }: { patientId: string }) {
  const queryClient = useQueryClient();
  const datum = datumsSchluessel();
  const { data: medikamente = [], isLoading: medikamenteLaden } = useMedikamente(patientId);
  const { data: gaben = [], isLoading: gabenLaden } = useMedikamentenGaben(patientId, datum);
  const [kuerzel, setKuerzel] = useState(loadUserSettings().fachkraftKuerzel);
  const [fehler, setFehler] = useState<string | null>(null);

  const verabreichenMutation = useMutation({
    mutationFn: (input: { medikamentId: string; zeitpunkt: Zeittaktung }) => {
      if (kuerzel.trim().length === 0) throw new Error('Bitte zuerst ein Kürzel eintragen.');
      saveUserSettings({ fachkraftKuerzel: kuerzel.trim() });
      return medikamentGabeRepository.verabreichen({
        patientId,
        medikamentId: input.medikamentId,
        datum,
        zeitpunkt: input.zeitpunkt,
        erstellerKuerzel: kuerzel.trim(),
      });
    },
    onSuccess: () => {
      setFehler(null);
      queryClient.invalidateQueries({ queryKey: ['medikamenten-gaben', patientId] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-kennzahlen', patientId] });
    },
    onError: (err) => setFehler((err as Error).message),
  });

  const aktiveMedikamente = medikamente.filter((m) => !m.abgesetztAm);
  const slots = berechneTagesSlots(aktiveMedikamente, gaben, datum, new Date());
  const zeitgleich = findeZeitgleicheEinnahmen(aktiveMedikamente);
  const zeitgleichEintraege = Object.entries(zeitgleich) as [Zeittaktung, (typeof medikamente)][];

  return (
    <div className="tab-panel">
      <div className="medikamentenplan-tab__kopf">
        <h3>Medikamentenplan – {new Date(datum).toLocaleDateString('de-DE')}</h3>
        <div className="medikamentenplan-tab__kuerzel">
          <label htmlFor="med-kuerzel">Kürzel für Verabreichung</label>
          <input id="med-kuerzel" type="text" maxLength={6} value={kuerzel} onChange={(e) => setKuerzel(e.target.value)} placeholder="z.B. AB" />
        </div>
      </div>

      {zeitgleichEintraege.length > 0 && (
        <div className="hinweis-box hinweis-box--warn">
          {zeitgleichEintraege.map(([zeitpunkt, meds]) => (
            <p key={zeitpunkt}>
              Mehrere Medikamente {ZEITTAKTUNG_LABEL[zeitpunkt]} einzunehmen: {meds.map((m) => m.name).join(', ')} – bitte
              Einnahmezeitpunkte/Wechselwirkungen prüfen.
            </p>
          ))}
        </div>
      )}

      {fehler && <p className="fehler-hinweis">{fehler}</p>}

      {medikamenteLaden || gabenLaden ? (
        <p>Lade…</p>
      ) : (
        <MedikamentenplanTabelle
          medikamente={aktiveMedikamente}
          slots={slots}
          disabled={verabreichenMutation.isPending}
          onVerabreichen={(medikamentId, zeitpunkt) => verabreichenMutation.mutate({ medikamentId, zeitpunkt })}
        />
      )}
    </div>
  );
}
