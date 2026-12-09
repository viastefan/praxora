"use client";
import { useState } from "react";
import Link from "next/link";
import { HERO_IMAGES } from "../lib/heroImages";

const TABS = [
  {
    key: "buchen",
    label: "Buchen",
    h3: "Deine Kunden buchen direkt in deiner App.",
    text: "Leistung wählen, freie Zeit antippen, fertig — kein Konto, kein Anruf.",
    tags: ["In 30 Sekunden", "Ohne App-Store", "Ohne Konto-Zwang"],
    device: { title: "Termin buchen", rows: [["Einzelbehandlung · 45 Min", "10:30"], ["Folgetermin · 30 Min", "11:30"], ["Ersttermin · 60 Min", "14:00"]] },
    img: HERO_IMAGES.APP,
  },
  {
    key: "erinnern",
    label: "Erinnern",
    h3: "Erinnerungen kommen von allein — und Termine werden wahrgenommen.",
    text: "24 h und 2 h vorher, per Nachricht. Bestätigen oder verschieben in einem Tipp.",
    tags: ["24 h & 2 h vorher", "Bestätigen per Tipp", "Weniger No-Shows"],
    device: { title: "Erinnerung", rows: [["Morgen, 10:30 · Einzelbehandlung", "Bestätigt"], ["Übermorgen, 09:00 · Nachsorge", "Offen"], ["Freitag, 15:00 · Ersttermin", "Bestätigt"]] },
    img: HERO_IMAGES.BACKEND,
  },
  {
    key: "nachruecken",
    label: "Nachrücken",
    h3: "Sagt jemand ab, rückt der Nächste nach — kein Termin bleibt leer.",
    text: "Die Warteliste wird automatisch informiert und der freie Slot sofort neu vergeben.",
    tags: ["Warteliste automatisch", "Freier Slot neu vergeben", "Recall inklusive"],
    device: { title: "Warteliste", rows: [["Freier Slot · Do, 10:30", "Vergeben"], ["Nächster auf der Liste", "Informiert"], ["Recall · 3 Kunden", "Offen"]] },
    img: HERO_IMAGES.PRAXIS,
  },
];

export default function BookSection() {
  const [active, setActive] = useState(0);
  const t = TABS[active];
  return (
    <section id="buchen" className="book-section">
      <div className="container book-wide">
        <div className="book-circles" role="tablist" aria-label="Buchen, Erinnern oder Nachrücken">
          {TABS.map((tab, i) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={i === active ? "book-circle active" : "book-circle"}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="book-orbit" aria-hidden="true" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="book-panel" key={t.key}>
          <div className="book-text">
            <h3>{t.h3}</h3>
            <p>{t.text}</p>
            <div className="book-tags">
              {t.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="book-actions">
              <Link href="/mini-audit" className="btn">Mini-Audit buchen</Link>
              <Link href="/leistungen" className="btn ghost">Ablauf ansehen</Link>
            </div>
          </div>
          <div className="book-devices">
            <div className="macbook">
              <div className="macbook-screen">
                <img src={t.img} alt={t.device.title} />
                <div className="macbook-overlay">
                  <strong>{t.device.title}</strong>
                  {t.device.rows.map(([a, b]) => (
                    <div key={a} className="macbook-row"><span>{a}</span><b>{b}</b></div>
                  ))}
                </div>
              </div>
              <div className="macbook-base" />
            </div>
            <div className="book-phone">
              <strong>{t.label}</strong>
              <p>{t.device.rows[0][0]}</p>
              <b className="book-phone-time">{t.device.rows[0][1]}</b>
            </div>
          </div>
        </div>
        <p className="book-demo">Demo-Vorschau — so sieht dein Betrieb nach außen aus.</p>
      </div>
    </section>
  );
}
