import type { PflegeberichtEintrag } from '../domain/types';

// Feste, plausible Zeitstempel aus der jüngeren Vergangenheit – für einen
// Pflegebericht (im Gegensatz zu Medikamentengaben) ist es unproblematisch,
// wenn die Demo-Einträge mit der Zeit "älter" werden, echte Berichte sind ja
// ebenfalls chronologisch fortlaufend und nicht tagesaktuell befristet.
export const syntheticPflegeberichte: PflegeberichtEintrag[] = [
  {
    id: 'bericht-1',
    patientId: 'pat-1',
    timestamp: '2026-07-01T08:15:00.000Z',
    kategorie: 'beobachtung',
    text: 'Sicherer beim Aufstehen aus dem Bett, keine Sturzangst-Äußerung heute. Rollator wird selbständig genutzt.',
    erstellerKuerzel: 'AB',
  },
  {
    id: 'bericht-2',
    patientId: 'pat-1',
    timestamp: '2026-07-02T14:30:00.000Z',
    kategorie: 'mobilitaet',
    text: 'Transfer Bett-Stuhl mit Haltegriffen selbständig durchgeführt, keine Auffälligkeiten.',
    erstellerKuerzel: 'AB',
  },
  {
    id: 'bericht-3',
    patientId: 'pat-1',
    timestamp: '2026-07-03T16:00:00.000Z',
    kategorie: 'allgemein',
    text: 'Strickprojekt für Enkelkind fortgesetzt, gute Stimmung, freut sich auf Besuch am Wochenende.',
    erstellerKuerzel: 'CD',
  },

  {
    id: 'bericht-4',
    patientId: 'pat-2',
    timestamp: '2026-07-01T17:45:00.000Z',
    kategorie: 'beobachtung',
    text: 'Nachmittags zunehmend unruhig und desorientiert ("Sundowning"), durch ruhiges Ansprechen beruhigt.',
    erstellerKuerzel: 'EF',
  },
  {
    id: 'bericht-5',
    patientId: 'pat-2',
    timestamp: '2026-07-02T08:00:00.000Z',
    kategorie: 'ernaehrung',
    text: 'Blutzucker vor dem Frühstück kontrolliert: 128 mg/dl. Frühstück vollständig eingenommen.',
    erstellerKuerzel: 'AB',
  },
  {
    id: 'bericht-6',
    patientId: 'pat-2',
    timestamp: '2026-07-03T09:10:00.000Z',
    kategorie: 'allgemein',
    text: 'Hat gerne Radio gehört, konnte sich an alte Lkw-Fahrten erinnern und davon erzählen.',
    erstellerKuerzel: 'CD',
  },

  {
    id: 'bericht-7',
    patientId: 'pat-3',
    timestamp: '2026-07-02T11:20:00.000Z',
    kategorie: 'mobilitaet',
    text: 'Gehstrecke im Wohnbereich ohne Hilfsmittel gesteigert, Knie zeigt keine Schwellung.',
    erstellerKuerzel: 'EF',
  },
  {
    id: 'bericht-8',
    patientId: 'pat-3',
    timestamp: '2026-07-03T11:00:00.000Z',
    kategorie: 'allgemein',
    text: 'Möchte Kompressionsstrümpfe künftig wieder selbst anziehen, wurde dabei unterstützt und angeleitet.',
    erstellerKuerzel: 'EF',
  },

  {
    id: 'bericht-9',
    patientId: 'pat-4',
    timestamp: '2026-07-01T07:30:00.000Z',
    kategorie: 'beobachtung',
    text: 'Schmerzskala 3/10 am Morgen, Patient wirkt ruhig, Kommunikation nur über Blickkontakt.',
    erstellerKuerzel: 'GH',
  },
  {
    id: 'bericht-10',
    patientId: 'pat-4',
    timestamp: '2026-07-02T07:45:00.000Z',
    kategorie: 'medikation',
    text: 'Wundversorgung Steiß durchgeführt, Verband gewechselt. Wundrand reizlos, kein Exsudat.',
    erstellerKuerzel: 'GH',
  },
  {
    id: 'bericht-11',
    patientId: 'pat-4',
    timestamp: '2026-07-03T20:15:00.000Z',
    kategorie: 'beobachtung',
    text: 'Abends unruhig, Schmerzskala 5/10, zusätzliche Bedarfsmedikation nach Arztanordnung erwogen.',
    erstellerKuerzel: 'GH',
  },
];
