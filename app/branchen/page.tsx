import Link from "next/link";
import { HERO_IMAGES } from "../../lib/heroImages";
import { LeadGenVariant, LEAD_GEN_BRANCH_NAMES, type LeadGenBranch } from "../../components/LeadGenSection";

const b = [
  { t: "Praxen", s: "Physio, Zahnarzt, Hausarzt", img: HERO_IMAGES.PRAXIS, d: "Terminbuchung, Rezept-Upload und Anamnese — als eigene App mit Backend für Kalender und Warteliste. Serientermine und Recall inklusive.", href: "/mini-audit", link: "Mini-Audit starten →" },
  { t: "Immobilienbüros", s: "Makler & Verwaltungen", img: HERO_IMAGES.APP, d: "Besichtigungen, die Interessenten selbst buchen. Jede Anfrage landet sortiert in deinem Backend — mit Status, Termin und Ansprechpartner.", href: "/mini-audit", link: "Mini-Audit starten →" },
  { t: "Massage & Wellness", s: "Studios & Therapeuten", img: HERO_IMAGES.BACKEND, d: "Behandlungen und Gutscheine online buchen, Stammkunden automatisch erinnern. Kein Termin bleibt leer, keine Anfrage geht verloren.", href: "/mini-audit", link: "Mini-Audit starten →" },
  { t: "Gebäudereinigung", s: "Unterhalt, Glas, Grund, Bauende", img: HERO_IMAGES.BACKEND, d: "Anfragen sortiert, Touren voll, Verträge im Blick — Anfrage-Formular, Tourenplan und Vertragsübersicht in einem Backend für deinen Reinigungsbetrieb.", href: "/gebaeudereinigung-website-app", link: "Mehr zur Gebäudereinigung →" },
];

const VARIANTS: LeadGenBranch[] = ["praxis", "immobilien", "massage", "reinigung"];

export default function Branchen() {
  return (<section><div className="container">
    <h1 className="h1">Gebaut für vier Branchen.<br />Bis ins Detail.</h1>
    <p className="lead" style={{ marginTop: 10 }}>Jede Branche bekommt die App und das Backend, die sie wirklich braucht.</p>
    <div className="grid4" style={{ marginTop: 24 }}>{b.map((x) => (<div className="branch" key={x.t}><img src={x.img} alt={x.t} /><h3>{x.t}</h3><p style={{ color: "#5b6472" }}>{x.s}</p><p style={{ marginTop: 6 }}>{x.d}</p><p style={{ marginTop: 12 }}><Link href={x.href} className="text-link">{x.link}</Link></p></div>))}</div>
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
