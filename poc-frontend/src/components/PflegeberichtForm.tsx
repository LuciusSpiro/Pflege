import { useState } from 'react';
import { loadUserSettings, saveUserSettings } from '../app/userSettingsStore';
import { PFLEGEBERICHT_KATEGORIE_LABEL } from '../domain/types';
import type { PflegeberichtKategorie } from '../domain/types';

const KATEGORIEN = Object.keys(PFLEGEBERICHT_KATEGORIE_LABEL) as PflegeberichtKategorie[];

interface PflegeberichtFormProps {
  onErfassen: (input: { kategorie: PflegeberichtKategorie; text: string; erstellerKuerzel: string }) => void;
  disabled: boolean;
}

export function PflegeberichtForm({ onErfassen, disabled }: PflegeberichtFormProps) {
  const [kategorie, setKategorie] = useState<PflegeberichtKategorie>('allgemein');
  const [text, setText] = useState('');
  const [kuerzel, setKuerzel] = useState(loadUserSettings().fachkraftKuerzel);

  function submit() {
    if (text.trim().length < 3 || kuerzel.trim().length === 0) return;
    saveUserSettings({ fachkraftKuerzel: kuerzel.trim() });
    onErfassen({ kategorie, text: text.trim(), erstellerKuerzel: kuerzel.trim() });
    setText('');
  }

  return (
    <div className="pflegebericht-form">
      <div className="pflegebericht-form__zeile">
        <div>
          <label htmlFor="bericht-kategorie">Kategorie</label>
          <select id="bericht-kategorie" value={kategorie} onChange={(e) => setKategorie(e.target.value as PflegeberichtKategorie)}>
            {KATEGORIEN.map((k) => (
              <option key={k} value={k}>
                {PFLEGEBERICHT_KATEGORIE_LABEL[k]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="bericht-kuerzel">Kürzel</label>
          <input id="bericht-kuerzel" type="text" value={kuerzel} maxLength={6} onChange={(e) => setKuerzel(e.target.value)} placeholder="z.B. AB" />
        </div>
      </div>
      <label htmlFor="bericht-text">Berichtseintrag</label>
      <textarea id="bericht-text" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Beobachtung, Verlauf, Besonderheiten…" />
      <button type="button" className="btn btn--primary" onClick={submit} disabled={disabled || text.trim().length < 3 || kuerzel.trim().length === 0}>
        Eintrag erfassen
      </button>
    </div>
  );
}
