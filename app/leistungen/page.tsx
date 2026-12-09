import Link from "next/link";
import { HERO_IMAGES } from "../../lib/heroImages";
const items = [
  { t: "Kunden-App (PWA)", d: "Deine eigene App im Browser: buchen, verschieben, absagen, Rezept-Upload, Anamnesebogen, Erinnerungen und Übungen — ohne App-Store.", img: HERO_IMAGES.PRAXIS },
  { t: "Backend & Kalender", d: "Kalender, Serientermine, Recall-Liste, No-Show-Nachrücker und Bewertungen. Alles an einem Ort, alles im Blick.", img: HERO_IMAGES.BACKEND },
  { t: "Terminbuchung", d: "Online-Buchung rund um die Uhr, ohne Konto-Zwang, in unter 30 Sekunden. Freie Slots werden automatisch neu vergeben.", img: HERO_IMAGES.APP },
  { t: "Website & SEO", d: "Helle, moderne Website mit lokaler Sichtbarkeit: Google Business, lokale Seiten und saubere Technik.", img: HERO_IMAGES.PRAXIS },
  { t: "Social Media & Branding", d: "Dein Auftritt aus einem Guss: Logo, Farben, Fotos und Beiträge, die zu deinem Betrieb passen.", img: HERO_IMAGES.APP },
  { t: "Automatisierungen", d: "Erinnerungen, Recall, Bewertungsanfragen und Nachrücker laufen automatisch — weniger Telefon, weniger Leerlauf.", img: HERO_IMAGES.BACKEND },
];
const steps = [
  { n: "01", t: "Kostenloser Mini-Audit", d: "Wir schauen uns deine Website, dein Google-Profil und deinen Terminweg an — und zeigen dir schwarz auf weiß, wo Anfragen verloren gehen." },
  { n: "02", t: "15-Minuten-Gespräch", d: "Ergebnis besprechen, Festpreis klären, fertig. Kein Termin vor Ort nötig." },
  { n: "03", t: "Pilot in 6 Wochen", d: "Setup, Website und Buchung live, dann App und Backend. Danach messen wir gemeinsam." },
];
export default function Leistungen() {
  return (
    <>
      <section><div className="container">
        <h1 style={{ fontSize: 36, lineHeight: 1.1, letterSpacing: "-.04em", fontWeight: 600 }}>Alles aus einer Hand.<br />Website, App und Backend.</h1>
        <p className="lead" style={{ marginTop: 10, maxWidth: 720 }}>Ein System statt fünf Tools. Wir bauen, was deine Branche braucht — und betreuen es danach weiter.</p>
        <div className="grid3" style={{ marginTop: 32 }}>
          {items.map((i) => (
            <div className="branch" key={i.t}><img src={i.img} alt={i.t} /><h3>{i.t}</h3><p>{i.d}</p></div>
          ))}
        </div>
      </div></section>
      <section><div className="container">
        <h2 style={{ fontSize: 26, lineHeight: 1.15, letterSpacing: "-.03em", fontWeight: 600 }}>So läuft es ab.</h2>
        <div className="steps" style={{ marginTop: 24 }}>
          {steps.map((s) => (
            <div className="step" key={s.n}><b>{s.n}</b><h3>{s.t}</h3><p>{s.d}</p></div>
          ))}
        </div>
        <p style={{ marginTop: 24 }}><Link href="/mini-audit" className="btn">Mini-Audit buchen</Link></p>
      </div></section>
      <section><div className="container">
        <h2 style={{ fontSize: 26, lineHeight: 1.15, letterSpacing: "-.03em", fontWeight: 600 }}>Was kostet das?</h2>
        <p className="lead" style={{ marginTop: 10 }}>Pilot kostenlos bzw. stark reduziert. Danach Betrieb ab 149 € / Monat, Setup 1.490 € einmalig — alle Preise offen auf der Preis-Seite.</p>
        <p style={{ marginTop: 16 }}><Link href="/preise" className="btn ghost">Preise ansehen</Link></p>
      </div></section>
    </>
  );
}
