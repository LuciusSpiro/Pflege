# CareConnect – Maßnahmenvorschläge aus Wissensdatenbank

*Fachkonzept zur Prüfung durch eine examinierte Pflegefachkraft. Bitte am Ende die Fragen unter „Zur Prüfung" beantworten/kommentieren.*

## 1. Worum geht es?

Aktuell kann eine Pflegemaßnahme entweder von einer KI vorgeschlagen oder komplett manuell eingetippt werden. Zusätzlich soll es einen dritten, einfacheren Weg geben: Das System schlägt Maßnahmen aus einem **festen, vorab von Fachkräften erstellten Katalog** vor – ohne KI, nach klaren, nachvollziehbaren Regeln. Ziel ist, für Standardsituationen (z.B. Sturzrisiko, beginnende Demenz) schnell eine bewährte Maßnahme vorschlagen zu können, ohne dass ein Sprachmodell frei formulierten Text erzeugt.

Die Fachkraft entscheidet in jedem Fall weiterhin selbst: annehmen, ändern oder ablehnen – wie beim KI-Vorschlag auch. Es wird nichts automatisch in die Pflegeplanung übernommen.

## 2. Wie funktioniert der Vorschlag?

1. Für ein NBA-Modul (z.B. „M1 – Mobilität") schaut das System alle Katalog-Einträge an, die zu diesem Modul gehören.
2. Jeder Katalog-Eintrag hat ein paar **Schlagworte** (z.B. „Sturzrisiko", „Gehhilfe").
3. Das System vergleicht diese Schlagworte mit dem, was zum Fall bekannt ist: der NBA-Einstufung und den Biografie-Stichpunkten (z.B. „Angst vor erneutem Sturz nach Oberschenkelhalsbruch").
4. Je mehr Schlagworte übereinstimmen, desto weiter oben steht der Vorschlag.
5. Die Fachkraft sieht die passendsten 1–3 Vorschläge und entscheidet einzeln darüber.

Es gibt **keine** freie Texterzeugung und **keine** Lernfunktion – der Katalog ändert sich nur, wenn ihn jemand bewusst pflegt.

## 3. Beispiel

**Fall:** Frau M., NBA-Modul M1 „erhebliche Beeinträchtigung", Biografie-Stichpunkt „Angst vor erneutem Sturz nach Oberschenkelhalsbruch 2023".

**Vorschlag des Systems (höchste Übereinstimmung zuerst):**

1. „Einsatz eines Rollators bei allen Transfers und Gehstrecken" *(Treffer: Sturzrisiko, Gehhilfe)*
2. „Anpassung des Wohnumfelds – Stolperfallen entfernen, rutschfeste Unterlagen" *(Treffer: Sturzrisiko, Wohnumfeld)*

## 4. Aufbau des Katalogs (Beispiel-Einträge)

| NBA-Modul | Maßnahme | Schlagworte | Quelle/Standard |
|---|---|---|---|
| M1 – Mobilität | Einsatz eines Rollators bei allen Transfers und Gehstrecken | Sturzrisiko, Gehhilfe, Transfer | DNQP Expertenstandard Sturzprophylaxe |
| M1 – Mobilität | Anpassung des Wohnumfelds (Stolperfallen entfernen, rutschfeste Unterlagen) | Sturzrisiko, Wohnumfeld | DNQP Expertenstandard Sturzprophylaxe |
| M1 – Mobilität | Kraft- und Balancetraining, 2x wöchentlich | Mobilität, Kraft, Sturzrisiko | DNQP Expertenstandard Sturzprophylaxe |
| M2 – Kognition | Strukturierte Tagesroutine mit festen Ritualen | Demenz, Orientierung, Tagesstruktur | – |
| M2 – Kognition | Biografiearbeit: frühere Tätigkeiten/Interessen einbinden | Demenz, Biografie, Aktivierung | – |
| M2 – Kognition | Reizreduktion am Nachmittag | Demenz, Sundowning, Unruhe | – |
| M4 – Selbstversorgung | Anleitung/Unterstützung bei Körperpflege unter Wahrung der Selbstständigkeit | Selbstversorgung, Körperpflege | – |
| M4 – Selbstversorgung | Hilfsmittel zur Kleidung (Greifzange, Knöpfhilfe) | Selbstversorgung, Hilfsmittel | – |
| M6 – Alltagsgestaltung | Einbindung in Angehörigenbesuche/Gruppenangebote | Soziale Teilhabe, Isolation | – |

*Dies sind Platzhalter-Beispiele zur Veranschaulichung – kein vollständiger, freigegebener Katalog.*

## 5. Was das System bewusst NICHT tut

- Keine Diagnosen, keine Medikamentendosierung, keine invasiven Maßnahmen.
- Kein automatisches Übernehmen eines Vorschlags in die Pflegeplanung.
- Kein „Lernen" aus bisherigen Entscheidungen – der Katalog bleibt so, bis ihn jemand bewusst ändert.
- Kein Ersatz für die fachliche Einschätzung der Fachkraft, sondern nur ein schnellerer Ausgangspunkt für Standardsituationen.

## 6. Zur Prüfung

Bitte kurz beantworten bzw. kommentieren:

1. Sind die Beispiel-Maßnahmen in der Tabelle fachlich korrekt und aktuell?
2. Fehlen wichtige Standardmaßnahmen in einem der Module?
3. Sind die Schlagworte sinnvoll, oder würden Kolleg:innen andere Begriffe/Synonyme benutzen (z.B. „Sturzangst" statt „Sturzrisiko")?
4. Wie viele Vorschläge sollten maximal gleichzeitig angezeigt werden – 1, 3, oder alle passenden?
5. Gibt es Maßnahmen, die grundsätzlich **nie** über diesen Weg vorgeschlagen werden dürfen?
6. Wer sollte den Katalog inhaltlich pflegen und wie oft aktualisieren (z.B. bei neuen Expertenstandards)?
7. Sonstige Anmerkungen?
