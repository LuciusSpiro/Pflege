const STORAGE_KEY = 'careconnect-poc:user-settings';

export interface UserSettings {
  fachkraftKuerzel: string;
}

const DEFAULT_SETTINGS: UserSettings = {
  fachkraftKuerzel: '',
};

// Bewusst getrennt von ai/settingsStore.ts: dort stehen KI-Endpunkt/Modell,
// hier die Identität der aktuell dokumentierenden Fachkraft (kein Login im
// PoC – nur ein Kürzel, das in Pflegebericht/Medikamentengabe vorbelegt wird).
export function loadUserSettings(): UserSettings {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return DEFAULT_SETTINGS;
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveUserSettings(settings: UserSettings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
