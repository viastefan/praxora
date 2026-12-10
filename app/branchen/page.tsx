import Link from "next/link";
import { HERO_IMAGES } from "../../lib/heroImages";
const b = [
  { t: "Praxen", s: "Physio, Zahnarzt, Hausarzt", img: HERO_IMAGES.PRAXIS, d: "Terminbuchung, Rezept-Upload und Anamnese — als eigene App mit Backend für Kalender und Warteliste. Serientermine und Recall inklusive." },
  { t: "Immobilienbüros", s: "Makler & Verwaltungen", img: HERO_IMAGES.APP, d: "Besichtigungen, die Interessenten selbst buchen. Jede Anfrage landet sortiert in deinem Backend — mit Status, Termin und Ansprechpartner." },
  { t: "Massage & Wellness", s: "Studios & Therapeuten", img: HERO_IMAGES.BACKEND, d: "Behandlungen und Gutscheine online buchen, Stammkunden automatisch erinnern. Kein Termin bleibt leer, keine Anfrage geht verloren." },
  { t: "Gebäudereinigung", s: "Reinigungsbetriebe & Objektservice", img: HERO_IMAGES.BACKEND, d: "Anfragen digital annehmen statt nur per Telefon: Objekte, Teams und Einsätze in einem Backend planen, Kunden-Rückmeldungen und Zusatzleistungen sortiert festhalten." },
];
export default function Branchen() {
  return (<section><div className="container">
    <h1 className="h1">Gebaut für vier Branchen.<br />Bis ins Detail.</h1>
    <p className="lead" style={{ marginTop: 10 }}>Jede Branche bekommt die App und das Backend, die sie wirklich braucht.</p>
    <div className="grid3" style={{ marginTop: 24, gridTemplateColumns: "repeat(2, 1fr)" }}>{b.map((x) => (<div className="branch" key={x.t}><img src={x.img} alt={x.t} /><h3>{x.t}</h3><p style={{ color: "#5b6472" }}>{x.s}</p><p style={{ marginTop: 6 }}>{x.d}</p><p style={{ marginTop: 12 }}><Link href="/mini-audit" className="text-link">Mini-Audit starten →</Link></p></div>))}</div>
    <p style={{ marginTop: 24, color: "#71717a", fontSize: 13 }}>Alle gezeigten Praxis-Beispiele sind DEMO-Entwürfe.</p>
  </div></section>);
}
