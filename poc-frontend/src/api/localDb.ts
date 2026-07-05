// Ersatz für eine echte HTTP-Persistenzschicht. Alle Zugriffe laufen
// bewusst asynchron und mit künstlicher Latenz, damit die aufrufenden
// Repositories/Hooks exakt so aussehen wie bei einer echten REST-API.
// Ein späterer Umstieg auf ein echtes Backend ändert nur diese Datei
// (bzw. ersetzt die Repositories durch fetch()-Aufrufe) – nicht die UI.

const NAMESPACE = 'careconnect-poc';
const SIMULATED_LATENCY_MS = 300;

function storageKey(collection: string): string {
  return `${NAMESPACE}:${collection}`;
}

export function delay<T>(value: T, ms: number = SIMULATED_LATENCY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// Für lesende Zugriffe: `compute` wird erst NACH der simulierten Latenz
// aufgerufen, nicht davor. Mit `delay(value)` würde `value` sofort beim
// Aufruf gelesen und der veraltete Stand erst verzögert zurückgegeben – bei
// einem noch laufenden Erst-Fetch, währenddessen woanders geschrieben wird
// (z.B. Mutation + invalidateQueries kurz nach dem Mount), liefert React
// Query dann einen veralteten Snapshot aus, obwohl der Schreibvorgang schon
// abgeschlossen war. `delayCompute` liest immer den aktuellen Stand.
export function delayCompute<T>(compute: () => T, ms: number = SIMULATED_LATENCY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(compute()), ms));
}

export function readCollection<T>(collection: string): T[] {
  const raw = localStorage.getItem(storageKey(collection));
  if (!raw) return [];
  try {
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

export function writeCollection<T>(collection: string, items: T[]): void {
  localStorage.setItem(storageKey(collection), JSON.stringify(items));
}

// Für Debug/Reset-Zwecke im PoC (z.B. "Testdaten zurücksetzen"-Button).
export function clearAllCollections(): void {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(`${NAMESPACE}:`))
    .forEach((k) => localStorage.removeItem(k));
}
