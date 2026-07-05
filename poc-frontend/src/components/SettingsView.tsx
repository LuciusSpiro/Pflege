import { useState } from 'react';
import { fetchOllamaModels } from '../ai/ollamaClient';
import { DEFAULT_SETTINGS, loadAiSettings, saveAiSettings } from '../ai/settingsStore';
import { clearAllCollections } from '../api/localDb';

type Verbindungsstatus = { art: 'unbekannt' } | { art: 'lade' } | { art: 'ok'; modelle: string[] } | { art: 'fehler'; nachricht: string };

export function SettingsView() {
  const [settings, setSettings] = useState(loadAiSettings());
  const [status, setStatus] = useState<Verbindungsstatus>({ art: 'unbekannt' });
  const [gespeichertHinweis, setGespeichertHinweis] = useState(false);

  async function testeVerbindung() {
    setStatus({ art: 'lade' });
    try {
      const modelle = await fetchOllamaModels(settings.baseUrl);
      setStatus({ art: 'ok', modelle });
    } catch (err) {
      setStatus({ art: 'fehler', nachricht: (err as Error).message });
    }
  }

  function speichern() {
    saveAiSettings(settings);
    setGespeichertHinweis(true);
    setTimeout(() => setGespeichertHinweis(false), 2000);
  }

  return (
    <div className="settings-view">
      <p className="hinweis-box">
        Der Browser spricht ausschließlich mit dem lokalen Ollama-Dienst (Standard: http://localhost:11434). Ist
        dort ein Modell mit dem Suffix „:cloud" ausgewählt, reicht Ollama die Anfrage transparent an ein
        Cloud-Modell weiter – Patientendaten in diesem PoC sind aber ohnehin ausschließlich fiktiv.
      </p>

      <label htmlFor="base-url">Ollama-Endpunkt</label>
      <input
        id="base-url"
        type="text"
        value={settings.baseUrl}
        onChange={(e) => setSettings({ ...settings, baseUrl: e.target.value })}
      />

      <label htmlFor="model">Modell</label>
      <input
        id="model"
        type="text"
        value={settings.model}
        onChange={(e) => setSettings({ ...settings, model: e.target.value })}
        list="modell-vorschlaege"
        placeholder={DEFAULT_SETTINGS.model}
      />
      {status.art === 'ok' && (
        <datalist id="modell-vorschlaege">
          {status.modelle.map((m) => (
            <option key={m} value={m} />
          ))}
        </datalist>
      )}

      <div className="settings-view__actions">
        <button type="button" className="btn btn--primary" onClick={speichern}>
          Speichern
        </button>
        <button type="button" className="btn btn--muted" onClick={testeVerbindung} disabled={status.art === 'lade'}>
          {status.art === 'lade' ? 'Teste…' : 'Verbindung testen'}
        </button>
        {gespeichertHinweis && <span className="settings-view__gespeichert">Gespeichert.</span>}
      </div>

      {status.art === 'ok' && (
        <p className="settings-view__status settings-view__status--ok">
          Verbunden. {status.modelle.length} Modell(e) verfügbar, u.a.: {status.modelle.slice(0, 6).join(', ')}
        </p>
      )}
      {status.art === 'fehler' && <p className="settings-view__status settings-view__status--fehler">{status.nachricht}</p>}

      <hr />

      <h3>Testdaten zurücksetzen</h3>
      <p>Löscht alle lokal gespeicherten Fälle, Vorschläge, Freigaben und das Audit-Log aus diesem Browser.</p>
      <button
        type="button"
        className="btn btn--reject"
        onClick={() => {
          if (confirm('Wirklich alle lokalen PoC-Daten löschen?')) {
            clearAllCollections();
            location.reload();
          }
        }}
      >
        Alle lokalen Daten löschen
      </button>
    </div>
  );
}
