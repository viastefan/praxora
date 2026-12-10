import Link from "next/link";
import { HERO_IMAGES } from "../../lib/heroImages";
const IMGS = [HERO_IMAGES.PRAXIS, HERO_IMAGES.APP, HERO_IMAGES.BACKEND, HERO_IMAGES.PRAXIS];
const posts = [
  { t: "Warum das Telefon in der Praxis so viel kostet", d: "Jeder verpasste Anruf ist eine verlorene Anfrage. Wie Online-Buchung, Erinnerungen und Nachrücker den Alltag ruhiger machen.", href: "/blog/telefon-kosten-praxis" },
  { t: "Was eine eigene App für einen Reinigungsbetrieb konkret verändert", d: "Anfragen in einem Schritt, Termine und Status im Kundenportal, wiederkehrende Einsätze automatisch: was eine eigene App im Reinigungsbetrieb wirklich verändert.", href: "/blog/eigene-app-reinigungsbetrieb" },
  { t: "Warum Anfragen im Immobilienbüro untergehen — und was eine eigene App daran ändert", d: "Anfragen über Portale, Mail und Telefon verstreut, Rückfragen im Ping-Pong, Besichtigungen am Telefon koordiniert: wie eine eigene App sortiert, Termine buchbar macht und nichts mehr untergehen lässt.", href: "/blog/anfragen-immobilienbuero-eigene-app" },
  { t: "PWA statt App-Store: Warum Patienten keinen Download wollen", d: "Link öffnen, Termin wählen, fertig. Warum ein Portal im Browser für Praxen oft besser funktioniert als eine native App." },
  { t: "No-Shows: Was ein leerer Termin wirklich kostet", d: "Ein freier Slot ist nicht nur Leerlauf — er kostet Umsatz und Planung. Wie Warteliste und automatisches Nachrücken helfen." },
  { t: "DSGVO & BFSG: Was bei der Online-Buchung wirklich zählt", d: "Gesundheitsdaten, AV-Vertrag, Barrierefreiheit: die wichtigsten Punkte, ohne Juristen-Deutsch." },
];
export default function Blog() {
  return (<section><div className="container">
    <h1 className="h1">Aus der Praxis.<br />Für die Praxis.</h1>
    <div className="grid3" style={{ marginTop: 24 }}>{posts.map((p, i) => (<article className="branch" key={p.t}><img src={IMGS[i % IMGS.length]} alt={p.t} /><h3>{p.t}</h3><p>{p.d}</p>{"href" in p && p.href ? <p style={{ marginTop: 8 }}><Link href={p.href} className="text-link">Artikel lesen →</Link></p> : null}</article>))}</div>
  </div></section>);
}
