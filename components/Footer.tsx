"use client";
import Link from "next/link";
import { useState } from "react";
export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    try { localStorage.setItem("praxio-newsletter", email); } catch {}
    setDone(true);
  };
  return (
    <footer>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 40, paddingBottom: 28, borderBottom: "1px solid rgba(255,255,255,.12)" }}>
          <div>
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, color: "#fff", margin: 0 }}>
              <img src="/logo.svg" alt="Praxio Logo" width={30} height={30} style={{ filter: "brightness(0) invert(1)" }} />
              <strong style={{ fontSize: 18, letterSpacing: "-.02em" }}>Praxio</strong>
              <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: ".08em", border: "1px solid rgba(255,255,255,.6)", borderRadius: 999, padding: "2px 7px" }}>DACH</span>
            </Link>
            <p style={{ marginTop: 14, maxWidth: 480, lineHeight: 1.45 }}>Praxio entwickelt individuelle Apps, Backends und Terminbuchung für Praxen, Immobilienbüros, Massage- und Wellness-Studios sowie Gebäudereinigung in Deutschland, Österreich und der Schweiz.</p>
          </div>
          <div>
            <h4 style={{ color: "#fff" }}>Newsletter — einmal im Monat, kurz &amp; ruhig.</h4>
            <p style={{ marginTop: 6 }}>Was Praxen wirklich bringt: Buchung, Erinnerungen, Nachrücken. Keine Werbung, jederzeit abmeldbar.</p>
            {done ? (
              <p style={{ marginTop: 12, color: "#fff", fontWeight: 600 }}>Danke — du bist dabei. Bitte bestätige deine E-Mail, sobald sie ankommt.</p>
            ) : (
              <form onSubmit={subscribe} style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="deine@email.de" aria-label="E-Mail für den Newsletter" style={{ marginTop: 0, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.25)", color: "#fff" }} />
                <button type="submit" className="btn" style={{ background: "#fff", color: "#0b1220", flex: "none" }}>Abonnieren</button>
              </form>
            )}
          </div>
        </div>
        <div className="footgrid" style={{ marginTop: 28 }}>
          <div>
            <h4>Leistungen</h4><Link href="/leistungen">Kunden-App</Link><Link href="/leistungen">Backend &amp; Kalender</Link><Link href="/leistungen">Terminbuchung</Link><Link href="/leistungen">Website &amp; SEO</Link>
          </div>
          <div>
            <h4>Branchen</h4><Link href="/branchen">Physiotherapie</Link><Link href="/branchen">Zahnarztpraxen</Link><Link href="/branchen">Hausarztpraxen</Link><Link href="/branchen">Immobilienbüros</Link><Link href="/branchen">Massage &amp; Wellness</Link><Link href="/gebaeudereinigung-website-app">Gebäudereinigung</Link>
          </div>
          <div>
            <h4>Service</h4><Link href="/mini-audit">Mini-Audit anfragen</Link><Link href="/konto">Kundenkonto &amp; Projekte</Link><Link href="/admin">Admin-Panel (Posteingang)</Link><Link href="/preise">Preise</Link><Link href="/blog">Blog</Link>
          </div>
          <div>
            <h4>Rechtliches</h4><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link><Link href="/agb">AGB</Link>
            <p style={{ marginTop: 14 }}>Alle Beispiel-Websites sind als DEMO gekennzeichnete Entwürfe. Statistiken aus der Nachfrage-Analyse, Dezember 2026.</p>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.12)", marginTop: 32, paddingTop: 22 }}>
          <strong style={{ color: "#fff" }}>Fragen zu einem Projekt?</strong>
          <p style={{ marginTop: 8, lineHeight: 1.45 }}>Anfragen laufen über das Mini-Audit-Formular und werden innerhalb von 1 Werktag beantwortet. Persönlicher Kontakt: hallo@praxio-dach.de — bitte prüfe vor der Veröffentlichung, ob diese Adresse frei ist. Wir bauen keine Standard-Software, sondern die App und das Backend, die genau zu deiner Branche passen: Buchung ohne Anruf, Rezept-Upload, Anamnese, Erinnerungen, Recall und Nachrücker — für Reinigungsbetriebe: Anfragen, Aufträge, Touren und Verträge. Hosting in Deutschland, DSGVO-konform, ohne US-Tracker.</p>
          <p style={{ marginTop: 12 }}>© 2026 Praxio. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}
