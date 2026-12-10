import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "No-Shows: Was ein leerer Termin wirklich kostet — und was deine App dagegen tut — Praxio Blog",
  description: "Termine, zu denen niemand erscheint und niemand absagt: Sie hinterlassen Lücken im Kalender und ein Loch im Umsatz. Wie Buchungs-Bestätigung, Erinnerungen und eine Warteliste, die automatisch nachrückt, Ausfälle seltener machen — mit einer ehrlichen Beispielrechnung statt erfundener Zahlen.",
};

export default function BlogNoShows() {
  return (
    <section><div className="container" style={{ maxWidth: 760 }}>
      <p style={{ marginBottom: 14 }}><Link href="/blog" className="text-link">← Zurück zum Blog</Link></p>
      <h1 className="h1">No-Shows: Was ein leerer Termin wirklich kostet — und was deine App dagegen tut</h1>
      <p className="lead" style={{ marginTop: 14 }}>
        Der Termin steht seit Tagen im Kalender, der Raum ist vorbereitet, das Team wartet — und niemand
        kommt. Keine Absage, kein Anruf, keine Nachricht. No-Shows gehören in Praxen und Studios zum
        Alltag, aber sie sind kein Schicksal: Die meisten entstehen, weil ein Termin vergessen wird
        oder das Absagen zu umständlich ist. Und beides lässt sich ändern.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Das Problem: Die Lücke fällt erst auf, wenn es zu spät ist</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Ein ausgefallener Termin ist selten böse Absicht. Der Termin wurde vor Wochen vereinbart, der
        Alltag kam dazwischen, und irgendwann war er einfach vergessen. Wer es noch rechtzeitig merkt,
        müsste anrufen — zu Öffnungszeiten, in eine Warteschleife, für eine Absage, die sich unangenehm
        anfühlt. Also passiert: nichts. Für deinen Betrieb ist das doppelt teuer: Der Slot bleibt bis
        zum Termin blockiert, obwohl auf der Warteliste Menschen stehen, die ihn gern genommen hätten.
        Und weil die Lücke erst auffällt, wenn der Patient oder Kunde schon nicht mehr kommt, lässt sie
        sich nicht mehr füllen. Dazu kommt die Planung: Ein Tag, der voll aussieht, ist es am Ende
        nicht — Umsatz fehlt, das Team steht bereit, und niemand weiß vorher, welche Termine wirklich
        stattfinden.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Eine ehrliche Beispielrechnung</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Wir erfinden keine Branchenzahlen — rechne mit deinen eigenen: Zähle eine Woche lang jeden
        Termin, zu dem niemand erscheint und niemand abgesagt hat, und multipliziere ihn mit dem Umsatz,
        den dieser Termin gebracht hätte. Dazu kommt die Wartezeit des Teams, die sich in keiner
        Rechnung abbilden lässt.
      </p>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Beispiel (mit deinen Zahlen ersetzen)</h3>
        <p style={{ marginTop: 8 }}>2 No-Shows pro Woche × 60 € Umsatz pro Termin = 120 € pro Woche — über ein Jahr mehr als 6.000 € Umsatz, der einfach ausfällt. Für Termine, die jemand von der Warteliste gern übernommen hätte, wenn die Absage rechtzeitig angekommen wäre.</p>
      </div>

      <h2 className="h2" style={{ marginTop: 34 }}>Was sich konkret ändert</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Erstens: Jede Buchung wird sofort bestätigt — der Termin steht schwarz auf weiß im eigenen
        Bereich des Patienten oder Kunden, nicht nur als Notiz auf einem Zettel. Bestätigte Termine
        werden seltener vergessen als lose vereinbarte. Zweitens: Erinnerungen laufen automatisch —
        rechtzeitig vor dem Termin, ohne dass dein Empfang hinterhertelefoniert. Drittens: Absagen
        werden leicht. Wer merkt, dass es nicht passt, sagt mit einem Tipp ab statt anzurufen — und
        genau diese niedrige Schwelle sorgt dafür, dass Absagen überhaupt ankommen. Viertens: Der frei
        gewordene Slot geht automatisch an die Warteliste; wer nachrückt, bekommt den Termin angeboten
        und bestätigt ihn selbst. Fünftens: Im Backend siehst du den Status jedes Termins — gebucht,
        bestätigt, abgesagt, nachgerückt. Der Kalender zeigt nicht mehr nur, was vereinbart wurde,
        sondern was wirklich stattfindet.
      </p>

      <h2 className="h2" style={{ marginTop: 34 }}>Was die App nicht ersetzt</h2>
      <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>
        Ehrlich bleiben: Keine App verhindert jeden Ausfall. Krankheit, Notfälle und schlichtes
        Vergessen trotz Erinnerung wird es weiter geben — ein Rest No-Shows gehört zum Geschäft mit
        Menschen. Die App ersetzt auch keine klare Absage-Regel deines Betriebs und kein persönliches
        Wort, wenn ein Stammkunde zum dritten Mal nicht erscheint. Sie macht Ausfälle seltener und
        Lücken wieder füllbar — der Umgang mit den Menschen dahinter bleibt deiner.
      </p>

      <p style={{ marginTop: 32 }}><Link href="/mini-audit" className="btn">Kostenlosen Mini-Audit starten</Link></p>
    </div></section>
  );
}
