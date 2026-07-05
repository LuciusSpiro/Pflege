const STORAGE_KEY = 'careconnect-poc:ai-settings';

export interface AiSettings {
  baseUrl: string;
  model: string;
}

// Ollama läuft standardmäßig lokal auf Port 11434. Das Modell ist eines der
// über "ollama.com" bereitgestellten Cloud-Modelle (Tag ":cloud"), das der
// lokale Ollama-Daemon transparent weiterreicht – d.h. der Browser spricht
// ausschließlich mit localhost, nie direkt mit einem Cloud-Endpunkt.
export const DEFAULT_SETTINGS: AiSettings = {
  baseUrl: 'http://localhost:11434',
  model: 'kimi-k2.5:cloud',
};

export function loadAiSettings(): AiSettings {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return DEFAULT_SETTINGS;
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveAiSettings(settings: AiSettings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
