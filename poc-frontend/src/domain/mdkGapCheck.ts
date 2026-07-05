import { NBA_EINSTUFUNG_LABEL, NBA_MODULE } from './types';
import type { KiVorschlag, MdkPruefkriterium, Patient } from './types';

// Bewusste Design-Entscheidung für den PoC: Die MDK-Lückenerkennung ist hier
// regelbasiert (klassische Logik), NICHT ein weiterer LLM-Aufruf. Begründung
// siehe docs/CareConnect_Bewertung_und_PoC-Konzept.md, Abschnitt 3: Eine
// Prüfung, die über Vollständigkeit von MDK-Pflichtangaben entscheidet,
// sollte deterministisch und für jede Fachkraft nachvollziehbar sein statt
// von einem intransparenten Modell bewertet zu werden. Das ist zugleich
// leichter mit Art. 13 AI Act (Transparenz) vereinbar.

const HOHE_SCHWERE: ReadonlySet<string> = new Set([
  'erhebliche_beeintraechtigung',
  'schwere_beeintraechtigung',
  'schwerste_beeintraechtigung',
]);

function finaleMassnahmenFuerModul(modul: string, vorschlaege: KiVorschlag[]): KiVorschlag[] {
  return vorschlaege.filter(
    (v) => v.nbaModul === modul && (v.status === 'angenommen' || v.status === 'geaendert'),
  );
}

export function runMdkGapCheck(patient: Patient, vorschlaege: KiVorschlag[]): MdkPruefkriterium[] {
  const kriterien: MdkPruefkriterium[] = [];
  const relevanteModule = patient.nbaEinstufungen.filter((m) => m.einstufung !== 'keine_beeintraechtigung');

  for (const modulStatus of relevanteModule) {
    const modulTitel = NBA_MODULE[modulStatus.modul];
    const finale = finaleMassnahmenFuerModul(modulStatus.modul, vorschlaege);

    if (finale.length === 0) {
      kriterien.push({
        id: `vollstaendigkeit-${modulStatus.modul}`,
        bezeichnung: `${modulStatus.modul} – ${modulTitel}`,
        nbaModul: modulStatus.modul,
        status: 'rot',
        hinweis: `Keine freigegebene Maßnahme für ein Modul mit dokumentierter ${NBA_EINSTUFUNG_LABEL[modulStatus.einstufung]}.`,
      });
      continue;
    }

    const ohneZeittaktung = finale.every((v) => v.zeittaktung.length === 0);
    if (ohneZeittaktung && HOHE_SCHWERE.has(modulStatus.einstufung)) {
      kriterien.push({
        id: `zeittaktung-${modulStatus.modul}`,
        bezeichnung: `${modulStatus.modul} – ${modulTitel}`,
        nbaModul: modulStatus.modul,
        status: 'gelb',
        hinweis:
          'Maßnahme vorhanden, aber ohne zeitliche Taktung – bei dieser Beeinträchtigungsschwere für die MDK-Prüfung empfohlen.',
      });
      continue;
    }

    kriterien.push({
      id: `vollstaendigkeit-${modulStatus.modul}`,
      bezeichnung: `${modulStatus.modul} – ${modulTitel}`,
      nbaModul: modulStatus.modul,
      status: 'gruen',
      hinweis: 'Vollständig dokumentiert.',
    });
  }

  const abgelehnteOhneErsatz = relevanteModule.filter((modulStatus) => {
    const hatAbgelehnten = vorschlaege.some(
      (v) => v.nbaModul === modulStatus.modul && v.status === 'abgelehnt',
    );
    const hatFinale = finaleMassnahmenFuerModul(modulStatus.modul, vorschlaege).length > 0;
    return hatAbgelehnten && !hatFinale;
  });

  for (const modulStatus of abgelehnteOhneErsatz) {
    kriterien.push({
      id: `abgelehnt-ohne-ersatz-${modulStatus.modul}`,
      bezeichnung: `${modulStatus.modul} – ${NBA_MODULE[modulStatus.modul]} (Ersatzmaßnahme)`,
      nbaModul: modulStatus.modul,
      status: 'gelb',
      hinweis: 'KI-Vorschlag wurde abgelehnt, aber es wurde bisher keine alternative Maßnahme freigegeben.',
    });
  }

  return kriterien;
}
