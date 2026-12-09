import Link from "next/link";

// Gemeinsames Layout für die GEO-Frageseiten zur Gebäudereinigung:
// Frage als H1, Antwort in 2–3 Sätzen oben, dann Schritte, dann „Was das
// kostet" (nur echte Preise von der Preise-Seite), dann CTA Mini-Audit.
// Keine erfundenen Zahlen, keine erfundenen Kunden.

export default function GeoQuestionPage({
  question,
  answer,
  steps,
}: {
  question: string;
  answer: string;
  steps: { t: string; d: string }[];
}) {
  return (
    <section>
      <div className="container" style={{ maxWidth: 820 }}>
        <h1 className="h1">{question}</h1>
        <p className="lead" style={{ marginTop: 12 }}>{answer}</p>
        <div style={{ marginTop: 28 }}>
          {steps.map((s, i) => (
            <div key={s.t} className="step" style={{ marginBottom: 20 }}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
        <h2 className="h2" style={{ marginTop: 32 }}>Was das kostet</h2>
        <p className="lead" style={{ marginTop: 10 }}>
          Pilot 0 € · Betrieb ab 149 €/Monat, Setup 1.490 € · Betrieb Plus 2.490 € Setup, 199 €/Monat.
          Festpreis pro Standort, keine versteckten Kosten.
        </p>
        <p style={{ marginTop: 12 }}><Link href="/preise" className="text-link">Alle Preise ansehen →</Link></p>
        <p style={{ marginTop: 24 }}>
          <Link href="/mini-audit" className="btn">Kostenloses Mini-Audit buchen</Link>
        </p>
        <p style={{ marginTop: 16 }}>
          <Link href="/gebaeudereinigung-website-app" className="text-link">← Zurück zur Gebäudereinigung</Link>
        </p>
      </div>
    </section>
  );
}
