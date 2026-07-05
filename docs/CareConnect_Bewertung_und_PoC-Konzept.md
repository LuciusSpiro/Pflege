# CareConnect – Bewertung, EU-AI-Act-Einstufung & PoC-Konzept

*Bezug: `CareConnect_Konzeptpapier_v2(1).docx`, Version 2.0, Stand 30.06.2025*
*Diese Bewertung: Stand Juli 2026*

---

## 1. Bewertung des Konzeptpapiers

### 1.1 Gesamteindruck

Das Konzeptpapier ist für ein frühes Anforderungsdokument ungewöhnlich vollständig: Es deckt Produktarchitektur, fachliche Module, Technik-Stack, Datenschutz, Recht, Projektplan, Budget, Risiken und KPIs ab und wirkt in sich konsistent. Die Grundentscheidung, Pflegedokumentation, KI-Unterstützung, Tourenplanung, Abrechnung/TI und Mitarbeiterorganisation in einer Plattform zu bündeln statt als Insellösungen, ist strategisch richtig – genau das ist die Schwäche etablierter Konkurrenzprodukte (Vivendi, Medifox, Snap), die im Papier zwar als Kompatibilitätsziele, aber nie als Wettbewerber erwähnt werden.

### 1.2 Stärken

- **Human-in-the-Loop als Designprinzip, nicht als Feigenblatt.** Modul M2 ist explizit als Vorschlagssystem konzipiert, jede Maßnahmenplanung erfordert Fachkraftfreigabe (Abschnitt 3, M2 und Tabelle NBA-Modul/KI-Leistung/Menschliche Prüfung). Das ist fachlich richtig und – wie Abschnitt 2 dieses Dokuments zeigt – auch regulatorisch die einzig sinnvolle Ausgangsbasis.
- **Mobile-First/Offline-Konzept passt zur Zielgruppe.** Ambulante Pflege findet unterwegs statt, oft mit schlechter Netzabdeckung; SQLite-lokal mit Sync ist die richtige technische Grundentscheidung (Abschnitt 4.2).
- **Datenschutz/Sicherheit sind nicht nachträglich angeflanscht.** BSI-C5-Hosting, deutsche Rechenzentren, Pseudonymisierung für KI-Training, DSFA bereits durchgeführt, externe DSB eingebunden (Abschnitt 4.3) – das ist ein solides Fundament, das sich für die AI-Act-Konformität weiterverwenden lässt (siehe Abschnitt 2.4).
- **Multiplikatoren-Schulungsmodell** (Abschnitt 6.1) ist aus echter Erfahrung (Vivendi-PD-Einführung) abgeleitet und adressiert das reale Risiko "geringe Akzeptanz bei älterem Pflegepersonal" konkret statt nur zu benennen.
- **KPIs sind überwiegend messbar** (Abschnitt 9) und decken Zeitersparnis, Qualität, Verfügbarkeit und Wirtschaftlichkeit ab.

### 1.3 Schwächen und offene Punkte

- **Regulatorik wird unterschätzt.** Der EU AI Act taucht nur als eine Zeile in der Rechtstabelle auf ("Risikoeinstufung KI-System im Gesundheitsbereich" → "Human-in-the-Loop, Transparenzpflichten", Abschnitt 5). Es fehlt jede Aussage zu: Verhältnis zur Medizinprodukte-Verordnung (MDR), Konformitätsbewertungspflicht, technischer Dokumentation, Registrierungspflicht in der EU-Datenbank, und – besonders wichtig – zu den Pflichten, die nicht CareConnect als Hersteller, sondern die **einzelnen Pflegedienste als Betreiber** treffen. Das ist der größte inhaltliche Nachbesserungsbedarf des Papiers (Details: Abschnitt 2).
- **TI-Anbindung ist der größte Zeit-/Kostenrisikofaktor, aber knapp bemessen.** Phase 4 (TI-Konnektor, Abrechnungsschnittstellen, BSI-Zertifizierung) ist mit 4 Monaten veranschlagt (Abschnitt 6), während das Risiko "TI-Anbindung schlägt fehl / Zertifizierungsverzögerung" selbst als "Hoch/Hoch" eingestuft wird (Abschnitt 8). Diese beiden Aussagen passen nicht zusammen – gematik-Zulassungsverfahren für Konnektoren dauern in der Praxis regelmäßig länger als vom Hersteller geplant.
- **Keine Wettbewerbsanalyse.** Medifox, Snap und Connext Vivendi dominieren den Markt für ambulante Pflegesoftware in Deutschland. Ohne Aussage zu Differenzierung (außer "KI-Modul" und "moderneres Mobile-Erlebnis") ist die Marktchancenbewertung unvollständig – das betrifft direkt die Investitionsentscheidung, für die das Papier laut Deckblatt bestimmt ist (Zielgruppe: "Geschäftsführung, Entwicklungsteam, Investoren, MDK").
- **KI-Qualitätsziel ist nicht operationalisiert.** Die KPI "KI-Vorschläge inhaltlich korrekt (Pflegefachkraft-Bewertung) ≥ 85 %" (Abschnitt 9) definiert weder Bewertungsmethode noch Stichprobengröße noch Baseline (korrekt im Vergleich wozu?). Ohne Operationalisierung ist die Zahl nicht überprüfbar – das ist genau die Lücke, die ein PoC vor der Vollinvestition schließen sollte (siehe Abschnitt 3).
- **Kein Wort zu Mandantenfähigkeit/Datenmodell**, obwohl das Produkt an mehrere unabhängige Pflegedienste verkauft werden soll (Pilotbetrieb mit 3 Diensten, Abschnitt 6) – architekturell relevant für Datentrennung, gerade bei Gesundheitsdaten.
- **Budgetpuffer wirkt niedrig für das TI-Risiko.** 15 % Gesamtpuffer (Abschnitt 7) bei gleichzeitig "Hoch/Hoch" bewertetem TI-Risiko und einem separat benannten, aber nicht bezifferten "TI-Puffer" (Abschnitt 8) ist intern nicht konsistent beziffert.

### 1.4 Fazit zur Investitionsreife

Das Konzept ist fachlich und technisch tragfähig und ungewöhnlich weit durchdacht für eine Konzeptphase. Es sollte aber **nicht** in der jetzigen Form mit vollem Budget (919.000–1.161.000 €) freigegeben werden, bevor zwei Dinge nachgeholt sind:

1. Eine belastbare **rechtliche Vorprüfung** (MDR-Klassifizierung des KI-Moduls, daraus abgeleitete AI-Act-Einstufung) – aktuell in Schritt 6 der "Nächsten Schritte" vorgesehen, aber zeitlich *nach* Budgetfreigabe für Phase 1 (Schritt 2) angeordnet. Das sollte umgedreht werden.
2. Ein **technischer PoC des KI-Moduls** (Abschnitt 3), der die 85 %-Qualitätsannahme mit echten (synthetischen) Fällen und echten Pflegefachkräften prüft, bevor 5 Monate MVP-Entwicklung (Phase 2) darauf aufbauen.

---

## 2. Bewertung unter dem EU AI Act

### 2.1 Einordnungslogik

Die Einstufung von CareConnect unter der Verordnung (EU) 2024/1689 (AI Act) folgt keinem einzelnen Kriterium, sondern einer Prüfkette, die für die drei KI-relevanten Module getrennt durchlaufen werden muss:

**Schritt 1 – Ist das Modul (Teil eines) Medizinprodukt(s)?**
Der KI-Pflegeassistent (M2) erzeugt individuelle, patientenbezogene Vorschläge für Pflegemaßnahmen, Prophylaxen und Hilfsmittel auf Basis der NBA-Einstufung. Nach der MDCG-2019-11-Leitlinie zur Klassifizierung von Medizinprodukte-Software (MDSW) wird Software, die individuelle Behandlungs- oder Pflegeempfehlungen auf Basis patientenspezifischer Daten erzeugt, regelmäßig **mindestens als Klasse IIa** eingestuft – damit ist eine Konformitätsbewertung durch eine Benannte Stelle nach der Medizinprodukte-Verordnung (MDR) erforderlich.

→ **Wenn M2 als Medizinprodukt eingestuft wird:** greift automatisch Art. 6 Abs. 1 AI Act i. V. m. Annex I. Jede KI, die selbst Medizinprodukt oder Sicherheitsbauteil eines Medizinprodukts ist und einer Konformitätsbewertung durch eine Benannte Stelle unterliegt, gilt **zwingend als Hochrisiko-KI-System** – unabhängig davon, wie gut das Human-in-the-Loop-Design ist.

**Schritt 2 – Falls kein Medizinprodukt: greift Annex III?**
Sollte M2 (z. B. als reine "Organisationshilfe ohne unmittelbaren medizinischen Zweck" nach Art. 2 Nr. 1 MDR) nicht unter die MDR fallen, ist zusätzlich **Annex III Nr. 5** zu prüfen: KI-Systeme mit Bezug zum "Zugang zu wesentlichen Diensten, einschließlich Gesundheitsversorgung". Das betrifft insbesondere **M5 (MDK-Controlling/Lückenerkennung)**, da dessen Ergebnisse mittelbar mit der MDK-Prüfung und damit mit Leistungsansprüchen nach SGB XI verknüpft sind.

**Schritt 3 – Mitarbeiter-App (M6): Annex III Nr. 4**
Reine Dienstplan-Anzeige und Zeiterfassung sind für sich kein Hochrisiko-Auslöser. Sobald aber KI-gestützt Aufgaben/Schichten anhand von Leistungsdaten oder Profilen zugeteilt werden, oder das System zur Bewertung von Leistung/Verhalten von Mitarbeitenden eingesetzt wird, fällt die Funktion unter **Annex III Nr. 4 (Beschäftigung, Arbeitnehmermanagement)**. Das Konzeptpapier beschreibt M6 aktuell nicht als KI-gestützt (Abschnitt 3, M6) – das sollte aber bei jeder späteren Erweiterung (z. B. "intelligente" Dienstplanoptimierung) erneut geprüft werden.

**Ergebnis:** Für CareConnect ist die **realistische Grundannahme, dass das Produkt ganz oder in Teilen als Hochrisiko-KI-System im Sinne des AI Act gilt** – entweder über die MDR-Schiene (Annex I) für M2, oder über Annex III Nr. 5 für M2/M5 gemeinsam.

### 2.2 Warum die Human-in-the-Loop-Ausnahme hier nicht greift

Das Konzeptpapier verlässt sich implizit darauf, dass die verpflichtende Fachkraftfreigabe die Hochrisiko-Einstufung vermeidet. Das ist nur eingeschränkt richtig:

- Art. 6 Abs. 3 AI Act erlaubt eine Ausnahme für eng gefasste Verfahrensaufgaben, die Verbesserung abgeschlossener menschlicher Tätigkeiten, reine Abweichungserkennung mit angemessener menschlicher Überprüfung, oder vorbereitende Aufgaben – **erfordert aber eine dokumentierte Selbstbewertung vor Markteinführung.**
- Diese Ausnahme greift **nie**, wenn das System ein **Profiling natürlicher Personen** vornimmt (Art. 6 Abs. 3 UAbs. 2). Individuelle, auf NBA-Daten und Biografie gestützte Pflegevorschläge (M2) dürften regelmäßig als Profiling gelten.
- Die Ausnahme gilt zudem **nur für Annex-III-Fälle**, nicht für Annex-I/MDR-Fälle. Ist eine Benannte Stelle involviert, ist die Hochrisiko-Einstufung nach Art. 6 Abs. 1 zwingend – das Human-in-the-Loop-Design ändert daran nichts.

Damit ist Human-in-the-Loop zwar fachlich und ethisch der richtige Ansatz und **eine Pflichtvoraussetzung** für den Betrieb, aber **kein Weg, die Hochrisiko-Pflichten zu umgehen**. Das Konzeptpapier sollte diese Erwartung korrigieren.

### 2.3 Praktische Pflichten, wenn Hochrisiko-Einstufung zutrifft

**Für CareConnect als Anbieter/Hersteller:**

| Pflicht | Rechtsgrundlage | Bezug im Konzeptpapier |
|---|---|---|
| Risikomanagementsystem über den gesamten Lebenszyklus | Art. 9 | bisher nicht vorgesehen |
| Daten-Governance (Trainings-/Validierungsdaten, Bias-Prüfung) | Art. 10 | teilweise: Pseudonymisierung für KI-Training (4.3) |
| Technische Dokumentation | Art. 11, Anhang IV | nicht vorgesehen |
| Automatisierte Ereignisprotokollierung (Logging) | Art. 12 | teilweise: Audit-Trail (M5, 4.3) – muss auf AI-Act-Anforderungen geschärft werden |
| Transparenz/Gebrauchsanweisung für Nutzer | Art. 13 | teilweise: "Wichtige Einschränkung" bei M2 (3) |
| Auslegung für wirksame menschliche Aufsicht | Art. 14 | ja: Human-in-the-Loop-Prinzip (3, 5) |
| Genauigkeit, Robustheit, Cybersicherheit | Art. 15 | teilweise: TLS 1.3/AES-256 (4.1), aber keine KI-spezifische Robustheitsprüfung |
| Konformitätsbewertung, CE-Kennzeichnung, EU-Datenbank-Registrierung | Art. 16 ff., Art. 43, Art. 49 | nicht vorgesehen |

**Für den einzelnen Pflegedienst als Betreiber (Art. 26):**

- Nutzung gemäß Gebrauchsanweisung, geschultes Personal für die Freigabeentscheidung
- Betriebsüberwachung und Meldepflicht bei erkannten Risiken
- Aufbewahrung der automatisch erstellten Logs für mindestens 6 Monate
- Bei Annex-III-Nr.-4-Systemen (falls M6 künftig KI-gestützt wird): Informationspflicht gegenüber Beschäftigten/Betriebsrat **vor** Einsatz
- Ggf. Grundrechte-Folgenabschätzung (Art. 27)

Das bedeutet: **Nicht nur CareConnect als Softwarehersteller, sondern jeder einzelne Pflegedienst als Kunde übernimmt eigene AI-Act-Pflichten.** Das ist im Konzeptpapier bislang nicht abgebildet und sollte Teil der Vertriebs-/Onboarding-Dokumentation werden (Anknüpfungspunkt: Schulungskonzept, Abschnitt 6.1).

### 2.4 Fristenlage (Stand Juli 2026)

Nach der "Digital Omnibus"-Einigung (Trilog 7.5.2026, EP-Zustimmung 16.6.2026, Ratsannahme 29.6.2026) hat sich die Fristenlage gegenüber dem ursprünglichen AI-Act-Zeitplan verschoben:

- Verbotene Praktiken: seit 2.2.2025 (unverändert)
- Pflichten für KI-Modelle mit allgemeinem Verwendungszweck (GPAI): seit 2.8.2025 (unverändert)
- Hochrisiko-Pflichten für Annex-III-Systeme (Standalone, u. a. Nr. 4/5 – betrifft M5, ggf. M6): verschoben von 2.8.2026 auf **2.12.2027**
- Hochrisiko-Pflichten für Annex-I-Produkte (MDR-Fälle, betrifft M2, falls als Medizinprodukt eingestuft): verschoben auf **2.8.2028**

Wichtig: **Die inhaltlichen Pflichten selbst wurden nicht geändert, nur der Geltungsbeginn verschoben.** Das nimmt zeitlichen Druck, ändert aber nichts an der grundsätzlichen Einstufung. Für die Projektplanung (16 Monate laut Abschnitt 6) bedeutet das: Die vollen Hochrisiko-Pflichten müssen zum geplanten Go-Live (ca. Ende 2026/Anfang 2027 bei sofortigem Start) noch nicht vollständig erfüllt sein – **aber Compliance-by-Design ist beim Neubau eines Produkts trotzdem deutlich günstiger als eine spätere Nachrüstung**, zumal MDK und Kostenträger faktisch schon vor Ablauf der gesetzlichen Frist Nachweise verlangen können.

### 2.5 Abgleich: Was das Papier schon richtig macht vs. was fehlt

**Bereits vorhanden und AI-Act-kompatibel:**
- Human-in-the-Loop-Prinzip (Voraussetzung, aber wie gezeigt kein Freibrief)
- Pseudonymisierung für KI-Training
- Audit-Trail-Ansatz (M5)
- Bereits durchgeführte DSFA nach Art. 35 DSGVO (lässt sich für die AI-Act-Grundrechtefolgenabschätzung teilweise weiterverwenden)
- Externe Datenschutzbeauftragte bereits eingebunden

**Fehlt bzw. muss ergänzt werden:**
- MDR-Klassifizierung von M2 als eigener Prüfschritt vor Entwicklungsbeginn
- Technische Dokumentation nach Art. 11/Anhang IV als Entwicklungsartefakt von Anfang an (nicht nachträglich)
- Registrierungspflicht in der EU-Datenbank für Hochrisiko-KI-Systeme
- Explizite Betreiberpflichten-Kommunikation an die Pflegedienste (Schulung, Logaufbewahrung, Informationspflicht)
- KI-spezifisches Risikomanagementsystem (über die allgemeine BSI-C5-Absicherung hinaus)
- Bei künftiger KI-Erweiterung von M6: gesonderte Annex-III-Nr.-4-Prüfung plus Mitarbeiterinformation

---

## 3. PoC-Konzept: KI-Pflegeassistent + MDK-Lückenerkennung (M2 + M5)

### 3.1 Ziel

Der PoC soll vor der vollen Investitionsentscheidung zwei Dinge zeigen:

1. **Fachlich:** Ein LLM kann auf Basis strukturierter NBA-Einstufungsdaten Pflegemaßnahmen-Vorschläge erzeugen, die eine examinierte Pflegefachkraft als plausibel, vollständig genug und MDK-tauglich formuliert bewertet – als erste, überprüfbare Grundlage für die im Konzeptpapier behauptete ≥85 %-Qualitätskennzahl (Abschnitt 9).
2. **Regulatorisch:** Die AI-Act-Kernpflichten (menschliche Aufsicht, Logging, Transparenz, Nachvollziehbarkeit) lassen sich von Anfang an strukturell in die Architektur einbauen, nicht nachträglich aufsetzen – der PoC dient damit auch als Referenzarchitektur für spätere technische Dokumentation nach Art. 11.

### 3.2 Bewusst außerhalb des PoC-Scopes

- TI-/gematik-Anbindung, ePA/eMP/KIM/VSDM
- Echte Patientendaten – ausschließlich synthetische/fiktive Testfälle
- Abrechnungsintegration, Tourenplanung, Mitarbeiter-App
- Produktive Azure-Infrastruktur, produktionsreife Authentifizierung/Mandantenfähigkeit
- Festlegung auf einen bestimmten LLM-Anbieter (bewusst austauschbar, siehe 3.4)

### 3.3 Kernszenario (Walkthrough)

1. Eine Pflegefachkraft wählt einen synthetischen Patientenfall mit vorhandenen NBA-Modul-Einstufungen (M1–M6) und wenigen Biografie-Stichpunkten aus.
2. Das System generiert je NBA-Modul strukturierte Maßnahmenvorschläge inkl. Zeittaktung (morgens/mittags/abends/nachts) und ggf. Prophylaxe- oder Hilfsmittelhinweisen.
3. Jeder einzelne Vorschlag ist separat **annehmbar, ablehnbar oder editierbar** – nichts wird ohne explizite Fachkraftfreigabe in die (simulierte) Pflegeplanung übernommen. Bei Ablehnung/Änderung ist eine kurze Begründung Pflichtfeld.
4. Nach Freigabe der Pflegeplanung läuft die MDK-Lückenerkennung (M5) gegen den freigegebenen Stand und markiert fehlende Pflichtelemente in einem Ampelsystem (grün/gelb/rot), analog zum Konzeptpapier (Abschnitt 3, M5).
5. Jede KI-Interaktion – Vorschlag, Annahme/Ablehnung/Änderung mit Begründung, Freigabe, erkannte Lücke – wird unveränderlich in einem Audit-Log erfasst.

### 3.4 Architekturskizze

Bewusst einfach und anbieterunabhängig gehalten, um im PoC-Stadium keine Festlegung auf Azure/GPT-4o vorwegzunehmen:

- **Prototyp-UI:** einfache Weboberfläche für den Freigabe-Workflow (Fallauswahl → Vorschlagsliste → Annahme/Ablehnung/Begründung → Ampel-Ansicht der Lückenerkennung)
- **Vorschlags-Engine:** nimmt strukturierte NBA-Eingaben entgegen, ruft ein LLM über eine Adapterschicht auf, validiert die Antwort gegen ein festes Ausgabeschema, gibt nie ungeprüften Freitext direkt an die UI weiter
- **Freigabe-/Audit-Schicht:** eigenständige Komponente, die jede Statusänderung (vorgeschlagen → angenommen/abgelehnt/geändert → freigegeben) protokolliert; strikt getrennt von der Vorschlags-Engine, damit das Audit-Log auch bei Austausch des LLM-Anbieters unverändert funktioniert
- **LLM-Adapter:** einzige Komponente mit Kenntnis des konkreten Modell-Anbieters – ermöglicht späteren Wechsel/Vergleich verschiedener Modelle für die technische Dokumentation nach Art. 11

### 3.5 Beispielhafte Datenstruktur

**Eingabe (Beispiel, gekürzt):**
```
NBA-Modul: M1 – Mobilität
Einstufung: erhebliche Beeinträchtigung
Biografie-Stichpunkte: früher aktiv, Angst vor erneutem Sturz nach Hüft-OP 2024
```

**Erwartete Ausgabestruktur (Beispiel):**
```json
{
  "nba_modul": "M1",
  "massnahme": "Gehtraining mit Rollator, 2x täglich, unter Aufsicht",
  "begruendung": "Erhaltung der Restmobilität bei erhöhtem Sturzrisiko nach Hüft-OP",
  "prophylaxe_bezug": "Sturzprophylaxe",
  "zeittaktung": "morgens, abends",
  "konfidenzhinweis": "Vorschlag – Sturzangst der Person erfordert individuelle fachliche Einschätzung",
  "quelle": "NBA-Modul 1"
}
```

Das feste, KI-generierte JSON-Schema (statt Freitext) ist bewusst gewählt: Es erzwingt Nachvollziehbarkeit (Feld "quelle"/"begruendung"), macht Vorschläge einzeln bewertbar und liefert die Grundlage für die spätere technische Dokumentation.

### 3.6 Eingebaute AI-Act-Konformitätsmerkmale

- Jeder Vorschlag ist im UI unübersehbar als KI-generiert gekennzeichnet (Transparenz, Art. 13)
- Ablehnung/Änderung erfordert Pflichtbegründung – liefert gleichzeitig Evaluationsdaten und Nachvollziehbarkeit
- Audit-Log ist Kernbestandteil der Architektur, nicht nachträgliches Zusatzfeature (Art. 12, Art. 26 Logaufbewahrung)
- Keine automatisierte Übernahme oder Weiterleitung von Vorschlägen ohne expliziten Freigabeschritt (Art. 14, wirksame menschliche Aufsicht)
- Striktes Ausgabeschema verhindert unstrukturierten/nicht nachvollziehbaren Freitext als Basis einer Pflegeentscheidung

### 3.7 Evaluationsansatz

- 10–15 synthetische Testfälle mit unterschiedlichen Pflegegraden und NBA-Profilen zusammenstellen
- Bewertung der generierten Vorschläge durch 1–2 examinierte Pflegefachkräfte anhand einfacher Kriterien: fachlich plausibel? vollständig für das jeweilige NBA-Modul? MDK-tauglich formuliert?
- Auswertung als Vorstufe zur späteren, im Konzeptpapier geforderten KPI "≥ 85 % inhaltlich korrekt" (Abschnitt 9) – der PoC liefert damit erstmals eine Methode, wie diese Zahl überhaupt gemessen werden kann
- Zusätzlich: stichprobenhafte Prüfung, ob die MDK-Lückenerkennung (M5) bei bewusst unvollständigen Testfällen die erwarteten Lücken tatsächlich findet (Präzision/Trefferquote)

### 3.8 Aufwandsschätzung und Einordnung in die nächsten Schritte

Ein PoC in diesem Zuschnitt (ein Modul-Ausschnitt, synthetische Daten, kein TI-Bezug, kein produktives Hosting) ist deutlich kleiner als Phase 1–2 des Gesamtprojekts (7 Monate laut Abschnitt 6) und lässt sich mit einem kleinen Team in wenigen Wochen umsetzen. Empfohlene Einordnung in die "Nächsten Schritte" des Konzeptpapiers (Abschnitt 10):

- **Vor** Schritt 2 (Budgetbereitstellung Phase 1, ca. 60.000 €) einordnen, nicht danach – der PoC liefert die fachliche und regulatorische Grundlage, auf der die Freigabeentscheidung für die volle Discovery-Phase erst sinnvoll getroffen werden kann
- Ergebnis des PoC direkt mit Schritt 6 (rechtliche Vorabprüfung: DSFA, AI-Act-Einstufung, Haftungskonzept) verzahnen, da die MDR-Klassifizierungsfrage (Abschnitt 2.1) am konkreten PoC-Verhalten des KI-Moduls belastbarer zu beurteilen ist als rein auf dem Papier

---

## Zuordnung zu den Abschnitten des Konzeptpapiers

| Abschnitt Konzeptpapier | Bezug in dieser Bewertung |
|---|---|
| 1. Executive Summary | 1.1 |
| 2. Systemarchitektur/Modulübersicht | 1.1, 3.4 |
| 3. Funktionsmodule (M1–M8) | 1.2–1.3 (M1, M2, M6), 2.1–2.3 (M2, M5, M6), 3 (M2, M5 im Detail) |
| 4. Technische Infrastruktur | 1.3 (Mandantenfähigkeit), 3.4 (bewusst nicht übernommen) |
| 5. Rechtliche Anforderungen | 2 (vollständig vertieft) |
| 6. Projektplanung | 1.3 (Phase-4-Risiko), 3.8 (Einordnung PoC) |
| 6.1 Schulungskonzept | 1.2 (Stärke), 2.3 (Betreiberpflichten-Ergänzung) |
| 7. Budget | 1.3 (Pufferkonsistenz) |
| 8. Risiken | 1.3, 2.3 |
| 9. KPIs | 1.3 (Operationalisierungslücke), 3.7 (PoC als Messgrundlage) |
| 10. Nächste Schritte | 1.4, 3.8 (Neupriorisierung empfohlen) |
