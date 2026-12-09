import Link from "next/link";
export default function Preise() {
  return (<section><div className="container">
    <p className="eyebrow">Preise &amp; Ablauf</p>
    <h1 style={{ fontSize: 48, marginTop: 10 }}>Preise mit Logik: Start, Betrieb, Wachstum.</h1>
    <p className="lead" style={{ marginTop: 16 }}>Einmalig einrichten, monatlich betreut — Festpreis pro Standort, keine Stundenabrechnung, keine Überraschungen.</p>
    <div className="grid3" style={{ marginTop: 44 }}>
      <div className="price dark"><span className="pill">Pilot</span><p style={{ marginTop: 18 }}>Setup einmalig: <b>0 €</b></p><p className="amount" style={{ marginTop: 8 }}>0 €</p><p style={{ opacity: .8 }}>während der Pilotphase</p><ul><li>Website + Buchung live</li><li>App &amp; Backend im echten Betrieb testen</li><li>Feedback-Runde inklusive</li></ul></div>
      <div className="price"><span className="pill">Betrieb</span><p style={{ marginTop: 18 }}>Setup einmalig: <b>1.490 €</b></p><p className="amount" style={{ marginTop: 8 }}>149 €</p><p style={{ color: "#5b6472" }}>/ Monat · Early-Bird: 99 € für die ersten drei Betriebe</p><ul><li>Website, PWA-Portal &amp; Dashboard</li><li>Erinnerungen, Recall &amp; Nachrücker</li><li>Alles bleibt aktuell, sicher und betreut</li></ul></div>
      <div className="price blue"><span className="pill">Betrieb Plus</span><p style={{ marginTop: 18 }}>Setup einmalig: <b>2.490 €</b></p><p className="amount" style={{ marginTop: 8 }}>199 €</p><p style={{ opacity: .85 }}>/ Monat · für Betriebe, die wachsen wollen</p><ul><li>Alles aus Betrieb</li><li>Zusätzlich Telefon &amp; Sichtbarkeit</li><li>Social Media &amp; Branding inklusive</li></ul></div>
    </div>
    <div className="steps" style={{ marginTop: 64 }}>
      <div className="step"><b>01</b><h3>Kostenloser Mini-Audit</h3><p>Wir zeigen dir, wie viele Anfragen du aktuell verlierst. Ohne Verkaufsdruck.</p></div>
      <div className="step"><b>02</b><h3>15-Minuten-Gespräch</h3><p>Ergebnis besprechen, Festpreis klären, fertig.</p></div>
      <div className="step"><b>03</b><h3>Pilot in 6 Wochen</h3><p>Setup, Website und Buchung live, dann App und Backend.</p></div>
    </div>
    <p style={{ marginTop: 40 }}><Link href="/mini-audit" className="btn">Mini-Audit buchen</Link></p>
  </div></section>);
}
