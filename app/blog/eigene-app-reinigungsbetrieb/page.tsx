import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Was eine eigene App für einen Reinigungsbetrieb konkret verändert — Praxio Blog",
  description: "Anfragen per Mail, Telefon und Nachricht, dazu Angebots-Ping-Pong: Wie eine eigene App mit Kundenportal Anfragen, Termine und wiederkehrende Einsätze an einen Ort holt — mit einer ehrlichen Beispielrechnung statt erfundener Zahlen.",
};

export default function BlogEigeneAppReinigung() {
  return (
    <section><div className="container" style={{ maxWidth: 760 }}>
      <p style={{ marginBottom: 14 }}><Link href="/blog" className="text-link">← Zurück zum Blog</Link></p>
      <h1 className="h1">Was eine eigene App für einen Reinigungsbetrieb konkret verändert</h1>
      <p className="lead" style={{ marginTop: 14 }}>
        Ein Reinigungsbetrieb hat selten ein Nachfrage-Problem — er hat ein Ordnungs-Problem: Anfragen kommen
        über fünf Kanäle, Angebote entstehen im Hin und Her, und wiederkehrende Einsätze leben in Köpfen,
        Zetteln und Chatverläufen. Eine eigene App ändert daran nichts Magisches — sie holt diese Abläufe
        an einen einzigen Ort.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Das Problem: Anfragen überall, Angebote im Ping-Pong</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Die eine Anfrage kommt per E-Mail, die nächste per Telefon, die dritte als Nachricht zwischendurch.
        Und fast keine enthält, was du für ein Angebot brauchst: Wie groß ist das Objekt? Welche Leistungen,
        wie oft, wann ist Zugang möglich? Also fragst du nach — und der Interessent antwortet, wenn er Zeit hat.
        Aus einer Anfrage werden schnell vier, fünf Nachrichten, bevor überhaupt ein Preis steht. Manche
        Interessenten melden sich nach der zweiten Rückfrage gar nicht mehr.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Eine ehrliche Beispielrechnung</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Wir erfinden keine Branchenzahlen — rechne mit deinen eigenen: Nimm die Anfragen einer normalen Woche
        und zähle, wie viele Nachrichten oder Anrufe jede einzelne braucht, bis das Angebot steht. Dazu kommt
        die Zeit, Termine für Besichtigung und Einsätze zwischen Team und Kunden abzustimmen. Das ist
        Koordinationszeit, in der niemand reinigt — sie kostet trotzdem Geld.
      </p>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Beispiel (mit deinen Zahlen ersetzen)</h3>
        <p style={{ marginTop: 8 }}>8 Anfragen pro Woche × 3 Rückfragen oder Nachrichten à ca. 5 Minuten = 2 Stunden Koordinationszeit — nur fürs Hin und Her vor dem Angebot. Stellt die Anfrage alle Angaben gleich beim ersten Schritt bereit, bleibt davon ein kurzer Blick aufs fertige Formular.</p>
      </div>

      <h2 className="h2" style={{ marginTop: 34 }}>Was sich konkret ändert</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Erstens: Die Anfrage stellt die richtigen Fragen gleich mit. Objektgröße, Leistungen, Frequenz,
        Wunschtermin und Zugang stehen in einem Schritt im Backend — kein Nachfragen, kein Ping-Pong, das
        Angebot entsteht aus vollständigen Angaben. Zweitens: Kunden sehen ihre Termine und den Status
        im eigenen Portal, statt für jede Frage anzurufen oder zu schreiben. Drittens: Wiederkehrende
        Einsätze — die wöchentliche Büroreinigung, der monatliche Treppenhaus-Turnus — laufen automatisch
        im Plan weiter, inklusive Erinnerung, statt jedes Mal neu abgestimmt zu werden.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Was die App nicht ersetzt</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Ehrlich bleiben: Die App reinigt nicht, sie fährt nicht zum Objekt und sie ersetzt kein Gespräch,
        wenn ein Kunde etwas Besonderes braucht. Auch deine Abrechnung und deine bestehenden Abläufe
        bleiben, wie sie sind. Die App nimmt dir nur das Drumherum ab — Anfragen, Abstimmung und Übersicht —
        damit deine Zeit wieder in die Arbeit geht, für die Kunden dich bezahlen.
      </p>

      <p style={{ marginTop: 32 }}><Link href="/mini-audit" className="btn">Kostenlosen Mini-Audit starten</Link></p>
    </div></section>
  );
}
