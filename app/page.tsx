import Link from "next/link";
import Hero from "../components/Hero";
import BookSection from "../components/BookSection";
import StickyCta from "../components/StickyCta";
import { HERO_IMAGES } from "../lib/heroImages";

const REVIEWS = [
  { t: "Online-Buchung", x: "Platzhalter: Hier steht später eine echte Google-Bewertung zur Online-Buchung — Text, Name und Sterne erst mit echten Bewertungen." },
  { t: "Erinnerungen", x: "Platzhalter: Hier steht später eine echte Google-Bewertung zu den Erinnerungen — Text, Name und Sterne erst mit echten Bewertungen." },
  { t: "Nachrücken", x: "Platzhalter: Hier steht später eine echte Google-Bewertung zum Nachrücken bei Absagen — Text, Name und Sterne erst mit echten Bewertungen." },
  { t: "Rezept & Anamnese", x: "Platzhalter: Hier steht später eine echte Google-Bewertung zu Rezept-Upload und Anamnese — Text, Name und Sterne erst mit echten Bewertungen." },
  { t: "Dashboard", x: "Platzhalter: Hier steht später eine echte Google-Bewertung zum Dashboard mit Kalender — Text, Name und Sterne erst mit echten Bewertungen." },
  { t: "Betreuung", x: "Platzhalter: Hier steht später eine echte Google-Bewertung zur Betreuung und zum Pilot — Text, Name und Sterne erst mit echten Bewertungen." },
];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="trustbar"><div className="container">
        <span><b>Echte Projekte:</b> Kassin (Energie) &amp; Primava (Immobilien)</span>
        <span><b>Preise offen:</b> Pilot 0 € · Betrieb ab 149 €/Monat</span>
        <span><b>Server in Deutschland</b> · DSGVO &amp; BFSG</span>
        <span><b>Antwort</b> innerhalb von 1 Werktag</span>
      </div></div>

      <section><div className="container">
        <p className="statement">Keine Standard-Software.<br />Wir entwickeln die <span>App und das Backend</span>,<br />die genau zu deiner Branche passen.</p>
      </div></section>

      <BookSection />

      <section id="branchen"><div className="container">
        <h2 className="h2">Gebaut für vier Branchen.<br />Bis ins Detail.</h2>
        <p className="lead" style={{ marginTop: 10 }}>Jede Branche bekommt die App und das Backend, die sie wirklich braucht.</p>
        <div className="grid3" style={{ marginTop: 20, gridTemplateColumns: "repeat(2, 1fr)" }}>
          <div className="branch"><img src={HERO_IMAGES.PRAXIS} alt="Praxis — Patientin bucht ihren Termin in der App" /><h3>Praxen</h3><div className="mini-tags"><span>Physio</span><span>Zahnarzt</span><span>Hausarzt</span></div><p>Terminbuchung, Rezept-Upload und Anamnese — als eigene App mit Backend für Kalender und Warteliste.</p><p style={{ marginTop: 8 }}><Link href="/mini-audit" className="text-link">Mini-Audit für Praxen starten →</Link></p></div>
          <div className="branch"><img src={HERO_IMAGES.APP} alt="Immobilienbüro — Besichtigung wird in der App gebucht" /><h3>Immobilienbüros</h3><div className="mini-tags"><span>Makler</span><span>Verwaltung</span><span>Besichtigung</span></div><p>Besichtigungen, die Interessenten selbst buchen — jede Anfrage landet sortiert in deinem Backend.</p><p style={{ marginTop: 8 }}><Link href="/mini-audit" className="text-link">Mini-Audit für Immobilienbüros starten →</Link></p></div>
          <div className="branch"><img src={HERO_IMAGES.BACKEND} alt="Massage-Studio — Kalender und Nachrücker im Dashboard" /><h3>Massage &amp; Wellness</h3><div className="mini-tags"><span>Studios</span><span>Therapeuten</span><span>Gutscheine</span></div><p>Behandlungen und Gutscheine online buchen, Stammkunden automatisch erinnern — kein Termin bleibt leer.</p><p style={{ marginTop: 8 }}><Link href="/mini-audit" className="text-link">Mini-Audit für Massage &amp; Wellness starten →</Link></p></div>
          <div className="branch"><img src={HERO_IMAGES.BACKEND} alt="Gebäudereinigung — Objekte, Teams und Einsätze im Dashboard" /><h3>Gebäudereinigung</h3><div className="mini-tags"><span>Objekte</span><span>Teams</span><span>Einsätze</span></div><p>Anfragen digital annehmen, Einsätze und Objekte in einem Backend planen — Rückmeldungen der Kunden landen sortiert bei dir, nicht im Postfach-Chaos.</p><p style={{ marginTop: 8 }}><Link href="/mini-audit" className="text-link">Mini-Audit für Gebäudereinigung starten →</Link></p></div>
        </div>
      </div></section>

      <section className="app-section"><div className="container"><div className="app-grid">
        <div>
          <h2>Die App sieht aus wie dein Betrieb, nicht wie eine fremde Plattform.</h2>
          <p className="lead" style={{ marginTop: 12 }}>Dein Logo, deine Farben, deine Abläufe. Patienten buchen, laden ihr Rezept hoch und bekommen ihren Übungsplan — in deiner App, mit deinem Branding. Die Website dazu sieht auf dem Desktop und auf dem Handy genauso aus wie dein Betrieb.</p>
          <p style={{ marginTop: 18 }}><Link href="/leistungen" className="btn">Leistungen ansehen</Link></p>
        </div>
        <div className="showcase">
          <div className="browser-mock">
            <div className="browser-bar"><span className="browser-dot" /><span className="browser-dot" /><span className="browser-dot" /><span className="browser-url">deine-praxis.de</span></div>
            <div className="browser-body">
              <img src={HERO_IMAGES.PRAXIS} alt="Echte Website einer Praxis — Desktop-Ansicht, hell und modern" />
              <div className="browser-hero"><strong>Dein Betrieb. Deine App. Dein Backend.</strong><span>Gebaut für Praxen, Immobilienbüros, Studios und Reinigungsbetriebe.</span><br /><span className="mini-cta">Mini-Audit buchen</span></div>
            </div>
          </div>
          <div className="showcase-portal">
            <strong>Patientenportal</strong>
            <p>Dein Übungsplan · Woche 2 von 6</p>
            <div className="row"><span>Schulter · 3 × 12</span><b>Erledigt ✓</b></div>
            <div className="row"><span>Nächster Termin · Do, 10:30</span><b>Bestätigt</b></div>
          </div>
          <div className="showcase-phone">
            <img src={HERO_IMAGES.APP} alt="Echte Praxis-App auf dem Handy — Termin buchen in unter 30 Sekunden" />
            <div className="showcase-phone-body"><strong>Termin buchen</strong><span>Physiotherapie · Do, 10:30</span><br /><span className="mini-cta">Bestätigen</span></div>
          </div>
          <div className="showcase-caption"><span>Desktop · Website</span><span>Mobil · PWA, ohne App-Store</span><span>Dashboard · Kalender &amp; Nachrücker</span></div>
        </div>
      </div></div></section>

      <section id="kunden-finden"><div className="container">
        <h2 className="h2">So finden wir deine Kunden.</h2>
        <p className="lead" style={{ marginTop: 10 }}>Eine eigene App allein bringt keine Kunden — sie muss gefunden werden und Anfragen müssen bei dir ankommen. Genau dafür bauen wir Website, Google-Profil und App als ein System.</p>
        <div className="grid3" style={{ marginTop: 20 }}>
          <div><h3>Gefunden werden</h3><p style={{ marginTop: 6, color: "#52525b", fontSize: 14.5, lineHeight: 1.5 }}>Wer in deiner Stadt nach deiner Leistung sucht, findet dich: gepflegtes Google-Profil und eine Website, die aussieht wie dein Betrieb — mit Leistungen, Öffnungszeiten und direktem Weg zur Buchung.</p></div>
          <div><h3>Anfragen kommen digital rein</h3><p style={{ marginTop: 6, color: "#52525b", fontSize: 14.5, lineHeight: 1.5 }}>Buchung, Anfrage und Formulare laufen über deine App und Website direkt in dein Backend — sortiert, mit Status und Ansprechpartner, statt verstreut über Telefon, E-Mail und Zettel.</p></div>
          <div><h3>Kein Kunde geht verloren</h3><p style={{ marginTop: 6, color: "#52525b", fontSize: 14.5, lineHeight: 1.5 }}>Erinnerungen, Nachrücker und Recall laufen automatisch weiter. Und zufriedene Kunden empfehlen dich: Echte Bewertungen werden sichtbar verlinkt — keine erfundenen Sterne, keine gekauften Texte.</p></div>
        </div>
        <p style={{ marginTop: 24 }}><Link href="/mini-audit" className="btn">Kostenlosen Mini-Audit starten</Link></p>
      </div></section>

      <section id="bewertungen"><div className="container" style={{ maxWidth: 1100 }}>
        <h2 className="h2 center">Was Kunden sagen.</h2>
        <p className="lead" style={{ marginTop: 10, textAlign: "center" }}>Noch keine echten Google-Bewertungen — hier stehen Beispiele als Platzhalter, bis echte Bewertungen mit Quelle vorliegen. Keine erfundenen Sterne, kein erfundener Wert, keine erfundenen Namen.</p>
        <div className="reviews">
          {REVIEWS.map((r, i) => (
            <div className="review" key={i}><p style={{ fontSize: 18, letterSpacing: 3, color: "#9aa3b2" }}>☆☆☆☆☆</p><p>{r.x}</p><p style={{ fontSize: 12.5, fontWeight: 600, color: "#0b1220", marginTop: 10 }}>{r.t} · Beispiel · Platzhalter</p></div>
          ))}
        </div>
      </div></section>

      <section><div className="container">
        <h2 className="h2">In drei Schritten<br />zur eigenen App.</h2>
        <div className="steps" style={{ marginTop: 20 }}>
          <div className="step"><div className="step-video"><img src={HERO_IMAGES.PRAXIS} alt="Echte Praxis — Mini-Audit im Video" /><div className="step-play"><span>▶</span></div></div><b>01</b><h3>Kostenloser Mini-Audit</h3><p>Wir zeigen dir schwarz auf weiß, wie viele Anfragen du aktuell verlierst. Ohne Verkaufsdruck.</p></div>
          <div className="step"><div className="step-video"><img src={HERO_IMAGES.APP} alt="Echtes Gespräch — 15 Minuten im Video" /><div className="step-play"><span>▶</span></div></div><b>02</b><h3>15-Minuten-Gespräch</h3><p>Ergebnis besprechen, Festpreis klären, fertig. Kein Termin vor Ort nötig.</p></div>
          <div className="step"><div className="step-video"><img src={HERO_IMAGES.BACKEND} alt="Echter Pilot — live in 6 Wochen im Video" /><div className="step-play"><span>▶</span></div></div><b>03</b><h3>Pilot in 6 Wochen</h3><p>Setup, Website und Buchung live, dann App und Backend. Danach messen wir gemeinsam.</p></div>
        </div>
        <p style={{ marginTop: 24 }}><Link href="/mini-audit" className="btn">Mini-Audit buchen</Link></p>
      </div></section>

      <section><div className="container">
        <h2 className="h2 center">Fragen, die jede Praxis stellt.</h2>
        <div style={{ marginTop: 20, maxWidth: 820, marginLeft: "auto", marginRight: "auto" }}>
          <details className="faq" open style={{ background: "#f5f5f7" }}><summary>Ersetzt das meine Abrechnung oder mein Praxis-System?</summary><p>Nein. Abrechnung und System bleiben. Die App übernimmt nur Anfragen, Buchungen, Formulare, Erinnerungen und Recall.</p></details>
          <details className="faq" style={{ background: "#f5f5f7" }}><summary>Ist das Ganze DSGVO-konform?</summary><p>Ja. Hosting in Deutschland, AV-Vertrag, keine US-Tracker. Gesundheitsdaten werden nach Art. 9 DSGVO besonders geschützt.</p></details>
          <details className="faq" style={{ background: "#f5f5f7" }}><summary>Müssen meine Patienten eine App installieren?</summary><p>Nein. Das Portal ist eine PWA: Link öffnen, fertig — installierbar, aber ohne App-Store und ohne Konto-Zwang.</p></details>
          <details className="faq" style={{ background: "#f5f5f7" }}><summary>Ist die Online-Buchung barrierefrei (BFSG)?</summary><p>Die Buchung wird barrierearm nach BFSG / WCAG 2.1 AA umgesetzt.</p></details>
          <details className="faq" style={{ background: "#f5f5f7" }}><summary>Was kostet der Pilot genau?</summary><p>Der Pilot ist kostenlos bzw. stark reduziert. Danach: Betrieb ab 149 € / Monat, Setup 1.490 € einmalig. Details auf der Preis-Seite.</p></details>
        </div>
      </div></section>

      <StickyCta />
    </>
  );
}
