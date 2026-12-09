const posts = [
  { t: "Warum das Telefon in der Praxis so viel kostet", d: "Jeder verpasste Anruf ist eine verlorene Anfrage. Wie Online-Buchung, Erinnerungen und Nachrücker den Alltag ruhiger machen." },
  { t: "PWA statt App-Store: Warum Patienten keinen Download wollen", d: "Link öffnen, Termin wählen, fertig. Warum ein Portal im Browser für Praxen oft besser funktioniert als eine native App." },
  { t: "No-Shows: Was ein leerer Termin wirklich kostet", d: "Ein freier Slot ist nicht nur Leerlauf — er kostet Umsatz und Planung. Wie Warteliste und automatisches Nachrücken helfen." },
  { t: "DSGVO & BFSG: Was bei der Online-Buchung wirklich zählt", d: "Gesundheitsdaten, AV-Vertrag, Barrierefreiheit: die wichtigsten Punkte, ohne Juristen-Deutsch." },
];
export default function Blog() {
  return (<section><div className="container">
    <p className="eyebrow">Blog</p>
    <h1 style={{ fontSize: 48, marginTop: 10 }}>Aus der Praxis.<br />Für die Praxis.</h1>
    <div className="grid3" style={{ marginTop: 44 }}>{posts.map((p) => (<article className="card" key={p.t}><span className="pill">Blog</span><h3>{p.t}</h3><p>{p.d}</p></article>))}</div>
  </div></section>);
}
