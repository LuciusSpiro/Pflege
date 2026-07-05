# CareConnect PoC – Pflegedokumentation, KI-Pflegeassistent & MDK-Lückenerkennung

Reiner Frontend-Prototyp zu den Modulen M1 (Pflegedokumentation: Pflegebericht, Medikamentenplan,
Dashboard), M2 (KI-Pflegeassistent) und M5 (MDK-Controlling) des
[CareConnect-Konzeptpapiers](../docs/CareConnect_Konzeptpapier_v2(1).docx). Hintergrund, Bewertung und die
regulatorische Einordnung stehen in [`../docs/CareConnect_Bewertung_und_PoC-Konzept.md`](../docs/CareConnect_Bewertung_und_PoC-Konzept.md).

Bewusst so erweitert, dass der PoC auch **ohne jede KI** echten Alltagsnutzen zeigt: Pflegebericht/
Verlaufsdokumentation und Medikamentenplan mit Verabreichungsnachweis sind vollständig regelbasiert.
Nur die Pflegeplanung (Tab „Pflegeplanung") nutzt ein LLM, klar als solches gekennzeichnet.

## Was das hier ist – und was nicht

- **Reines Frontend.** Es gibt kein eigenes Backend. Alle Daten (Fälle, Pflegeberichte, Medikamentenpläne,
  KI-Vorschläge, Freigaben, Audit-Log) liegen ausschließlich im `localStorage` des Browsers.
- **Datenzugriffsschicht wie bei einem echten Backend.** Die Komponenten rufen nie direkt `localStorage`
  auf, sondern eine Repository-Schicht (`src/api/*Repository.ts`) mit asynchronen Funktionen und
  künstlicher Netzwerklatenz – genau wie bei einem echten REST-Backend. Ein späterer Umstieg auf eine
  echte API ersetzt nur die Implementierung dieser Repositories (z.B. durch `fetch(...)`-Aufrufe), nicht
  die UI oder die React-Query-Hooks in `src/hooks/queries.ts`.
- **Ausschließlich fiktive Testdaten.** Vier synthetische Patientenfälle in `src/data/syntheticPatients.ts`,
  kein Bezug zu echten Personen.
- **Echte KI-Aufrufe an ein lokales Ollama.** Für die Pflegevorschläge wird der lokale Ollama-Dienst
  (`http://localhost:11434`) angesprochen – standardmäßig mit einem `:cloud`-Modell (z.B.
  `kimi-k2.5:cloud`), das Ollama transparent an ein Cloud-Modell weiterreicht. Der Browser selbst spricht
  nie direkt mit einem Cloud-Endpunkt.

## Voraussetzungen

- Node.js ≥ 20
- Lokal laufendes [Ollama](https://ollama.com) (`ollama serve`, meist automatisch als Dienst aktiv)
- Mindestens ein Modell verfügbar, z.B.:
  ```
  ollama pull kimi-k2.5:cloud
  ```
  (Cloud-Modelle erfordern einen kostenlosen Ollama-Account, `ollama signin` **und** ein aktives
  `ollama.com`-Abo – ohne Abo liefert Ollama einen `403: this model requires a subscription`-Fehler,
  den der PoC direkt anzeigt. Alternativ funktioniert jedes lokal installierte Modell wie `qwen3.5:9b`
  – Modellname unter „Einstellungen" im PoC eintragen und mit „Verbindung testen" prüfen.)

### Hinweis zu „Denk-Modellen" (qwen3.5, gpt-oss, kimi, …)

Modelle mit Reasoning/„Thinking"-Fähigkeit können bei erzwungenem JSON-Output ihr komplettes
Token-Budget für die interne Denkkette verbrauchen, bevor der eigentliche JSON-Content geschrieben
wird (Ollama liefert dann `done_reason: "length"` und einen leeren `content`). `ai/ollamaClient.ts`
setzt deshalb explizit `think: false` und ein großzügiges `num_predict`, um das zu vermeiden – beim
Testen mit einem anderen Modell ggf. beachten, falls „Unerwartetes Antwortformat" auftritt.

## Starten

```bash
npm install
npm run dev
```

Anschließend die angezeigte URL (i.d.R. http://localhost:5173) öffnen.

## Bedienung

Navigation über die linke Sidebar: **Dashboard** (Kennzahlen-Übersicht aller Fälle) / **Fälle**
(einfache Fallliste) / **Audit-Log** / **Einstellungen**. Innerhalb eines Falls gibt es fünf Tabs:

1. **Übersicht** – Biografie, NBA-Einstufungen (read-only) und Kennzahlen dieses Falls.
2. **Pflegebericht** – Verlaufsdokumentation erfassen (Kategorie, Freitext, Kürzel) und chronologisch
   einsehen. Rein regelbasiert, keine KI, append-only (kein Bearbeiten/Löschen).
3. **Medikamente** – Medikamentenplan je NBA-Zeittaktung, „Verabreichen"-Nachweis mit Zeitstempel und
   Kürzel, Warnhinweis bei zeitgleicher Einnahme mehrerer Medikamente. Ebenfalls vollständig regelbasiert.
4. **Pflegeplanung** – der KI-Pflegeassistent: **KI-Vorschläge generieren** ruft Ollama auf und erzeugt je
   NBA-Modul mit dokumentierter Beeinträchtigung einen strukturierten Vorschlag (Maßnahme, Begründung,
   Zeittaktung, Prophylaxebezug, Konfidenzhinweis, Quelle). Jeder Vorschlag muss einzeln **angenommen**,
   **abgelehnt** (mit Pflichtbegründung) oder **bearbeitet** (mit Pflichtbegründung) werden – nichts wird
   automatisch übernommen (Human-in-the-Loop). Sind alle Vorschläge entschieden, kann die Pflegeplanung
   freigegeben werden.
5. **MDK-Prüfung** – nach Freigabe der Pflegeplanung ausführbar: MDK-Lückenprüfung (Ampel grün/gelb/rot
   je NBA-Modul), ebenfalls regelbasiert statt KI-gestützt (Begründung siehe unten).

Im **Audit-Log** ist jede KI-Interaktion und jede Fachkraft-Entscheidung zur Pflegeplanung unveränderlich
protokolliert. Unter **Einstellungen** lassen sich Ollama-Endpunkt/Modell ändern, die Verbindung testen
und alle lokalen Testdaten zurücksetzen.

## Architektur

```
src/
  domain/        Fachliche Typen + reine Regelwerke (MDK-Lückenprüfung, Medikationsstatus, Dashboard-Kennzahlen, Datum)
  data/          Synthetische Testfälle, Pflegeberichte, Medikamentenpläne (Seed-Daten)
  api/           "Backend"-Schicht: Repositories über localStorage, async + simulierte Latenz
  ai/            Ollama-Client, Zod-Schema für die KI-Antwort, Prompt-Bau, Retry-bei-Parsefehler
  app/           App-weite Nutzereinstellungen (Fachkraft-Kürzel), getrennt von den KI-Settings
  hooks/         React-Query-Hooks über den Repositories (Caching/Invalidation wie bei echter API)
  components/    UI: Sidebar, Dashboard, Fall-Shell mit Tabs (Übersicht/Pflegebericht/Medikamente/Pflegeplanung/MDK), Audit-Log, Einstellungen
```

Jeder Patienten-Tab lädt seine Daten selbst über eigene Hooks – keine Prop-Drilling-Ketten von der
Fall-Shell nach unten. Die vier Kern-Repositories aus dem ursprünglichen KI-PoC (`patientRepository`,
`suggestionRepository`, `pflegeplanungRepository`, `mdkPruefungRepository`) sind unverändert, ergänzt um
`pflegeberichtRepository`, `medikamentRepository` und `medikamentGabeRepository` nach demselben Muster.

### Wichtige Falle: Lese-Snapshot erst bei Auflösung der simulierten Latenz

`api/localDb.ts` bietet zwei Helfer: `delay(value)` für Schreib-Bestätigungen (der Rückgabewert steht
schon fest) und `delayCompute(() => …)` für **alle** Lese-Zugriffe. Der Unterschied ist kein Stildetail:
`delay(ensureSeeded())` liest die Collection sofort beim Aufruf und verzögert nur die Rückgabe – läuft in
diesem Moment noch ein älterer, langsamerer Fetch für dieselbe Ressource (z.B. der Erst-Fetch beim
Tab-Mount), kann dessen veralteter Snapshot eine kurz danach erfolgte Mutation im UI wieder überschreiben.
`delayCompute` liest den Collection-Stand erst, wenn die Latenz abgelaufen ist, und vermeidet das
strukturell. Beim Hinzufügen neuer Repository-Methoden: **immer `delayCompute` für Lesezugriffe.**

### Warum die MDK-Lückenerkennung *kein* zweiter LLM-Aufruf ist

Bewusste Design-Entscheidung: `src/domain/mdkGapCheck.ts` ist ein deterministisches Regelwerk, keine
KI. Eine Prüfung, die über Vollständigkeit MDK-relevanter Dokumentation entscheidet, sollte für jede
Fachkraft nachvollziehbar und reproduzierbar sein – das lässt sich mit einem intransparenten
Sprachmodell nur schwer rechtfertigen (vgl. Transparenzpflicht Art. 13 AI Act). Das Konzeptpapier
beschreibt M5 zwar als „KI-gestützt", der PoC zeigt hier bewusst die robustere Alternative.

### Wo sich AI-Act-relevante Vorgaben im Code wiederfinden

| Anforderung | Umsetzung |
|---|---|
| Transparenz (Art. 13) | `AiBadge`-Komponente auf jedem Vorschlag, sichtbarer Modellname |
| Wirksame menschliche Aufsicht (Art. 14) | Kein Vorschlag wird ohne explizite Annahme/Änderung Teil der Pflegeplanung; Freigabe erst möglich, wenn alle Vorschläge entschieden sind |
| Protokollierung (Art. 12) / Aufbewahrung (Art. 26) | `auditRepository.ts` – append-only, keine Update-/Delete-Funktion |
| Nachvollziehbarkeit von Abweichungen | Pflichtfeld „Begründung" bei Ablehnung/Änderung eines Vorschlags |
| Grundlage für technische Dokumentation (Art. 11) | Striktes Zod-Schema (`ai/suggestionSchema.ts`) statt Freitext-Ausgabe |

## Bekannte Grenzen dieses PoC

- Keine Mandantenfähigkeit/Authentifizierung – für einen Einzelplatz-Test nicht relevant.
- Kein Offline-/Sync-Verhalten wie im Vollkonzept (Mobile-First/Offline), da rein browserbasiert.
- Die Qualität der KI-Vorschläge hängt vom gewählten Ollama-Modell ab; das ist gewollt, um im PoC
  verschiedene Modelle vergleichen zu können (Einstellungen → Modell ändern).
- Kein Anlegen/Absetzen von Medikamenten über die UI (nur Seed-Daten + Verabreichungsnachweis);
  `medikamentRepository.create()`/`.absetzen()` existieren bereits für eine spätere Erweiterung.
- Die Zeitgrenzen für "überfällig" je Zeittaktung (`domain/medikationsRegeln.ts`) sind feste
  Tagesstunden statt individueller Verordnungszeiten – bewusste PoC-Vereinfachung.
- Der Medikamentengaben-Seed wird beim ersten Aufruf relativ zu "jetzt" erzeugt und danach in
  localStorage fixiert; bei mehrtägiger Nutzung altert er wie echte Daten (siehe Kommentar in
  `medikamentGabeRepository.ts`).
