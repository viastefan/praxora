import Link from "next/link";
export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footgrid">
          <div>
            <h4>Praxio</h4>
            <p>Praxio entwickelt individuelle Apps, Backends und Terminbuchung für Praxen, Immobilienbüros sowie Massage- und Wellness-Studios in Deutschland, Österreich und der Schweiz.</p>
            <p style={{ marginTop: 14 }}>Alle Beispiel-Websites auf dieser Seite sind als DEMO gekennzeichnete Entwürfe. Statistiken stammen aus der Nachfrage-Analyse, Dezember 2026.</p>
          </div>
          <div><h4>Leistungen</h4><Link href="/leistungen">Kunden-App</Link><Link href="/leistungen">Backend &amp; Kalender</Link><Link href="/leistungen">Terminbuchung</Link><Link href="/leistungen">Website &amp; SEO</Link></div>
          <div><h4>Branchen</h4><Link href="/branchen">Physiotherapie</Link><Link href="/branchen">Zahnarztpraxen</Link><Link href="/branchen">Hausarztpraxen</Link><Link href="/branchen">Immobilienbüros</Link><Link href="/branchen">Massage &amp; Wellness</Link></div>
          <div><h4>Service</h4><Link href="/mini-audit">Mini-Audit anfragen</Link><Link href="/konto">Kundenkonto &amp; Projekte</Link><Link href="/admin">Admin-Panel (Posteingang)</Link><Link href="/preise">Preise</Link><Link href="/blog">Blog</Link><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link><Link href="/agb">AGB</Link></div>
        </div>
        <div style={{ borderTop: "1px solid #e6e9f0", marginTop: 40, paddingTop: 22 }}>
          <strong style={{ color: "#0b1220" }}>Fragen zu einem Projekt?</strong>
          <p style={{ marginTop: 8 }}>Anfragen laufen über das Mini-Audit-Formular und werden innerhalb von 1 Werktag beantwortet. Persönlicher Kontakt: hallo@praxio-dach.de — bitte prüfe vor der Veröffentlichung, ob diese Adresse frei ist. Praxio — Websites, Apps und Backends für Praxen und Immobilien in Deutschland, Österreich und der Schweiz. Wir bauen keine Standard-Software, sondern die App und das Backend, die genau zu deiner Branche passen: Buchung ohne Anruf, Rezept-Upload, Anamnese, Erinnerungen, Recall und Nachrücker. Hosting in Deutschland, DSGVO-konform, ohne US-Tracker.</p>
          <p style={{ marginTop: 12 }}>© 2026 Praxio. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}
