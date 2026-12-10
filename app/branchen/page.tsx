import Link from "next/link";
import { HERO_IMAGES } from "../../lib/heroImages";
import { LeadGenVariant, LEAD_GEN_BRANCH_NAMES, type LeadGenBranch } from "../../components/LeadGenSection";

const b = [
  { t: "Praxen", s: "Physio, Zahnarzt, Hausarzt", img: HERO_IMAGES.PRAXIS, d: "Terminbuchung, Rezept-Upload und Anamnese — als eigene App mit Backend für Kalender und Warteliste. Serientermine und Recall inklusive." },
  { t: "Immobilienbüros", s: "Makler & Verwaltungen", img: HERO_IMAGES.APP, d: "Besichtigungen, die Interessenten selbst buchen. Jede Anfrage landet sortiert in deinem Backend — mit Status, Termin und Ansprechpartner." },
  { t: "Massage & Wellness", s: "Studios & Therapeuten", img: HERO_IMAGES.BACKEND, d: "Behandlungen und Gutscheine online buchen, Stammkunden automatisch erinnern. Kein Termin bleibt leer, keine Anfrage geht verloren." },
  { t: "Gebäudereinigung", s: "Reinigungsbetriebe & Objektservice", img: HERO_IMAGES.BACKEND, d: "Anfragen digital annehmen statt nur per Telefon: Objekte, Teams und Einsätze in einem Backend planen, Kunden-Rückmeldungen und Zusatzleistungen sortiert festhalten." },
];

const VARIANTS: LeadGenBranch[] = ["praxis", "immobilien", "massage", "reinigung"];

export default function Branchen() {
  return (<section><div className="container">
    <h1 className="h1">Gebaut für vier Branchen.<br />Bis ins Detail.</h1>
    <p className="lead" style={{ marginTop: 10 }}>Jede Branche bekommt die App und das Backend, die sie wirklich braucht.</p>
    <div className="grid3" style={{ marginTop: 24, gridTemplateColumns: "repeat(2, 1fr)" }}>{b.map((x) => (<div className="branch" key={x.t}><img src={x.img} alt={x.t} /><h3>{x.t}</h3><p style={{ color: "#5b6472" }}>{x.s}</p><p style={{ marginTop: 6 }}>{x.d}</p><p style={{ marginTop: 12 }}><Link href="/mini-audit" className="text-link">Mini-Audit starten →</Link></p></div>))}</div>
    <div style={{ marginTop: 40, borderTop: "1px solid #e4e4e7", paddingTop: 24 }}>
      <h2 className="h2">Wissen je Branche.</h2>
      <p style={{ marginTop: 12, display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Link href="/geo/eigene-app-physiotherapie-praxis" className="text-link">App für Physiotherapie-Praxen</Link>
        <Link href="/geo/eigene-app-immobilienbuero" className="text-link">App für Immobilienbüros</Link>
        <Link href="/geo/eigene-app-massage-wellness-studio" className="text-link">App für Massage- &amp; Wellness-Studios</Link>
        <Link href="/geo/eigene-app-gebaeudereinigung" className="text-link">App für Gebäudereinigung</Link>
        <Link href="/geo/was-kostet-eigene-app-betrieb" className="text-link">Was kostet eine eigene App?</Link>
      </p>
      <h2 className="h2" style={{ marginTop: 28 }}>Praxio vor Ort.</h2>
      <p style={{ marginTop: 12, display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Link href="/geo/app-praxen-teltow" className="text-link">Teltow</Link>
        <Link href="/geo/app-praxen-stahnsdorf" className="text-link">Stahnsdorf</Link>
        <Link href="/geo/app-betriebe-kleinmachnow" className="text-link">Kleinmachnow</Link>
        <Link href="/geo/app-praxen-potsdam" className="text-link">Potsdam</Link>
        <Link href="/geo/app-betriebe-berlin-zehlendorf" className="text-link">Berlin-Zehlendorf</Link>
        <Link href="/geo/app-betriebe-berlin" className="text-link">Berlin</Link>
        <Link href="/geo/gebaeudereinigung-teltow-potsdam" className="text-link">Gebäudereinigung Teltow &amp; Potsdam</Link>
        <Link href="/geo/gebaeudereinigung-berlin" className="text-link">Gebäudereinigung Berlin</Link>
      </p>
    </div>
    <p style={{ marginTop: 24, color: "#71717a", fontSize: 13 }}>Alle gezeigten Praxis-Beispiele sind DEMO-Entwürfe.</p>

    <h2 className="h2" style={{ marginTop: 40 }}>So finden wir deine Kunden — je Branche</h2>
    <p className="lead" style={{ marginTop: 10 }}>Vier Schritte, in der Sprache deiner Branche.</p>
    <div className="grid4" style={{ marginTop: 20 }}>
      {VARIANTS.map((v) => (
        <div key={v}>
          <h3 style={{ fontSize: 17 }}>{LEAD_GEN_BRANCH_NAMES[v]}</h3>
          <div style={{ marginTop: 8 }}><LeadGenVariant branch={v} /></div>
        </div>
      ))}
    </div>
    <p style={{ marginTop: 24 }}><Link href="/mini-audit" className="btn">Kostenloses Mini-Audit buchen</Link></p>
  </div></section>);
}
