# Lead-Strecke Mini-Audit — wie Anfragen ab jetzt fließen

Stand: 10. Dezember 2026 · Branch `work/lead-strecke`

## Problem, das diese Strecke löst

Das Mini-Audit lief bisher als reine localStorage-Demo: Eine Anfrage lag nur
im Browser des Besuchers. Wer das Formular auf seinem Handy ausfüllte, hat
Praxio nie erreicht — der Lead war verloren, ohne dass es jemand merkte.

## Was jetzt gebaut ist

1. **Herkunft wird erfasst (First Touch).** `components/LeadSourceTracker.tsx`
   läuft auf jeder Seite und hält beim ersten Aufruf der Session fest:
   `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` (Konvention aus
   dem Lead-System-Konzept), `document.referrer` und die Einstiegsseite.
   Gespeichert wird in der `sessionStorage` (`praxio.leadSource.v1`), damit
   die UTMs der Einstiegsseite auch dann noch da sind, wenn der Besucher erst
   durch die Website klickt und später das Formular absendet
   (`captureLeadSource()` in `lib/leads.ts`).
2. **Jeder Lead ist ein vollständiges Objekt.** Beim Absenden erzeugt
   `components/MiniAuditForm.tsx` den Lead mit allen Formular-Antworten,
   Zeitstempel (`createdAt`), der erfassten Herkunft (`source`) und einem
   Übermittlungs-Status (`deliveryStatus`). Der Lead wird **immer zuerst
   lokal gespeichert** und im Admin-Panel gelistet — dort zeigt jede Karte
   eine Herkunfts-Zeile („instagram · Kampagne: praxiodach_miniaudit" oder
   „direkt / unbekannt") und den Übermittlungs-Status; die Detailansicht
   zeigt alle UTM-Werte, Referrer, Einstiegsseite und Zeitpunkte.
3. **Versand-Adapter.** Ist ein Lead-Endpoint konfiguriert, geht der Lead
   zusätzlich per POST dorthin (`lib/leadDelivery.ts`). Antwortet der
   Endpoint nicht mit 2xx oder ist er nicht erreichbar, wird der Lead mit
   `deliveryStatus: "fehler"` + Fehlergrund markiert — kein stiller Verlust:
   Der Lead bleibt lokal gespeichert, der Admin zeigt den Fehler an, und der
   Besucher bekommt im Danke-Zustand den ehrlichen Hinweis, sich direkt an
   hallo@praxio-dach.de zu wenden.
4. **Ehrlicher Danke-Zustand.** Solange kein Endpoint eingerichtet ist,
   verspricht die Seite nichts: Der Danke-Screen sagt ausdrücklich, dass die
   Anfrage nur in diesem Browser gespeichert wird und noch nicht automatisch
   bei Praxio ankommt, und nennt die direkte E-Mail-Adresse als sicheren Weg.
   Erst wenn der Endpoint den Lead angenommen hat (`deliveryStatus:
   "gesendet"`), steht dort „Deine Anfrage ist bei uns eingegangen."
   Der Admin zeigt ohne Endpoint oben eine eigene Karte: „Versand nicht
   eingerichtet — Leads nur lokal."

## Endpoint konfigurieren

- Env-Variable: **`NEXT_PUBLIC_LEAD_ENDPOINT`** (volle URL, z. B.
  `https://…/api/praxio-lead`).
- Die Website ist ein statischer Export — `NEXT_PUBLIC_*`-Werte werden zur
  Build-Zeit eingebacken. Nach dem Setzen im Vercel-Projekt also **neu
  deployen**, sonst bleibt der alte Stand aktiv.
- Ohne gesetzte Variable bleibt alles beim lokalen Stand (mit den ehrlichen
  Hinweisen oben).

### Vertrag mit dem Endpoint

- `POST` mit `Content-Type: application/json`, Body:
  `{ "type": "mini-audit-lead", "lead": { …alle Lead-Felder inkl. source… } }`
- Erfolg = beliebiger 2xx-Status. Alles andere (und Netzwerkfehler) gilt als
  Fehlschlag und wird wie oben markiert.
- `lead.id` ist stabil und eignet sich als Idempotenz-Schlüssel, falls ein
  Versand je wiederholt wird.

## Wie das mit dem Resend-Key-Flow zusammengesteckt wird

**Der Resend-Key gehört nicht in diese Website.** Diese Seite ist statisch
und komplett öffentlich — ein hier hinterlegter Key wäre für jeden Besucher
auslesbar. Der im Admin-Panel lokal speicherbare Key ist eine Demo-Brücke
und kein Ersatz für den echten Versand.

Der echte Flow, sobald Stefan ihn einrichtet:

1. **Endpoint bereitstellen** — eine kleine Serverless-Funktion (z. B. ein
   eigenes Vercel-Projekt oder eine Funktion am Signup-Service). Sie nimmt
   den POST von oben entgegen.
2. **Resend-Key serverseitig eintragen** — Stefan trägt den Key ausschließlich
   in der Env des Endpoint-Projekts ein (z. B. `RESEND_API_KEY`), nie in
   dieses Repo, nie in die Website.
3. **Endpoint versendet zwei Mails über Resend** und antwortet erst danach
   mit 200:
   - Benachrichtigung an die Admin-Adressen (`ADMIN_EMAILS` in
     `lib/leads.ts`: stefandirnberger@viawen.com, dirnbergerstefan8@gmail.com)
     mit allen Lead-Feldern inkl. Herkunfts-Zeile.
   - Die individuelle Antwort an den Betrieb — Textvorlage ist
     `buildReplyEmail(lead)` in `lib/leads.ts` (wird beim Absenden erzeugt
     und am Lead gespeichert, der Endpoint kann sie aus dem Payload
     übernehmen).
4. **URL anschließen** — die Endpoint-URL als `NEXT_PUBLIC_LEAD_ENDPOINT`
   im Vercel-Projekt dieser Website setzen und neu deployen. Ab dann steht
   im Admin „Versand eingerichtet" und jeder neue Lead zeigt seinen echten
   Übermittlungs-Status.

## Stefan-Schritte für echten Mailversand (Zusammenfassung)

1. Endpoint-Funktion bereitstellen/deployen (Schritt oben, Punkt 1).
2. Resend-Key in der Env des Endpoints eintragen (nur dort).
3. `NEXT_PUBLIC_LEAD_ENDPOINT` im Vercel-Projekt von Praxio setzen.
4. Neu deployen und mit einer Testanfrage prüfen: Admin zeigt
   „Übermittlung: an Endpoint gesendet ✓", Benachrichtigung + Antwort-Mail
   kommen an.

## Offen / bewusst nicht Teil dieses Branches

- Die Mini-Audit-Seite wirbt im H1 weiter mit „In 24 Stunden" und der
  Antwort-Entwurf (`buildReplyEmail`) mit „innerhalb von 1 Werktag" — diese
  Zusagen werden erst wahr, wenn der Endpoint live ist und die Anfragen
  tatsächlich bearbeitet werden. Vor dem Live-Gang des Endpoints prüfen,
  ob die Texte so stehen bleiben sollen.
- Das Lead-Log über alle Websites (Lead-System-Konzept, Stufe 3/4) bleibt
  ein eigener Schritt; diese Strecke liefert die Praxio-Anfragen inklusive
  Herkunft dorthin, sobald der Endpoint sie entgegennimmt.
