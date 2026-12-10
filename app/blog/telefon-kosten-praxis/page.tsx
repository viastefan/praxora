import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Warum das Telefon in der Praxis so viel kostet — Praxio Blog",
  description: "Jeder verpasste Anruf ist eine verlorene Anfrage. Wie Online-Buchung, Erinnerungen und Nachrücker den Praxisalltag ruhiger machen — mit einer ehrlichen Beispielrechnung statt erfundener Statistiken.",
};

export default function BlogTelefonKosten() {
  return (
    <section><div className="container" style={{ maxWidth: 760 }}>
      <p style={{ marginBottom: 14 }}><Link href="/blog" className="text-link">← Zurück zum Blog</Link></p>
      <h1 className="h1">Warum das Telefon in der Praxis so viel kostet</h1>
      <p className="lead" style={{ marginTop: 14 }}>
        Das Telefon ist in vielen Praxen immer noch der einzige Buchungskanal — und gleichzeitig der teuerste:
        Es klingelt während der Behandlung, es klingelt in der Mittagspause ins Leere, und jeder Anruf, der nicht
        angenommen wird, ist eine Anfrage, die zur nächsten Praxis weiterzieht.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Das Problem ist nicht das Klingeln — es ist das Verpassen</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Patienten rufen an, wenn sie Zeit haben: morgens vor der Arbeit, in der Mittagspause, abends. Genau dann ist
        der Empfang besetzt, im Termin oder nicht da. Wer nicht durchkommt, versucht es selten ein zweites Mal —
        er sucht die nächste Praxis, die online buchbar ist. Diese Anfragen tauchen in keiner Statistik deiner
        Praxis auf; sie sind einfach weg.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Eine ehrliche Beispielrechnung</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Wir erfinden keine Branchenzahlen — rechne mit deinen eigenen: Nimm die Anrufe eines normalen Tages und
        schätze, wie viele davon Terminabsprachen sind. Jeder dieser Anrufe dauert mit Rückfragen und Eintragen
        mehrere Minuten Empfangszeit. Und jeder Anruf, der ins Leere läuft, ist eine mögliche Buchung weniger.
        Schon bei wenigen verpassten Anfragen pro Woche kommt über ein Jahr eine Zahl zusammen, die wehtut —
        an Umsatz und an Ruhe im Team.
      </p>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Beispiel (mit deinen Zahlen ersetzen)</h3>
        <p style={{ marginTop: 8 }}>10 Termin-Anrufe am Tag × 4 Minuten = 40 Minuten Empfangszeit — nur für Absprachen, die Patienten auch selbst online erledigen könnten. Dazu 2 verpasste Anrufe am Tag, die nie zurückgerufen werden: Das sind über 40 verlorene Anfragen im Monat.</p>
      </div>

      <h2 className="h2" style={{ marginTop: 34 }}>Was sich ändert, wenn Patienten selbst buchen</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Online-Buchung verlagert die Absprache dorthin, wo sie hingehört: zum Patienten, in seinen Moment.
        Freie Zeiten sind in Echtzeit sichtbar, Bestätigung und Erinnerung laufen automatisch, und Absagen
        füllen sich über die Warteliste neu. Das Telefon klingelt weiter — aber für die Fragen, bei denen ein
        Gespräch wirklich nötig ist.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Drei Schritte, die sofort helfen</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Erstens: Buchung auf der eigenen Website anbieten — sichtbar, nicht versteckt. Zweitens: Erinnerungen
        automatisieren, bevor Termine vergessen werden. Drittens: Absagen nicht als Leerlauf stehen lassen,
        sondern die Warteliste automatisch nachrücken lassen. Alle drei Schritte sind Teil des kostenlosen
        Mini-Audits: Wir schauen uns deinen aktuellen Buchungsweg an und zeigen dir drei konkrete Fixes.
      </p>

      <p style={{ marginTop: 32 }}><Link href="/mini-audit" className="btn">Kostenlosen Mini-Audit starten</Link></p>
    </div></section>
  );
}
