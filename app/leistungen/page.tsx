import Link from "next/link";
const items = [
  { t: "Kunden-App (PWA)", d: "Deine eigene App im Browser: buchen, verschieben, absagen, Rezept-Upload, Anamnesebogen, Erinnerungen und Übungen — ohne App-Store." },
  { t: "Backend & Kalender", d: "Kalender, Serientermine, Recall-Liste, No-Show-Nachrücker und Bewertungen. Alles an einem Ort, alles im Blick." },
  { t: "Terminbuchung", d: "Online-Buchung rund um die Uhr, ohne Konto-Zwang, in unter 30 Sekunden. Freie Slots werden automatisch neu vergeben." },
  { t: "Website & SEO", d: "Helle, moderne Website mit lokaler Sichtbarkeit: Google Business, lokale Seiten und saubere Technik." },
  { t: "Social Media & Branding", d: "Dein Auftritt aus einem Guss: Logo, Farben, Fotos und Beiträge, die zu deinem Betrieb passen." },
  { t: "Automatisierungen", d: "Erinnerungen, Recall, Bewertungsanfragen und Nachrücker laufen automatisch — weniger Telefon, weniger Leerlauf." },
];
export default function Leistungen() {
  return (<section><div className="container">
    <p className="eyebrow">Leistungen</p>
    <h1 style={{ fontSize: 48, marginTop: 10 }}>Alles aus einer Hand.<br />Website, App und Backend.</h1>
    <p className="lead" style={{ marginTop: 16, maxWidth: 720 }}>Ein System statt fünf Tools. Wir bauen, was deine Branche braucht — und betreuen es danach weiter.</p>
    <div className="grid3" style={{ marginTop: 44 }}>{items.map((i) => (<div className="card" key={i.t}><h3>{i.t}</h3><p>{i.d}</p></div>))}</div>
    <p style={{ marginTop: 40 }}><Link href="/mini-audit" className="btn">Mini-Audit buchen</Link></p>
  </div></section>);
}
