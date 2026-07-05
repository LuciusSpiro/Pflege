import { z } from 'zod';

// Exakte Form, in der die KI antworten muss. Wird sowohl für die
// Validierung der Modellantwort als auch zur Erzeugung der
// Schema-Beschreibung im System-Prompt genutzt (single source of truth).
export const kiVorschlagInhaltSchema = z.object({
  nbaModul: z.enum(['M1', 'M2', 'M3', 'M4', 'M5', 'M6']),
  massnahme: z.string().min(3, 'massnahme darf nicht leer sein'),
  begruendung: z.string().min(3, 'begruendung darf nicht leer sein'),
  prophylaxeBezug: z.string().optional(),
  zeittaktung: z.array(z.enum(['morgens', 'mittags', 'abends', 'nachts'])),
  konfidenzhinweis: z.string().min(3, 'konfidenzhinweis darf nicht leer sein'),
  quelle: z.string().min(3, 'quelle darf nicht leer sein'),
});

export const kiVorschlagListeSchema = z.array(kiVorschlagInhaltSchema).min(1);

export type KiVorschlagInhaltParsed = z.infer<typeof kiVorschlagInhaltSchema>;

export const SCHEMA_BESCHREIBUNG = `Antworte AUSSCHLIESSLICH mit einem JSON-Array. Jedes Element hat exakt diese Felder:
{
  "nbaModul": "M1" | "M2" | "M3" | "M4" | "M5" | "M6",
  "massnahme": string (konkrete Pflegemaßnahme),
  "begruendung": string (fachliche Begründung mit Bezug zur Einstufung/Biografie),
  "prophylaxeBezug": string (optional, z.B. "Sturzprophylaxe", "Dekubitusprophylaxe"),
  "zeittaktung": Array aus "morgens" | "mittags" | "abends" | "nachts",
  "konfidenzhinweis": string (kurzer Hinweis, wo besonders sorgfältige fachliche Prüfung nötig ist),
  "quelle": string (Bezug auf das NBA-Modul, z.B. "NBA-Modul 1")
}
Kein Freitext außerhalb des JSON-Arrays. Keine Markdown-Codeblöcke.`;
