import Link from "next/link";
export default function Home() {
  return (
    <>
      <div className="hero"><div className="container">
        <h1>Dein Betrieb.<br />Deine App.<br /><span>Dein Backend.</span></h1>
        <p>Gebaut für Praxen, Immobilienbüros und Studios.</p>
        <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          <Link href="/mini-audit" className="btn light">Mini-Audit buchen</Link>
          <Link href="#branchen" style={{ fontWeight: 600, borderBottom: "1px solid rgba(255,255,255,.5)", paddingBottom: 2 }}>Mehr erfahren →</Link>
        </div>
        <div className="hero-stats">
          <div><b>64 %</b><span>buchen Termine online</span></div>
          <div><b>24 / 7</b><span>Buchung — auch nach Feierabend</span></div>
          <div><b>6 Wochen</b><span>bis zum Pilot</span></div>
        </div>
        <div className="glass">
          <span className="pill">Aktuell</span>
          <h3 style={{ marginTop: 10 }}>PWA-Portal für Physiopraxen</h3>
          <p>Patienten buchen, verschieben und sagen ab — ohne App-Store, ohne Konto. Rezept-Upload, Anamnesebogen und Erinnerungen inklusive.</p>
        </div>
      </div></div>

      <section><div className="container">
        <p className="statement">Keine Standard-Software. Wir entwickeln die <span>App und das Backend</span>, die genau zu deiner Branche passen — für Praxen, Immobilienbüros und Studios.</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
          <span className="pill">Buchen</span><span className="pill">Erinnern</span><span className="pill">Nachrücken</span>
        </div>
        <div className="grid3" style={{ marginTop: 48 }}>
          <div className="card"><span className="pill">Buchen</span><h3>Termin in 30 Sekunden</h3><p>Link öffnen, Zeit wählen, fertig. Kein App-Store, kein Passwort, keine Warteschleife am Telefon.</p></div>
          <div className="card"><span className="pill">Erinnern</span><h3>Erinnerung kommt automatisch</h3><p>24 h und 2 h vorher — per Nachricht. Sagt jemand ab, rückt die Warteliste automatisch nach.</p></div>
          <div className="card"><span className="pill">Nachrücken</span><h3>Kein Termin bleibt leer</h3><p>Freie Slots werden sofort neu vergeben. Recall-Liste und Bewertungen laufen im Hintergrund mit.</p></div>
        </div>
      </div></section>

      <section id="branchen" style={{ background: "#f5f5f7" }}><div className="container">
        <p className="eyebrow">Branchen</p>
        <h2 style={{ fontSize: 40, marginTop: 10 }}>Gebaut für drei Branchen. Bis ins Detail.</h2>
        <p className="lead" style={{ marginTop: 12 }}>Jede Branche bekommt die App und das Backend, die sie wirklich braucht.</p>
        <div className="grid3" style={{ marginTop: 40 }}>
          <div className="card"><h3>Praxen</h3><p style={{ color: "#5b6472" }}>Physio, Zahnarzt, Hausarzt</p><p style={{ marginTop: 10 }}>Terminbuchung, Rezept-Upload und Anamnese — als eigene App mit Backend für Kalender und Warteliste.</p><p style={{ marginTop: 16 }}><Link href="/mini-audit" style={{ color: "#2563eb", fontWeight: 600 }}>Mini-Audit für Praxen starten →</Link></p></div>
          <div className="card"><h3>Immobilienbüros</h3><p style={{ color: "#5b6472" }}>Makler &amp; Verwaltungen</p><p style={{ marginTop: 10 }}>Besichtigungen, die Interessenten selbst buchen — jede Anfrage landet sortiert in deinem Backend.</p><p style={{ marginTop: 16 }}><Link href="/mini-audit" style={{ color: "#2563eb", fontWeight: 600 }}>Mini-Audit für Immobilienbüros starten →</Link></p></div>
          <div className="card"><h3>Massage &amp; Wellness</h3><p style={{ color: "#5b6472" }}>Studios &amp; Therapeuten</p><p style={{ marginTop: 10 }}>Behandlungen und Gutscheine online buchen, Stammkunden automatisch erinnern — kein Termin bleibt leer.</p><p style={{ marginTop: 16 }}><Link href="/mini-audit" style={{ color: "#2563eb", fontWeight: 600 }}>Mini-Audit für Massage &amp; Wellness starten →</Link></p></div>
        </div>
      </div></section>

      <section><div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
        <div>
          <p className="eyebrow">Deine Kunden sind online. Dein System noch nicht.</p>
          <h2 style={{ fontSize: 36, marginTop: 10 }}>Die App sieht aus wie dein Betrieb, nicht wie eine fremde Plattform.</h2>
          <p className="lead" style={{ marginTop: 14 }}>Dein Logo, deine Farben, deine Abläufe. Patienten buchen, laden ihr Rezept hoch und bekommen ihren Übungsplan — in deiner App, mit deinem Branding.</p>
          <p style={{ marginTop: 18 }}><Link href="/leistungen" className="btn ghost">Leistungen ansehen</Link></p>
        </div>
        <div className="phone">
          <strong>Patientenportal</strong>
          <p style={{ color: "#5b6472", fontSize: 14, marginTop: 4 }}>Dein Übungsplan · Woche 2 von 6</p>
          <div className="row"><span>Schulter · 3 × 12</span><b style={{ color: "#2563eb" }}>Erledigt ✓</b></div>
          <div className="row"><span>Wandstütz · 3 × 10</span><b style={{ color: "#2563eb" }}>Erledigt ✓</b></div>
          <div className="row"><span>Nächster Termin · Do, 10:30</span><b>Bestätigt</b></div>
        </div>
      </div></section>

      <section style={{ background: "#f5f5f7" }}><div className="container">
        <h2 style={{ fontSize: 36 }}>In drei Schritten zum ruhigen Telefon.</h2>
        <div className="steps" style={{ marginTop: 36 }}>
          <div className="step"><b>01</b><h3>Kostenloser Mini-Audit</h3><p>Wir zeigen dir schwarz auf weiß, wie viele Anfragen du aktuell verlierst. Ohne Verkaufsdruck.</p></div>
          <div className="step"><b>02</b><h3>15-Minuten-Gespräch</h3><p>Ergebnis besprechen, Festpreis klären, fertig. Kein Termin vor Ort nötig.</p></div>
          <div className="step"><b>03</b><h3>Pilot in 6 Wochen</h3><p>Setup, Website und Buchung live, dann App und Backend. Danach messen wir gemeinsam.</p></div>
        </div>
        <p style={{ marginTop: 36 }}><Link href="/mini-audit" className="btn">Mini-Audit buchen</Link></p>
      </div></section>

      <section><div className="container">
        <h2 style={{ fontSize: 36 }}>Fragen, die jede Praxis stellt.</h2>
        <div style={{ marginTop: 32, maxWidth: 820 }}>
          <details className="faq" open><summary>Ersetzt das meine Abrechnung oder mein Praxis-System?</summary><p>Nein. Abrechnung und System bleiben. Die App übernimmt nur Anfragen, Buchungen, Formulare, Erinnerungen und Recall.</p></details>
          <details className="faq"><summary>Ist das Ganze DSGVO-konform?</summary><p>Ja. Hosting in Deutschland, AV-Vertrag, keine US-Tracker. Gesundheitsdaten werden nach Art. 9 DSGVO besonders geschützt.</p></details>
          <details className="faq"><summary>Müssen meine Patienten eine App installieren?</summary><p>Nein. Das Portal ist eine PWA: Link öffnen, fertig — installierbar, aber ohne App-Store und ohne Konto-Zwang.</p></details>
          <details className="faq"><summary>Ist die Online-Buchung barrierefrei (BFSG)?</summary><p>Die Buchung wird barrierearm nach BFSG / WCAG 2.1 AA umgesetzt.</p></details>
          <details className="faq"><summary>Was kostet der Pilot genau?</summary><p>Der Pilot ist kostenlos bzw. stark reduziert. Danach: Betrieb ab 149 € / Monat, Setup 1.490 € einmalig. Details auf der Preis-Seite.</p></details>
        </div>
      </div></section>
    </>
  );
}
