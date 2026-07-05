export class OllamaError extends Error {}

export interface OllamaMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface OllamaTagsModel {
  name: string;
}

// Prüft Erreichbarkeit + listet installierte/verfügbare Modelle (inkl. der
// ":cloud"-Modelle) auf. Wird von der Settings-UI für den "Verbindung
// testen"-Button und die Modellauswahl verwendet.
export async function fetchOllamaModels(baseUrl: string): Promise<string[]> {
  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/tags`);
  } catch (err) {
    throw new OllamaError(
      `Ollama unter ${baseUrl} nicht erreichbar. Läuft der lokale Ollama-Dienst? (${(err as Error).message})`,
    );
  }
  if (!response.ok) {
    throw new OllamaError(`Ollama antwortete mit Status ${response.status} auf /api/tags.`);
  }
  const data = (await response.json()) as { models?: OllamaTagsModel[] };
  return (data.models ?? []).map((m) => m.name);
}

// Einzelner, zustandsloser Chat-Aufruf gegen /api/chat. Die Konversation
// (messages) wird von den Aufrufern verwaltet, damit ein Reparatur-Turn bei
// ungültigem JSON möglich ist (siehe suggestionService.ts).
export async function ollamaChat(baseUrl: string, model: string, messages: OllamaMessage[]): Promise<string> {
  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        stream: false,
        messages,
        format: 'json',
        // "think: false" unterdrückt die Reasoning-Trace von Denk-Modellen
        // (z.B. qwen3.5, gpt-oss). Ohne das haben wir in der Praxis erlebt,
        // dass das gesamte Token-Budget von der Denkkette verbraucht wird,
        // bevor der eigentliche JSON-Content geschrieben wird
        // (done_reason: "length", content: "").  num_predict gibt zusätzlich
        // genug Raum für ein mehrteiliges JSON-Array.
        think: false,
        options: { temperature: 0.2, num_predict: 4096 },
      }),
    });
  } catch (err) {
    throw new OllamaError(
      `Ollama unter ${baseUrl} nicht erreichbar. Läuft der lokale Ollama-Dienst? (${(err as Error).message})`,
    );
  }

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new OllamaError(`Ollama antwortete mit Status ${response.status}: ${text.slice(0, 300)}`);
  }

  const data = (await response.json()) as { message?: { content?: string } };
  const content = data.message?.content;
  if (typeof content !== 'string' || content.trim().length === 0) {
    throw new OllamaError('Unerwartetes Antwortformat von Ollama (kein message.content).');
  }
  return content;
}
