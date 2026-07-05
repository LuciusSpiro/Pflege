import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { v4 as uuid } from 'uuid';
import { auditRepository } from '../api/auditRepository';
import { suggestionRepository } from '../api/suggestionRepository';
import { pflegeplanungRepository } from '../api/pflegeplanungRepository';
import { generateSuggestionsForPatient } from '../ai/suggestionService';
import { NBA_EINSTUFUNG_LABEL, NBA_MODULE } from '../domain/types';
import type { KiVorschlag, NbaModulKey, Patient } from '../domain/types';
import { useSuggestions, usePflegeplanung } from '../hooks/queries';
import { ManuelleMassnahmeForm, type ManuelleMassnahmeInput } from './ManuelleMassnahmeForm';
import { SuggestionCard } from './SuggestionCard';

const AKTEUR_FACHKRAFT = 'Pflegefachkraft (PoC-Nutzer:in)';

// 1:1 verschobener KI-Vorschlags-Flow aus der ursprünglichen PatientCaseView
// (M2 – KI-Pflegeassistent). Logik unverändert, nur in einen eigenen Tab
// ausgelagert. Ergänzt um die Möglichkeit, statt eines KI-Vorschlags eine
// Maßnahme direkt manuell zu erfassen (pro Modul eine der beiden Optionen).
export function PflegeplanungTab({ patient }: { patient: Patient }) {
  const patientId = patient.id;
  const queryClient = useQueryClient();
  const { data: suggestions = [], isLoading: suggestionsLaden } = useSuggestions(patientId);
  const { data: plan } = usePflegeplanung(patientId);
  const [fehler, setFehler] = useState<string | null>(null);
  const [manuellesModul, setManuellesModul] = useState<NbaModulKey | null>(null);

  function invalidateAll() {
    queryClient.invalidateQueries({ queryKey: ['suggestions', patientId] });
    queryClient.invalidateQueries({ queryKey: ['pflegeplanung', patientId] });
    queryClient.invalidateQueries({ queryKey: ['audit'] });
  }

  const relevanteModule = patient.nbaEinstufungen.filter((m) => m.einstufung !== 'keine_beeintraechtigung');
  const moduleOhneVorschlag = relevanteModule.filter((m) => !suggestions.some((s) => s.nbaModul === m.modul));

  const generateMutation = useMutation({
    mutationFn: async () => {
      if (moduleOhneVorschlag.length === 0) {
        throw new Error('Für alle Module liegt bereits eine Maßnahme vor (KI-generiert oder manuell erfasst).');
      }
      const neu = await generateSuggestionsForPatient(patient, moduleOhneVorschlag);
      await suggestionRepository.saveMany(neu);
      await auditRepository.append({
        typ: 'ki_vorschlag_generiert',
        patientId,
        akteur: `System (KI-Modul, Modell: ${neu[0]?.modell ?? 'unbekannt'})`,
        details: { anzahlVorschlaege: neu.length, module: neu.map((v) => v.nbaModul) },
      });
      return neu;
    },
    onSuccess: () => {
      setFehler(null);
      invalidateAll();
    },
    onError: (err) => setFehler((err as Error).message),
  });

  const decisionMutation = useMutation({
    mutationFn: async (input: {
      vorschlag: KiVorschlag;
      aktion: 'angenommen' | 'abgelehnt' | 'geaendert';
      bearbeiteteMassnahme?: string;
      begruendung?: string;
    }) => {
      await suggestionRepository.updateStatus(input.vorschlag.id, {
        status: input.aktion,
        bearbeiteteMassnahme: input.bearbeiteteMassnahme,
        fachkraftBegruendung: input.begruendung,
      });
      const typMap = {
        angenommen: 'vorschlag_angenommen',
        abgelehnt: 'vorschlag_abgelehnt',
        geaendert: 'vorschlag_geaendert',
      } as const;
      await auditRepository.append({
        typ: typMap[input.aktion],
        patientId,
        akteur: AKTEUR_FACHKRAFT,
        details: {
          vorschlagId: input.vorschlag.id,
          nbaModul: input.vorschlag.nbaModul,
          urspruenglicheMassnahme: input.vorschlag.massnahme,
          ...(input.bearbeiteteMassnahme ? { neueMassnahme: input.bearbeiteteMassnahme } : {}),
          ...(input.begruendung ? { begruendungFachkraft: input.begruendung } : {}),
        },
      });
    },
    onSuccess: invalidateAll,
    onError: (err) => setFehler((err as Error).message),
  });

  const manuelleMassnahmeMutation = useMutation({
    mutationFn: async (input: ManuelleMassnahmeInput & { nbaModul: NbaModulKey }) => {
      const neu: KiVorschlag = {
        id: uuid(),
        patientId,
        nbaModul: input.nbaModul,
        massnahme: input.massnahme,
        begruendung: input.begruendung || 'Manuell durch Fachkraft erfasst, ohne weitere Begründung.',
        prophylaxeBezug: input.prophylaxeBezug,
        zeittaktung: input.zeittaktung,
        konfidenzhinweis: '',
        quelle: 'Fachkraft (manuell erfasst)',
        erzeugtAm: new Date().toISOString(),
        modell: 'manuell',
        status: 'angenommen',
        herkunft: 'manuell',
      };
      await suggestionRepository.saveMany([neu]);
      await auditRepository.append({
        typ: 'massnahme_manuell_erfasst',
        patientId,
        akteur: AKTEUR_FACHKRAFT,
        details: { nbaModul: input.nbaModul, massnahme: input.massnahme },
      });
      return neu;
    },
    onSuccess: () => {
      setFehler(null);
      setManuellesModul(null);
      invalidateAll();
    },
    onError: (err) => setFehler((err as Error).message),
  });

  const releaseMutation = useMutation({
    mutationFn: async () => {
      await pflegeplanungRepository.release(patientId);
      await auditRepository.append({
        typ: 'pflegeplanung_freigegeben',
        patientId,
        akteur: AKTEUR_FACHKRAFT,
        details: {
          angenommen: suggestions.filter((s) => s.status === 'angenommen').length,
          geaendert: suggestions.filter((s) => s.status === 'geaendert').length,
          abgelehnt: suggestions.filter((s) => s.status === 'abgelehnt').length,
        },
      });
    },
    onSuccess: invalidateAll,
    onError: (err) => setFehler((err as Error).message),
  });

  const alleEntschieden =
    suggestions.length > 0 && relevanteModule.every((m) => suggestions.some((s) => s.nbaModul === m.modul && s.status !== 'vorgeschlagen'));
  const istFreigegeben = Boolean(plan?.freigegeben);

  return (
    <div className="tab-panel">
      {fehler && <p className="fehler-hinweis">{fehler}</p>}

      {!istFreigegeben && moduleOhneVorschlag.length > 0 && (
        <button type="button" className="btn btn--primary" onClick={() => generateMutation.mutate()} disabled={generateMutation.isPending}>
          {generateMutation.isPending
            ? 'KI generiert Vorschläge…'
            : suggestions.length === 0
              ? 'KI-Vorschläge generieren'
              : `KI-Vorschläge für verbleibende Module generieren (${moduleOhneVorschlag.length})`}
        </button>
      )}

      <div className="patient-case__module">
        {patient.nbaEinstufungen.map((modulStatus) => {
          if (modulStatus.einstufung === 'keine_beeintraechtigung') {
            return (
              <div key={modulStatus.modul} className="nba-modul nba-modul--leer">
                <span className="nba-modul__titel">
                  {modulStatus.modul} – {NBA_MODULE[modulStatus.modul]}
                </span>
                <span className="nba-modul__hinweis">Keine Beeinträchtigung – kein Vorschlag nötig</span>
              </div>
            );
          }

          const vorschlag = suggestions.find((s) => s.nbaModul === modulStatus.modul);

          return (
            <div key={modulStatus.modul} className="nba-modul">
              <div className="nba-modul__kopf">
                <span className="nba-modul__titel">
                  {modulStatus.modul} – {NBA_MODULE[modulStatus.modul]}
                </span>
                <span className="nba-modul__einstufung">{NBA_EINSTUFUNG_LABEL[modulStatus.einstufung]}</span>
              </div>
              {vorschlag ? (
                <SuggestionCard
                  vorschlag={vorschlag}
                  disabled={decisionMutation.isPending || istFreigegeben}
                  onAnnehmen={(v) => decisionMutation.mutate({ vorschlag: v, aktion: 'angenommen' })}
                  onAblehnen={(v, begruendung) => decisionMutation.mutate({ vorschlag: v, aktion: 'abgelehnt', begruendung })}
                  onBearbeiten={(v, neueMassnahme, begruendung) =>
                    decisionMutation.mutate({ vorschlag: v, aktion: 'geaendert', bearbeiteteMassnahme: neueMassnahme, begruendung })
                  }
                />
              ) : suggestionsLaden ? (
                <p className="nba-modul__hinweis">Lade…</p>
              ) : manuellesModul === modulStatus.modul ? (
                <ManuelleMassnahmeForm
                  disabled={manuelleMassnahmeMutation.isPending}
                  onAbbrechen={() => setManuellesModul(null)}
                  onErfassen={(input) => manuelleMassnahmeMutation.mutate({ ...input, nbaModul: modulStatus.modul })}
                />
              ) : (
                <div className="nba-modul__leer-aktionen">
                  <p className="nba-modul__hinweis">Noch kein Vorschlag generiert.</p>
                  {!istFreigegeben && (
                    <button type="button" className="btn btn--muted" onClick={() => setManuellesModul(modulStatus.modul)}>
                      Maßnahme manuell erfassen
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {suggestions.length > 0 && !istFreigegeben && (
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => releaseMutation.mutate()}
          disabled={!alleEntschieden || releaseMutation.isPending}
          title={!alleEntschieden ? 'Erst möglich, wenn alle Vorschläge angenommen, geändert oder abgelehnt wurden.' : undefined}
        >
          {releaseMutation.isPending ? 'Wird freigegeben…' : 'Pflegeplanung freigeben'}
        </button>
      )}

      {istFreigegeben && (
        <p className="patient-case__freigegeben-hinweis">
          ✓ Pflegeplanung freigegeben am {plan?.freigegebenAm && new Date(plan.freigegebenAm).toLocaleString('de-DE')} – weitere Prüfung im Tab „MDK-Prüfung".
        </p>
      )}
    </div>
  );
}
