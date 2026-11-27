# CompensationTool — Fachliche Anforderungen (Requirements)

Dieses Dokument beschreibt die fachlichen Regeln für die Spesen- und Aufwandsentschädigungsabrechnung als User Stories, unabhängig von der technischen Umsetzung. Es gilt unabhängig davon, ob die Anwendung als Click-Dummy, als vollständige Webanwendung oder in anderer Form realisiert wird. Enthalten ist ausschließlich das, was tatsächlich fachlich besprochen und bestätigt wurde.

## 1. Hintergrund

Ehrenamtliche ("Mentor:innen" oder "Social Visionaries") eines schulischen Präventionsprogramms führen verschiedene Einsätze durch (Workshops, Präventionsmaßnahmen, Seminare, Interventionsmaßnahmen) und reisen dafür zu Schulen/Einrichtungen. Für jeden Einsatz entstehen zwei grundsätzlich unterschiedliche Arten von Ansprüchen:

1. **Reisekosten** — Fahrt- und Verpflegungskosten, die durch die Anreise entstehen.
2. **Aufwandsentschädigung** — eine Vergütung für die geleistete Tätigkeit selbst, abhängig von der Art des Einsatzes.

## 2. Rolle im Profil

**User Story:** Als Mentor oder Social Visionary möchte ich meine Rolle einmalig in meinem Profil hinterlegen, damit sie nicht bei jeder Abrechnung erneut angegeben werden muss.

Akzeptanzkriterien:
- Rolle ist entweder **Mentor** oder **Social Visionary**, fest im Profil hinterlegt (nicht pro Abrechnung wählbar).
- Die Höhe der Vergütung ist für beide Rollen identisch.
- Jeder Workshop-Eintrag übernimmt die Rolle aus dem Profil, da sie für das interne Reporting (z. B. Auswertung nach Mentor:innen vs. Social Visionaries) relevant ist, auch wenn sie die Vergütungshöhe nicht beeinflusst.

**User Story:** Als Antragsteller:in möchte ich meine IBAN und BIC in meinem Profil hinterlegen, damit die Organisation weiß, wohin die Auszahlung überwiesen werden soll.

## 3. Aufwandsentschädigung — Positionsarten

**User Story:** Als Mentor oder Social Visionary möchte ich einen durchgeführten Workshop erfassen, damit ich dafür die passende Aufwandsentschädigung erhalte.

Akzeptanzkriterien:
- Pflichtfelder: Ort, Name der Schule, Klasse, Datum, Schuljahr (z. B. 2025/2026), Angabe ob zusätzlich ein Elternabend stattfand (ja/nein).
- Vergütung: 100 € bei Workshop **mit** Elternabend, 80 € bei Workshop **ohne** Elternabend.

**User Story:** Als Mentor oder Social Visionary möchte ich eine sonstige Präventionsmaßnahme erfassen, damit ich dafür nach Zeitaufwand vergütet werde.

Akzeptanzkriterien:
- Pflichtfelder: Ort, Einrichtung, Datum, Dauer in Minuten.
- Vergütung: 0,22 € pro Minute.

**User Story:** Als Mentor oder Social Visionary möchte ich ein durchgeführtes Seminar erfassen, damit ich dafür nach Zeitaufwand vergütet werde.

Akzeptanzkriterien:
- Pflichtfelder: Schule/Einrichtung, Datum, Dauer in Minuten.
- Vergütung: 0,33 € pro Minute.

**User Story:** Als Mentor oder Social Visionary möchte ich durchgeführte Interventionsmaßnahmen erfassen, damit ich dafür pro Intervention vergütet werde.

Akzeptanzkriterien:
- Pflichtfelder: Ort, Schule, Klasse, Schuljahr, Anzahl der Interventionen.
- Vergütung: 40 € pro Intervention.

## 4. Reisekosten — Positionsarten

**User Story:** Als Antragsteller:in möchte ich bei Fahrten mit dem privaten Auto nur Start- und Zielort angeben, damit die gefahrenen Kilometer automatisch ermittelt werden und ich sie nicht selbst berechnen muss. Stimmt der ermittelte Wert nicht, möchte ich ihn überschreiben können.

Akzeptanzkriterien:
- Pflichtfelder: Datum, Von, Nach.
- Kilometer werden automatisch ermittelt (im Click-Dummy simuliert, da keine echte Routenberechnung angebunden ist) und sind frei überschreibbar.
- Vergütung: ermittelte bzw. überschriebene Kilometer × 0,35 €.

**User Story:** Als Antragsteller:in möchte ich bei Fahrten mit öffentlichen Verkehrsmitteln den tatsächlichen Ticketpreis angeben und das Ticket als Beleg hochladen, damit meine Erstattung belegt ist.

Akzeptanzkriterien:
- Pflichtfelder: Datum, Von, Nach, Betrag laut Ticket, Ticket-Upload (Beleg) — ohne hochgeladenes Ticket kann die Position nicht gespeichert werden.
- Kilometer werden wie bei der PKW-Fahrt automatisch aus Von/Nach ermittelt, dienen hier aber **nur der Statistik** (Gesamt-Kilometer über alle Verkehrsmittel) und sind **nicht überschreibbar**, da sie die Erstattungssumme nicht beeinflussen.
- Vergütung: der tatsächliche, eingegebene Ticketbetrag.

**User Story:** Als Antragsteller:in möchte ich eine Verpflegungspauschale erfassen, ohne dafür Belege sammeln zu müssen.

Akzeptanzkriterien:
- Pflichtfelder: Datum, Tagestyp (ganzer Tag / An- oder Abreisetag mit mehr als 8 Stunden Abwesenheit).
- Vergütung: 16 € für einen ganzen Tag, 8 € für einen An-/Abreisetag mit mehr als 8 Stunden Abwesenheit.

**Abgrenzung:** Hotel-/Übernachtungskosten werden **nicht** über dieses System abgerechnet, da sie bereits im Voraus bezahlt werden.

## 5. Zusammensetzung einer Abrechnung

**User Story:** Als Antragsteller:in möchte ich mehrere Einsätze (gleicher oder unterschiedlicher Art) sowie mehrere Reisekostenpositionen gesammelt in einer einzigen Abrechnung einreichen, damit ich nicht für jeden Einsatz einzeln abrechnen muss.

Akzeptanzkriterien:
- Eine Abrechnung enthält beliebig viele Positionen aus beiden Kategorien (Reisekosten und Aufwandsentschädigung), in beliebiger Mischung.
- Die Gesamtsumme ergibt sich aus: `Gesamtsumme = Summe(Aufwandsentschädigung-Positionen) + Summe(Reisekosten-Positionen)`.
- Beide Teilsummen werden getrennt ausgewiesen, zusätzlich zur Gesamtsumme.

## 6. Verzicht auf Auszahlung (Spendenquittung)

**User Story:** Als Antragsteller:in möchte ich beim Einreichen wählen können, ganz oder teilweise auf die Auszahlung zu verzichten und stattdessen eine Spendenquittung zu erhalten, damit ich meine Vergütung wahlweise spenden kann.

Akzeptanzkriterien:
- Der Verzicht gilt für die Gesamtsumme der Abrechnung (Reisekosten und Aufwandsentschädigung zusammen), nicht getrennt pro Kategorie.
- Möglichkeiten: kein Verzicht (voller Betrag wird ausgezahlt), vollständiger Verzicht (gesamte Summe wird gespendet, Spendenquittung über den vollen Betrag), teilweiser Verzicht (frei wählbarer Teilbetrag wird gespendet, Rest wird ausgezahlt).
- Es gilt immer: `Auszahlungsbetrag + Spendenbetrag = Gesamtsumme der Abrechnung`.

## 7. Status und Ablauf

**User Story:** Als Antragsteller:in möchte ich den Status meiner Abrechnung nachverfolgen können, damit ich weiß, wo sie sich im Freigabeprozess befindet.

Akzeptanzkriterien, Status einer Abrechnung:
1. **Entwurf** — wird von der einreichenden Person erstellt und bearbeitet, noch nicht eingereicht.
2. **Eingereicht** — zur Prüfung eingereicht, Positionen können nicht mehr verändert werden.
3. **Weitergeleitet an Vorstand** — zur finalen Freigabe an den Vorstand weitergeleitet.
4. **Ausgezahlt** — Auszahlung (und ggf. Spendenquittung) wurde veranlasst.
5. **Abgelehnt** — alternativ zu einem der obigen Schritte möglich.

**Abgrenzung:** Die Genehmigung durch den Vorstand selbst ist nicht Teil dieses Systems/dieser Anforderungen — es wird nur erfasst, dass eine Abrechnung an den Vorstand weitergeleitet wurde und später als ausgezahlt oder abgelehnt markiert wird.

## 8. Zugang

**User Story:** Als Nutzer:in möchte ich mich anmelden müssen, bevor ich die Anwendung nutzen kann.

Akzeptanzkriterien:
- Im Click-Dummy genügt eine einfache, platzhalterhafte Anmeldung ohne echte Zugangsdaten/Sicherheitsprüfung — dies ist kein Sicherheitsanforderung, sondern nur ein Platzhalter für einen späteren echten Login.
