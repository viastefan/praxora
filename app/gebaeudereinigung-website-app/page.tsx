import type { Metadata } from "next";
import Link from "next/link";
import { LeadGenVariant } from "../../components/LeadGenSection";

export const metadata: Metadata = {
  title: "Website + App für Gebäudereinigung | Praxio",
  description: "Anfragen sortiert, Touren voll, Verträge im Blick. Website, App und Backend für deine Reinigungsfirma. Kostenloser Mini-Audit.",
};

const FAEHIGKEITEN = [
  {
    t: "Anfragen & Aufträge",
    items: [
      "Anfrage-Formular: Objektart (Büro, Praxis, Treppenhaus, Glas, Bau), Fläche, Intervall, Wunschtermin, Kontakt.",
      "Anfragen landen sortiert im Backend: neu, in Prüfung, Angebot geschickt, beauftragt, abgelehnt.",
      "Angebot als PDF aus dem Backend (Vorlage, keine erfundenen Preise).",
    ],
  },
  {
    t: "Touren & Planung",
    items: [
      "Tourenplan im Dashboard: Team, Objekt, Zeit, Intervall.",
      "Freie Lücke im Plan wird sichtbar — Zusatzauftrag oder Probereinigung kann sie füllen.",
      "Erinnerung an das Team und an den Auftraggeber vor dem Termin.",
    ],
  },
  {
    t: "Verträge & Kunden",
    items: [
      "Verträge im Backend: Objekt, Leistung, Intervall, Laufzeit, Preis (vom Betrieb eingetragen, nicht von Praxio erfunden).",
      "Vertragsübersicht: was läuft, was endet bald, was muss verlängert werden.",
      "Stammkunden-Erinnerung: „Nächste Grundreinigung fällig?“ — automatisch angeboten, nicht per Anruf.",
    ],
  },
  {
    t: "Website & Sichtbarkeit",
    items: [
      "Website mit Leistungen (Unterhaltsreinigung, Glasreinigung, Grundreinigung, Bauendreinigung, Treppenhaus), nur echten Referenzen, Kontakt und Anfrage-Formular.",
      "Lokale Sichtbarkeit: „Gebäudereinigung [Ort]“ — für Stahnsdorf, Teltow, Kleinmachnow, Potsdam und Berlin.",
      "PWA: Auftraggeber fragen an und buchen eine Probereinigung, ohne App-Store.",
    ],
  },
];

const FRAGEN = [
  { href: "/gebaeudereinigung-mehr-auftraege", t: "Wie bekomme ich als Gebäudereinigung mehr Aufträge?" },
  { href: "/gebaeudereinigung-angebote-sortieren", t: "Wie sortiere ich Anfragen für Reinigungsaufträge automatisch?" },
  { href: "/gebaeudereinigung-touren-planen", t: "Wie plane ich Reinigungstouren, ohne dass Lücken leer bleiben?" },
  { href: "/gebaeudereinigung-vertrag-verwalten", t: "Wie verwalte ich Reinigungsverträge digital?" },
];

export default function Gebaeudereinigung() {
  return (<section><div className="container">
    <h1 className="h1">Website + App + Backend<br />für Gebäudereinigung</h1>
    <p className="lead" style={{ marginTop: 10, maxWidth: 720 }}>Anfragen sortiert. Touren voll. Verträge im Blick.</p>

    <h2 className="h2" style={{ marginTop: 40 }}>Das Problem</h2>
    <p className="lead" style={{ marginTop: 10, maxWidth: 720 }}>
      Anrufe verpasst, während das Team vor Ort ist. Anfrage für einen neuen Vertrag geht verloren.
      Lücke im Tourenplan bleibt leer.
    </p>

    <h2 className="h2" style={{ marginTop: 40 }}>So finden wir deine Kunden</h2>
    <div style={{ marginTop: 16, maxWidth: 760 }}><LeadGenVariant branch="reinigung" /></div>

    <h2 className="h2" style={{ marginTop: 40 }}>Was das System kann</h2>
    <div className="grid4" style={{ marginTop: 20 }}>
      {FAEHIGKEITEN.map((f) => (
        <div key={f.t}>
          <h3 style={{ fontSize: 17 }}>{f.t}</h3>
          <ul style={{ margin: "10px 0 0", paddingLeft: 18, color: "#52525b", fontSize: 14.5, lineHeight: 1.55 }}>
            {f.items.map((i) => (<li key={i} style={{ margin: "6px 0" }}>{i}</li>))}
          </ul>
        </div>
      ))}
    </div>
    <p style={{ marginTop: 20, color: "#5b6472", fontSize: 14.5, maxWidth: 760 }}>
      Was nicht im Angebot ist: keine Lohnabrechnung, keine Zeiterfassung als Kern — nur als späterer Ausbau,
      wenn du es willst. Und keine erfundenen Durchschnittspreise für Reinigung — Preise trägst du selbst ein.
    </p>

    <h2 className="h2" style={{ marginTop: 40 }}>Ablauf: Mini-Audit → Pilot in 6 Wochen</h2>
    <div className="steps" style={{ marginTop: 20 }}>
      <div className="step"><b>01</b><h3>Kostenloser Mini-Audit</h3><p>Wir schauen uns an, wo deine Anfragen heute verloren gehen — Website, Google-Profil, Anfrageweg.</p></div>
      <div className="step"><b>02</b><h3>15-Minuten-Gespräch</h3><p>Ergebnis besprechen, Festpreis klären, fertig. Kein Termin vor Ort nötig.</p></div>
      <div className="step"><b>03</b><h3>Pilot in 6 Wochen</h3><p>Website, App und Backend live — Anfragen, Touren und Verträge in einem System.</p></div>
    </div>

    <h2 className="h2" style={{ marginTop: 40 }}>Preise</h2>
    <p className="lead" style={{ marginTop: 10, maxWidth: 720 }}>
      Pilot 0 € · Betrieb ab 149 €/Monat, Setup 1.490 € · Betrieb Plus 2.490 € Setup, 199 €/Monat.
      Festpreis pro Standort, keine versteckten Kosten.
    </p>
    <p style={{ marginTop: 12 }}><Link href="/preise" className="text-link">Alle Preise ansehen →</Link></p>

    <h2 className="h2" style={{ marginTop: 40 }}>Häufige Fragen zur Gebäudereinigung</h2>
    <div style={{ marginTop: 16, maxWidth: 760 }}>
      {FRAGEN.map((f) => (
        <p key={f.href} style={{ padding: "10px 0", borderBottom: "1px solid #eef1f6" }}>
          <Link href={f.href} className="text-link">{f.t}</Link>
        </p>
      ))}
    </div>

    <p style={{ marginTop: 24, color: "#5b6472", fontSize: 14.5 }}>
      Echte Projekte: Kassin (Energie), Primava (Immobilien). Noch kein Reinigungs-Pilot live — bis einer
      live ist, steht hier keine Reinigungs-Referenz.
    </p>
    <p style={{ marginTop: 24 }}><Link href="/mini-audit" className="btn">Kostenloses Mini-Audit buchen</Link></p>
  </div></section>);
}
