import { useState } from 'react';
import type { Zeittaktung } from '../domain/types';

const ZEITPUNKTE: Zeittaktung[] = ['morgens', 'mittags', 'abends', 'nachts'];
const ZEITPUNKT_LABEL: Record<Zeittaktung, string> = {
  morgens: 'Morgens',
  mittags: 'Mittags',
  abends: 'Abends',
  nachts: 'Nachts',
};

export interface ManuelleMassnahmeInput {
  massnahme: string;
  begruendung: string;
  prophylaxeBezug?: string;
  zeittaktung: Zeittaktung[];
}

interface ManuelleMassnahmeFormProps {
  onErfassen: (input: ManuelleMassnahmeInput) => void;
  onAbbrechen: () => void;
  disabled: boolean;
}

export function ManuelleMassnahmeForm({ onErfassen, onAbbrechen, disabled }: ManuelleMassnahmeFormProps) {
  const [massnahme, setMassnahme] = useState('');
  const [begruendung, setBegruendung] = useState('');
  const [prophylaxeBezug, setProphylaxeBezug] = useState('');
  const [zeittaktung, setZeittaktung] = useState<Zeittaktung[]>([]);

  function toggleZeitpunkt(z: Zeittaktung) {
    setZeittaktung((prev) => (prev.includes(z) ? prev.filter((p) => p !== z) : [...prev, z]));
  }

  function submit() {
    if (massnahme.trim().length < 3) return;
    onErfassen({
      massnahme: massnahme.trim(),
      begruendung: begruendung.trim(),
      prophylaxeBezug: prophylaxeBezug.trim() || undefined,
      zeittaktung,
    });
  }

  return (
    <div className="manuelle-massnahme-form">
      <label htmlFor="manuell-massnahme">Maßnahme</label>
      <textarea
        id="manuell-massnahme"
        rows={2}
        value={massnahme}
        onChange={(e) => setMassnahme(e.target.value)}
        placeholder="z.B. Unterstützung beim Anziehen der Kompressionsstrümpfe"
      />

      <label htmlFor="manuell-begruendung">Begründung (optional)</label>
      <textarea id="manuell-begruendung" rows={2} value={begruendung} onChange={(e) => setBegruendung(e.target.value)} />

      <label htmlFor="manuell-prophylaxe">Prophylaxebezug (optional)</label>
      <input
        id="manuell-prophylaxe"
        type="text"
        value={prophylaxeBezug}
        onChange={(e) => setProphylaxeBezug(e.target.value)}
        placeholder="z.B. Sturzprophylaxe"
      />

      <span className="manuelle-massnahme-form__label">Zeittaktung (optional)</span>
      <div className="manuelle-massnahme-form__zeittaktung">
        {ZEITPUNKTE.map((z) => (
          <label key={z} className="manuelle-massnahme-form__checkbox">
            <input type="checkbox" checked={zeittaktung.includes(z)} onChange={() => toggleZeitpunkt(z)} />
            {ZEITPUNKT_LABEL[z]}
          </label>
        ))}
      </div>

      <div className="manuelle-massnahme-form__actions">
        <button type="button" className="btn btn--accept" onClick={submit} disabled={disabled || massnahme.trim().length < 3}>
          Maßnahme übernehmen
        </button>
        <button type="button" className="btn btn--muted" onClick={onAbbrechen}>
          Abbrechen
        </button>
      </div>
    </div>
  );
}
