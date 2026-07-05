// Lokales Kalenderdatum (nicht UTC!) als 'YYYY-MM-DD'. Grundlage für
// "heutige Medikamentengaben" – new Date().toISOString().slice(0, 10) wäre
// nahe Mitternacht durch die Zeitzonenverschiebung fehleranfällig.
export function datumsSchluessel(d: Date = new Date()): string {
  const jahr = d.getFullYear();
  const monat = String(d.getMonth() + 1).padStart(2, '0');
  const tag = String(d.getDate()).padStart(2, '0');
  return `${jahr}-${monat}-${tag}`;
}

export function datumVorTagen(tage: number, bezug: Date = new Date()): Date {
  const d = new Date(bezug);
  d.setDate(d.getDate() - tage);
  return d;
}
