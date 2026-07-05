import type { Medikament } from '../domain/types';

// Passend zu den Biografien/NBA-Einstufungen aus syntheticPatients.ts.
// angesetztAm liegt bewusst in der Vergangenheit (Datumsformat 'YYYY-MM-DD',
// wie datumsSchluessel() es erzeugt), damit alle Medikamente unabhängig vom
// Aufrufdatum als aktiv gelten.
export const syntheticMedikamente: Medikament[] = [
  // Erika Musterfrau (pat-1) – Sturzrisiko nach Oberschenkelhalsbruch
  { id: 'med-1', patientId: 'pat-1', name: 'Ramipril 5mg', dosis: '1 Tablette', zeitpunkte: ['morgens'], angesetztAm: '2025-01-10' },
  { id: 'med-2', patientId: 'pat-1', name: 'ASS 100mg', dosis: '1 Tablette', zeitpunkte: ['morgens'], hinweis: 'nach dem Frühstück', angesetztAm: '2025-01-10' },
  { id: 'med-3', patientId: 'pat-1', name: 'Ibuprofen 400mg', dosis: '1 Tablette', zeitpunkte: ['mittags', 'abends'], hinweis: 'bei Bedarf, max. 2x täglich', angesetztAm: '2025-03-01' },

  // Herbert Beispiel (pat-2) – Diabetes, beginnende Demenz
  { id: 'med-4', patientId: 'pat-2', name: 'Metformin 1000mg', dosis: '1 Tablette', zeitpunkte: ['morgens', 'abends'], hinweis: 'zu den Mahlzeiten', angesetztAm: '2024-06-01' },
  { id: 'med-5', patientId: 'pat-2', name: 'Donepezil 10mg', dosis: '1 Tablette', zeitpunkte: ['abends'], angesetztAm: '2025-09-15' },

  // Fatima Vorlage (pat-3) – leichte Mobilitätseinschränkung nach Knie-OP
  { id: 'med-6', patientId: 'pat-3', name: 'Ibuprofen 400mg', dosis: '1 Tablette', zeitpunkte: ['abends'], hinweis: 'bei Schmerzen', angesetztAm: '2026-05-01' },

  // Klaus Referenz (pat-4) – palliative Begleitung, starke Schmerzsymptomatik
  { id: 'med-7', patientId: 'pat-4', name: 'Morphin-Tropfen', dosis: '10 Tropfen', zeitpunkte: ['morgens', 'mittags', 'abends', 'nachts'], hinweis: 'palliative Schmerztherapie', angesetztAm: '2026-02-01' },
  { id: 'med-8', patientId: 'pat-4', name: 'Macrogol', dosis: '1 Beutel', zeitpunkte: ['morgens'], hinweis: 'bei Bedarf', angesetztAm: '2026-02-01' },
];
