# CompensationTool

Klickbarer Prototyp (Click Dummy) für die Abrechnung von Reisekosten und Aufwandsentschädigung
für ehrenamtliche Mentor:innen und Social Visionaries eines schulischen Präventionsprogramms.

Die fachlichen Anforderungen (Positionsarten, Vergütungsformeln, Verzicht/Spendenquittung, Statusablauf)
sind unabhängig von dieser Umsetzung in [`docs/requirements.md`](docs/requirements.md) dokumentiert.

Eine gebaute Version läuft über GitHub Pages:
https://zeichen-gegen-mobbing.github.io/CompensationTool/

## Starten

```
npm install
npm run dev
```

Öffnet die Anwendung unter http://localhost:5173.

## Hinweise

- Es gibt kein Backend: alle Daten (Abrechnungen, Profil) werden ausschließlich im Browser in
  `localStorage` gespeichert.
- Beim ersten Start werden Beispieldaten angelegt, damit die Übersicht nicht leer ist.
- Zum Zurücksetzen: Browser-DevTools → Application/Speicher → Local Storage → Einträge löschen.
- Da dies ein Click Dummy der Mitarbeiter:innen-Perspektive ist, gibt es keine separate
  Vorstands-/Freigabeansicht — der weitere Status wird über "Status simulieren"-Schaltflächen
  auf der Abrechnungs-Detailseite demonstriert.
