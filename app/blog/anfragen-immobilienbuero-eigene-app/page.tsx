import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Warum Anfragen im Immobilienbüro untergehen — und was eine eigene App daran ändert — Praxio Blog",
  description: "Anfragen über Portale, E-Mail und Telefon verstreut, Rückfragen im Ping-Pong, Besichtigungen am Telefon koordiniert: Wie eine eigene App Anfragen sortiert, Termine buchbar macht und nichts mehr untergehen lässt — mit einer ehrlichen Beispielrechnung statt erfundener Zahlen.",
};

export default function BlogAnfragenImmobilienbuero() {
  return (
    <section><div className="container" style={{ maxWidth: 760 }}>
      <p style={{ marginBottom: 14 }}><Link href="/blog" className="text-link">← Zurück zum Blog</Link></p>
      <h1 className="h1">Warum Anfragen im Immobilienbüro untergehen — und was eine eigene App daran ändert</h1>
      <p className="lead" style={{ marginTop: 14 }}>
        Ein Immobilienbüro hat selten zu wenige Anfragen — es hat zu viele Orte, an denen sie ankommen:
        Portal, E-Mail, Telefon, Kontaktformular. Jede sieht anders aus, fast keine enthält, was du für
        eine Antwort brauchst. Und während die Rückfragen hin und her gehen, geht die eine Anfrage,
        die es ernst meinte, im Postfach unter.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Das Problem: Anfragen überall, Antworten im Ping-Pong</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Die Portal-Anfrage kommt mit einem Standardsatz und ohne die Angaben, die zählen: Ist die
        Finanzierung geklärt? Bis wann soll es sein, was ist das Budget? Also fragst du nach — und der
        Interessent antwortet, wenn er Zeit hat. Dazu die Besichtigungen: Termine werden per Telefon
        und Nachricht vorgeschlagen, verschoben, bestätigt, bis ein Slot steht. Wer am Wochenende
        anfragt, wartet bis Montag — und hat bis dahin oft schon beim nächsten Büro angefragt.
        Nicht, weil dein Büro langsam wäre. Sondern weil niemand an einem Ort sieht, welche Anfrage
        offen ist, wer schon geantwortet hat und welcher Termin wirklich steht.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Eine ehrliche Beispielrechnung</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Wir erfinden keine Branchenzahlen — rechne mit deinen eigenen: Nimm die Anfragen einer normalen
        Woche und zähle, wie viele Nachrichten oder Anrufe jede einzelne braucht, bis die Rückfragen
        geklärt und ein Besichtigungstermin vereinbart ist. Das ist Koordinationszeit, in der niemand
        ein Objekt verkauft — sie kostet trotzdem Geld.
      </p>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Beispiel (mit deinen Zahlen ersetzen)</h3>
        <p style={{ marginTop: 8 }}>12 Anfragen pro Woche × 3 Nachrichten oder Anrufe à ca. 5 Minuten = 3 Stunden Koordinationszeit — nur für Rückfragen und Terminabstimmung, bevor überhaupt eine Besichtigung stattgefunden hat. Kommen die Angaben gleich mit der Anfrage und buchen Interessenten ihre Besichtigung selbst, bleibt davon ein kurzer Blick ins Backend.</p>
      </div>

      <h2 className="h2" style={{ marginTop: 34 }}>Was sich konkret ändert</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Erstens: Anfragen landen sortiert an einem Ort — egal, ob sie über ein Portal, deine Website
        oder einen Link kommen. Die Fragen, die dein Büro braucht, stellt die Anfrage gleich mit:
        Objekt, Finanzierungsstand, Wunschzeitraum. Kein Nachfragen, kein Ping-Pong. Zweitens:
        Besichtigungen buchen Interessenten selbst in die Slots, die du freigibst — Bestätigung und
        Erinnerung laufen automatisch, und ein abgesagter Termin wird wieder frei statt zu verfallen.
        Drittens: Im Backend siehst du je Anfrage den Status — neu, beantwortet, Termin steht — und
        Interessenten sehen ihren Termin in ihrem eigenen Bereich, statt für jede Frage anzurufen.
        Anfragen gehen nicht mehr unter, weil es keinen Stapel mehr gibt, in dem sie untergehen könnten.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Was die App nicht ersetzt</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Ehrlich bleiben: Die App verkauft kein Objekt, sie führt keine Besichtigung vor Ort und ersetzt
        weder das Beratungsgespräch noch Notar und Finanzierung. Auch die Portale bleiben, was sie
        sind — dein Reichweiten-Kanal. Die App nimmt dir nur das Drumherum ab: Anfragen ordnen,
        Rückfragen vermeiden, Termine koordinieren — damit deine Zeit wieder in die Arbeit geht,
        für die Kunden dich bezahlen.
      </p>

      <p style={{ marginTop: 32 }}><Link href="/mini-audit" className="btn">Kostenlosen Mini-Audit starten</Link></p>
    </div></section>
  );
}
