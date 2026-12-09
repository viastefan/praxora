import Link from "next/link";
const b = [
  { t: "Praxen", s: "Physio, Zahnarzt, Hausarzt", d: "Terminbuchung, Rezept-Upload und Anamnese — als eigene App mit Backend für Kalender und Warteliste. Serientermine und Recall inklusive." },
  { t: "Immobilienbüros", s: "Makler & Verwaltungen", d: "Besichtigungen, die Interessenten selbst buchen. Jede Anfrage landet sortiert in deinem Backend — mit Status, Termin und Ansprechpartner." },
  { t: "Massage & Wellness", s: "Studios & Therapeuten", d: "Behandlungen und Gutscheine online buchen, Stammkunden automatisch erinnern. Kein Termin bleibt leer, keine Anfrage geht verloren." },
];
export default function Branchen() {
  return (<section><div className="container">
    <p className="eyebrow">Branchen</p>
    <h1 style={{ fontSize: 48, marginTop: 10 }}>Gebaut für drei Branchen.<br />Bis ins Detail.</h1>
    <p className="lead" style={{ marginTop: 16 }}>Jede Branche bekommt die App und das Backend, die sie wirklich braucht.</p>
    <div className="grid3" style={{ marginTop: 44 }}>{b.map((x) => (<div className="card" key={x.t}><h3>{x.t}</h3><p style={{ color: "#5b6472" }}>{x.s}</p><p style={{ marginTop: 10 }}>{x.d}</p><p style={{ marginTop: 16 }}><Link href="/mini-audit" style={{ color: "#2563eb", fontWeight: 600 }}>Mini-Audit starten →</Link></p></div>))}</div>
    <p style={{ marginTop: 32, color: "#5b6472" }}>Alle gezeigten Praxis-Beispiele sind DEMO-Entwürfe.</p>
  </div></section>);
}
