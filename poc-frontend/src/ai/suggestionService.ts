import { v4 as uuid } from 'uuid';
import { NBA_EINSTUFUNG_LABEL, NBA_MODULE } from '../domain/types';
import type { KiVorschlag, NbaModulStatus, Patient } from '../domain/types';
import { ollamaChat, type OllamaMessage } from './ollamaClient';
import { loadAiSettings } from './settingsStore';
import { kiVorschlagListeSchema, SCHEMA_BESCHREIBUNG } from './suggestionSchema';

export class SuggestionGenerationError extends Error {}

function relevanteModule(patient: Patient): NbaModulStatus[] {
  return patient.nbaEinstufungen.filter((m) => m.einstufung !== 'keine_beeintraechtigung');
}

function buildSystemPrompt(): string {
  return [
    'Du bist ein fachlicher Assistent für examinierte Pflegefachkräfte in einem ambulanten Pflegedienst in Deutschland.',
    'Du erstellst Vorschläge für Pflegemaßnahmen auf Basis des Neuen Begutachtungsassessments (NBA).',
    'WICHTIG: Deine Vorschläge sind unverbindliche Entwürfe. Eine examinierte Pflegefachkraft prüft, ändert oder verwirft jeden Vorschlag einzeln, bevor er Teil der Pflegeplanung wird (Human-in-the-Loop). Du triffst keine endgültige Entscheidung.',
    'Formuliere fachsprachlich, konkret und MDK-tauglich, aber ohne Diagnosen zu stellen oder Medikamente zu dosieren.',
    SCHEMA_BESCHREIBUNG,
  ].join('\n\n');
}

function buildUserPrompt(patient: Patient, module: NbaModulStatus[]): string {
  const modulZeilen = module
    .map((m) => `- ${m.modul} (${NBA_MODULE[m.modul]}): ${NBA_EINSTUFUNG_LABEL[m.einstufung]}`)
    .join('\n');

  return [
    `Patientenfall (fiktiv, Alter ca. ${new Date().getFullYear() - patient.geburtsjahr} Jahre, Pflegegrad ${patient.pflegegrad}):`,
    `Biografie-Stichpunkte: ${patient.biografieStichpunkte.join('; ')}`,
    '',
    'Zu berücksichtigende NBA-Module mit dokumentierter Beeinträchtigung:',
    modulZeilen,
    '',
    `Erzeuge genau ein Vorschlagsobjekt pro genanntem Modul (also ${module.length} Objekte insgesamt).`,
  ].join('\n');
}

function extractJson(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  return fenced ? fenced[1].trim() : trimmed;
}

function parseAndValidate(raw: string) {
  const jsonText = extractJson(raw);
  let data: unknown;
  try {
    data = JSON.parse(jsonText);
  } catch (err) {
    throw new Error(`Antwort ist kein valides JSON: ${(err as Error).message}`);
  }
  const result = kiVorschlagListeSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Antwort entspricht nicht dem Schema: ${result.error.issues.map((i) => i.message).join('; ')}`);
  }
  return result.data;
}

// `module` erlaubt es Aufrufern, die Generierung auf eine Teilmenge der
// Module zu beschränken – z.B. wenn für einzelne Module bereits eine
// manuell erfasste Maßnahme existiert und nicht überschrieben werden soll
// (siehe PflegeplanungTab.tsx).
export async function generateSuggestionsForPatient(patient: Patient, module?: NbaModulStatus[]): Promise<KiVorschlag[]> {
  const zielModule = module ?? relevanteModule(patient);
  if (zielModule.length === 0) {
    return [];
  }

  const settings = loadAiSettings();
  const messages: OllamaMessage[] = [
    { role: 'system', content: buildSystemPrompt() },
    { role: 'user', content: buildUserPrompt(patient, zielModule) },
  ];

  let raw = await ollamaChat(settings.baseUrl, settings.model, messages);
  let parsed;
  try {
    parsed = parseAndValidate(raw);
  } catch (firstError) {
    // Ein Reparatur-Turn: Modell bekommt seinen eigenen fehlerhaften Output
    // plus die Fehlermeldung zurück und soll ausschließlich valides JSON
    // liefern. Schlägt das erneut fehl, wird der Fehler nach oben gereicht.
    messages.push({ role: 'assistant', content: raw });
    messages.push({
      role: 'user',
      content: `Das war ungültig: ${(firstError as Error).message}\nAntworte erneut ausschließlich mit einem validen JSON-Array gemäß Schema, ohne jeglichen weiteren Text.`,
    });
    try {
      raw = await ollamaChat(settings.baseUrl, settings.model, messages);
      parsed = parseAndValidate(raw);
    } catch (secondError) {
      throw new SuggestionGenerationError(
        `KI-Antwort auch nach Korrekturversuch ungültig: ${(secondError as Error).message}`,
      );
    }
  }

  const erzeugtAm = new Date().toISOString();
  return parsed.map((inhalt) => ({
    ...inhalt,
    id: uuid(),
    patientId: patient.id,
    erzeugtAm,
    modell: settings.model,
    status: 'vorgeschlagen' as const,
    herkunft: 'ki' as const,
  }));
}
