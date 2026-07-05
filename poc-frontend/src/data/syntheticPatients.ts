import type { Patient } from '../domain/types';

// Ausschließlich fiktive Testfälle für den PoC. Kein Bezug zu echten
// Personen oder echten Patientendaten (siehe Konzeptpapier-Bewertung,
// Abschnitt 3.2: "Bewusst außerhalb des PoC-Scopes: echte Patientendaten").
export const syntheticPatients: Patient[] = [
  {
    id: 'pat-1',
    name: 'Erika Musterfrau (fiktiv)',
    geburtsjahr: 1938,
    pflegegrad: 3,
    biografieStichpunkte: [
      'War Schneiderin, näht und strickt gern',
      'Angst vor erneutem Sturz nach Oberschenkelhalsbruch 2023',
      'Lebt mit Ehemann zusammen, der tagsüber berufstätig ist',
    ],
    nbaEinstufungen: [
      { modul: 'M1', einstufung: 'erhebliche_beeintraechtigung' },
      { modul: 'M2', einstufung: 'geringe_beeintraechtigung' },
      { modul: 'M3', einstufung: 'keine_beeintraechtigung' },
      { modul: 'M4', einstufung: 'erhebliche_beeintraechtigung' },
      { modul: 'M5', einstufung: 'geringe_beeintraechtigung' },
      { modul: 'M6', einstufung: 'geringe_beeintraechtigung' },
    ],
  },
  {
    id: 'pat-2',
    name: 'Herbert Beispiel (fiktiv)',
    geburtsjahr: 1945,
    pflegegrad: 4,
    biografieStichpunkte: [
      'Diabetes Typ 2, beginnende Demenz',
      'Ehemaliger Lkw-Fahrer, hört gern Radio',
      'Zunehmend orientierungslos am späten Nachmittag ("Sundowning")',
    ],
    nbaEinstufungen: [
      { modul: 'M1', einstufung: 'schwere_beeintraechtigung' },
      { modul: 'M2', einstufung: 'erhebliche_beeintraechtigung' },
      { modul: 'M3', einstufung: 'geringe_beeintraechtigung' },
      { modul: 'M4', einstufung: 'schwere_beeintraechtigung' },
      { modul: 'M5', einstufung: 'erhebliche_beeintraechtigung' },
      { modul: 'M6', einstufung: 'erhebliche_beeintraechtigung' },
    ],
  },
  {
    id: 'pat-3',
    name: 'Fatima Vorlage (fiktiv)',
    geburtsjahr: 1952,
    pflegegrad: 2,
    biografieStichpunkte: [
      'Leichte Mobilitätseinschränkung nach Knie-OP (2026)',
      'Ansonsten selbständig, möchte möglichst viel selbst erledigen',
    ],
    nbaEinstufungen: [
      { modul: 'M1', einstufung: 'geringe_beeintraechtigung' },
      { modul: 'M2', einstufung: 'keine_beeintraechtigung' },
      { modul: 'M3', einstufung: 'keine_beeintraechtigung' },
      { modul: 'M4', einstufung: 'geringe_beeintraechtigung' },
      { modul: 'M5', einstufung: 'keine_beeintraechtigung' },
      { modul: 'M6', einstufung: 'keine_beeintraechtigung' },
    ],
  },
  {
    id: 'pat-4',
    name: 'Klaus Referenz (fiktiv)',
    geburtsjahr: 1930,
    pflegegrad: 5,
    biografieStichpunkte: [
      'Dekubitus Stadium II am Steiß, Wundversorgung 2x täglich',
      'Palliative Begleitung, starke Schmerzsymptomatik',
      'Kommuniziert nur noch eingeschränkt verbal',
    ],
    nbaEinstufungen: [
      { modul: 'M1', einstufung: 'schwerste_beeintraechtigung' },
      { modul: 'M2', einstufung: 'schwere_beeintraechtigung' },
      { modul: 'M3', einstufung: 'erhebliche_beeintraechtigung' },
      { modul: 'M4', einstufung: 'schwerste_beeintraechtigung' },
      { modul: 'M5', einstufung: 'schwere_beeintraechtigung' },
      { modul: 'M6', einstufung: 'schwere_beeintraechtigung' },
    ],
  },
];
