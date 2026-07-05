import { useState } from 'react';
import { NBA_MODULE } from '../domain/types';
import type { KiVorschlag } from '../domain/types';
import { AiBadge } from './AiBadge';

interface SuggestionCardProps {
  vorschlag: KiVorschlag;
  onAnnehmen: (vorschlag: KiVorschlag) => void;
  onAblehnen: (vorschlag: KiVorschlag, begruendung: string) => void;
  onBearbeiten: (vorschlag: KiVorschlag, neueMassnahme: string, begruendung: string) => void;
  disabled: boolean;
}

type FormModus = 'keine' | 'ablehnen' | 'bearbeiten';

export function SuggestionCard({ vorschlag, onAnnehmen, onAblehnen, onBearbeiten, disabled }: SuggestionCardProps) {
  const [formModus, setFormModus] = useState<FormModus>('keine');
  const [begruendung, setBegruendung] = useState('');
  const [neueMassnahme, setNeueMassnahme] = useState(vorschlag.massnahme);

  const istEntschieden = vorschlag.status !== 'vorgeschlagen';
  const istKi = (vorschlag.herkunft ?? 'ki') === 'ki';

  function submitAblehnen() {
    if (begruendung.trim().length < 3) return;
    onAblehnen(vorschlag, begruendung.trim());
    setFormModus('keine');
  }

  function submitBearbeiten() {
    if (begruendung.trim().length < 3 || neueMassnahme.trim().length < 3) return;
    onBearbeiten(vorschlag, neueMassnahme.trim(), begruendung.trim());
    setFormModus('keine');
  }

  return (
    <div className={`suggestion-card suggestion-card--${vorschlag.status}`}>
      <div className="suggestion-card__header">
        <span className="suggestion-card__modul">
          {vorschlag.nbaModul} – {NBA_MODULE[vorschlag.nbaModul]}
        </span>
        {istKi ? <AiBadge modell={vorschlag.modell} /> : <span className="manuell-badge">Manuell erfasst</span>}
      </div>

      <p className="suggestion-card__massnahme">
        {vorschlag.status === 'geaendert' && vorschlag.bearbeiteteMassnahme
          ? vorschlag.bearbeiteteMassnahme
          : vorschlag.massnahme}
      </p>

      <dl className="suggestion-card__meta">
        <dt>Begründung</dt>
        <dd>{vorschlag.begruendung}</dd>
        {vorschlag.prophylaxeBezug && (
          <>
            <dt>Prophylaxebezug</dt>
            <dd>{vorschlag.prophylaxeBezug}</dd>
          </>
        )}
        <dt>Zeittaktung</dt>
        <dd>{vorschlag.zeittaktung.length > 0 ? vorschlag.zeittaktung.join(', ') : '—'}</dd>
        <dt>Quelle</dt>
        <dd>{vorschlag.quelle}</dd>
        {istKi && (
          <>
            <dt>Hinweis der KI</dt>
            <dd className="suggestion-card__konfidenz">{vorschlag.konfidenzhinweis}</dd>
          </>
        )}
      </dl>

      {istEntschieden ? (
        <div className="suggestion-card__entschieden">
          <span className={`status-pill status-pill--${vorschlag.status}`}>
            {vorschlag.status === 'angenommen' && 'Angenommen'}
            {vorschlag.status === 'abgelehnt' && 'Abgelehnt'}
            {vorschlag.status === 'geaendert' && 'Geändert & angenommen'}
          </span>
          {vorschlag.fachkraftBegruendung && (
            <p className="suggestion-card__fachkraft-begruendung">
              Begründung Fachkraft: {vorschlag.fachkraftBegruendung}
            </p>
          )}
        </div>
      ) : (
        <div className="suggestion-card__actions">
          {formModus === 'keine' && (
            <>
              <button type="button" className="btn btn--accept" onClick={() => onAnnehmen(vorschlag)} disabled={disabled}>
                Annehmen
              </button>
              <button type="button" className="btn btn--edit" onClick={() => setFormModus('bearbeiten')} disabled={disabled}>
                Bearbeiten
              </button>
              <button type="button" className="btn btn--reject" onClick={() => setFormModus('ablehnen')} disabled={disabled}>
                Ablehnen
              </button>
            </>
          )}

          {formModus === 'ablehnen' && (
            <div className="suggestion-card__form">
              <label htmlFor={`begruendung-${vorschlag.id}`}>Begründung für Ablehnung (Pflichtfeld)</label>
              <textarea
                id={`begruendung-${vorschlag.id}`}
                value={begruendung}
                onChange={(e) => setBegruendung(e.target.value)}
                rows={2}
              />
              <div className="suggestion-card__form-actions">
                <button type="button" className="btn btn--reject" onClick={submitAblehnen} disabled={begruendung.trim().length < 3}>
                  Ablehnung bestätigen
                </button>
                <button type="button" className="btn btn--muted" onClick={() => setFormModus('keine')}>
                  Abbrechen
                </button>
              </div>
            </div>
          )}

          {formModus === 'bearbeiten' && (
            <div className="suggestion-card__form">
              <label htmlFor={`massnahme-${vorschlag.id}`}>Geänderte Maßnahme</label>
              <textarea
                id={`massnahme-${vorschlag.id}`}
                value={neueMassnahme}
                onChange={(e) => setNeueMassnahme(e.target.value)}
                rows={2}
              />
              <label htmlFor={`begruendung-edit-${vorschlag.id}`}>Begründung für Änderung (Pflichtfeld)</label>
              <textarea
                id={`begruendung-edit-${vorschlag.id}`}
                value={begruendung}
                onChange={(e) => setBegruendung(e.target.value)}
                rows={2}
              />
              <div className="suggestion-card__form-actions">
                <button
                  type="button"
                  className="btn btn--edit"
                  onClick={submitBearbeiten}
                  disabled={begruendung.trim().length < 3 || neueMassnahme.trim().length < 3}
                >
                  Änderung übernehmen
                </button>
                <button type="button" className="btn btn--muted" onClick={() => setFormModus('keine')}>
                  Abbrechen
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
