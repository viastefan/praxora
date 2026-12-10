"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { HERO_IMAGES } from "../lib/heroImages";

const STEPS = [
  {
    key: "praxis",
    img: HERO_IMAGES.PRAXIS,
    alt: "Praxis — Inhaberin steuert ihre Praxis in der App",
    eyebrow: "Praxen",
    h1a: "Dein Betrieb.",
    h1b: "Deine App.",
    h1c: "Dein Backend.",
    sub: "Gebaut für Praxen, Immobilienbüros, Studios und Reinigungsbetriebe.",
    stats: [
      { v: "64 %", l: "buchen Termine online" },
      { v: "24 / 7", l: "Buchung — auch nach Feierabend" },
      { v: "6 Wochen", l: "bis zum Pilot" },
    ],
  },
  {
    key: "immobilie",
    img: HERO_IMAGES.APP,
    alt: "Immobilienbüro — Besichtigung wird in der App gebucht",
    eyebrow: "Immobilienbüros",
    h1a: "Dein Immobilienbüro.",
    h1b: "Termine von selbst.",
    h1c: "Ein System.",
    sub: "Besichtigungen, die Interessenten selbst buchen — jede Anfrage landet sortiert in deinem Backend.",
    stats: [
      { v: "64 %", l: "buchen Termine online" },
      { v: "24 / 7", l: "Besichtigung buchbar, auch abends" },
      { v: "6 Wochen", l: "bis zum Pilot" },
    ],
  },
  {
    key: "massage",
    img: HERO_IMAGES.BACKEND,
    alt: "Massage-Studio — Kalender und Nachrücker im Dashboard",
    eyebrow: "Massage & Wellness",
    h1a: "Dein Studio.",
    h1b: "Voll, ganz ruhig.",
    h1c: "Ein System.",
    sub: "Behandlungen und Gutscheine online buchen, Stammkunden automatisch erinnern — kein Termin bleibt leer.",
    stats: [
      { v: "64 %", l: "buchen Termine online" },
      { v: "24 / 7", l: "Buchung — auch nach Feierabend" },
      { v: "6 Wochen", l: "bis zum Pilot" },
    ],
  },
  {
    key: "reinigung",
    img: HERO_IMAGES.BACKEND,
    alt: "Gebäudereinigung — Objekte, Teams und Einsätze im Dashboard",
    eyebrow: "Gebäudereinigung",
    h1a: "Dein Reinigungsbetrieb.",
    h1b: "Anfragen digital.",
    h1c: "Ein System.",
    sub: "Anfragen online annehmen, Objekte und Einsätze in einem Backend planen — Rückmeldungen landen sortiert bei dir.",
    stats: [
      { v: "24 / 7", l: "Anfragen — auch nach Feierabend" },
      { v: "1 System", l: "Objekte, Teams & Einsätze" },
      { v: "6 Wochen", l: "bis zum Pilot" },
    ],
  },
];

const GLASS_ITEMS = [
  { tag: "Live-Projekt", title: "kassin-energieberatung.de", text: "Website live — jetzt Anfragen sichtbar machen.", img: HERO_IMAGES.PRAXIS },
  { tag: "Pilotplätze", title: "Berlin · Wien · Zürich", text: "Pilotplätze für Praxen, Immobilienbüros, Studios und Reinigungsbetriebe.", img: HERO_IMAGES.APP },
  { tag: "Neue Branche", title: "Gebäudereinigung", text: "Anfragen sortiert. Touren voll. Verträge im Blick.", img: HERO_IMAGES.BACKEND },
  { tag: "Aus dem Blog", title: "PWA statt App-Store", text: "Warum Patienten keinen Download brauchen.", img: HERO_IMAGES.BACKEND },
];

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-label="Google">
      <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.2 3.7-8.6z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-6-2.2-7-5.1l-3.9 3C3.1 21.3 7.2 24 12 24z" />
      <path fill="#FBBC05" d="M5 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3l-3.9-3C.4 8.2 0 10 0 12s.4 3.8 1.1 5.3l3.9-3z" />
      <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.2 0 3.1 2.7 1.1 6.7l3.9 3c1-2.9 3.8-5 7-5z" />
    </svg>
  );
}

export default function Hero() {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [glassIdx, setGlassIdx] = useState(0);
  const [glassPaused, setGlassPaused] = useState(false);
  const [moreHover, setMoreHover] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Sky / stars by time of day: night = dense stars, day = few.
  const hour = new Date().getHours();
  const isNight = hour < 6 || hour >= 19;
  const isDusk = (hour >= 17 && hour < 19) || (hour >= 6 && hour < 8);
  const starCount = isNight ? 90 : isDusk ? 55 : 28;
  const stars = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        left: ((i * 37.7 + 11) % 100).toFixed(2),
        top: ((i * 53.3 + 7) % 62).toFixed(2),
        size: (i % 3) + 1,
        delay: ((i * 0.37) % 4).toFixed(2),
        opacity: 0.35 + ((i * 13) % 10) / 16,
      })),
    []
  );

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setProgress(p);
      setStep(p < 0.27 ? 0 : p < 0.52 ? 1 : p < 0.77 ? 2 : 3);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-advance the glass card and, when the hero is on screen and the
  // visitor is not scrolling, gently cycle the steps too.
  useEffect(() => {
    if (glassPaused) return;
    const t = setInterval(() => setGlassIdx((i) => (i + 1) % GLASS_ITEMS.length), 5000);
    return () => clearInterval(t);
  }, [glassPaused]);

  const s = STEPS[step];
  const glass = GLASS_ITEMS[glassIdx];
  // Melt: only at the very end of the scroll the hero fades to white / dark.
  const melt = Math.max(0, (progress - 0.82) / 0.18);
  const veil = Math.max(0, (progress - 0.8) / 0.2);

  return (
    <div ref={wrapRef} className="hero-wrap">
      <div className="hero-sticky">
        {/* Crossfading "video" layers: real Praxio imagery, slow Ken Burns zoom */}
        <div className="hero-media" aria-hidden="true">
          {STEPS.map((st, i) => (
            <img
              key={st.key}
              src={st.img}
              alt=""
              className={i === step ? "hero-img active" : "hero-img"}
              draggable={false}
            />
          ))}
          <div className="hero-tint" />
          <div className="hero-stars">
            {stars.slice(0, starCount).map((st, i) => (
              <span
                key={i}
                className="star"
                style={{ left: `${st.left}%`, top: `${st.top}%`, width: st.size, height: st.size, opacity: st.opacity, animationDelay: `${st.delay}s` }}
              />
            ))}
          </div>
          <div className="hero-veil" style={{ opacity: veil }} />
        </div>

        <div className="container hero-inner">
          <div className="hero-copy">
            <h1 key={`h-${step}`}>
              {s.h1a}
              <br />
              {s.h1b}
              <br />
              <span>{s.h1c}</span>
            </h1>
            <p className="hero-sub" key={`s-${step}`}>{s.sub}</p>
            <div className="hero-ctas">
              <Link href="/mini-audit" className="btn light hero-cta">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5V3h6v1.5" /><path d="M9 10h6M9 14h4" /></svg>
                Mini-Audit buchen
              </Link>
              <Link
                href="#branchen"
                className={moreHover ? "more-link circle" : "more-link"}
                onMouseEnter={() => setMoreHover(true)}
                onMouseLeave={() => setMoreHover(false)}
                onFocus={() => setMoreHover(true)}
                onBlur={() => setMoreHover(false)}
              >
                {moreHover ? "↓" : "Mehr erfahren →"}
              </Link>
            </div>
            <p className="hero-note">Kostenlos &amp; unverbindlich · Antwort innerhalb von 1 Werktag</p>
            <Link href="#bewertungen" className="google-strip" aria-label="Google Bewertungen — Platzhalter, noch keine echten Bewertungen">
              <GoogleG />
              <span className="g-stars" aria-hidden="true">☆☆☆☆☆</span>
              <span>Google Bewertungen · Beispiel, noch keine echten Bewertungen</span>
            </Link>
          </div>

          <div className="hero-stats" key={`st-${step}`}>
            {s.stats.map((st) => (
              <div key={st.v + st.l}><b>{st.v}</b><span>{st.l}</span></div>
            ))}
          </div>

          {/* Real Liquid Glass: blur only — no background, no border, no shadow, edges fade out */}
          <div className="hero-glass" key={`g-${glassIdx}`}>
            <img src={glass.img} alt="" />
            <div className="hero-glass-text">
              <span className="hero-glass-tag">{glass.tag}</span>
              <strong>{glass.title}</strong>
              <p>{glass.text}</p>
            </div>
            <button
              type="button"
              className="glass-stop"
              aria-label={glassPaused ? "Weiter" : "Anhalten"}
              onClick={() => setGlassPaused((p) => !p)}
            >
              {glassPaused ? "▶" : "❚❚"}
            </button>
          </div>

          <div className="hero-dots" role="tablist" aria-label="Branche wählen">
            {STEPS.map((st, i) => (
              <button
                key={st.key}
                type="button"
                role="tab"
                aria-selected={i === step}
                className={i === step ? "hero-dot active" : "hero-dot"}
                onClick={() => {
                  const el = wrapRef.current;
                  if (!el) return;
                  const total = el.offsetHeight - window.innerHeight;
                  window.scrollTo({ top: el.offsetTop + total * [0.05, 0.37, 0.68, 0.95][i], behavior: "smooth" });
                }}
              >
                {st.eyebrow}
              </button>
            ))}
          </div>
        </div>

        <div className="hero-melt" style={{ opacity: melt }} />
      </div>
    </div>
  );
}
