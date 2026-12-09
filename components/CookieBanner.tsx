"use client";
import { useEffect, useState } from "react";
export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { try { if (!localStorage.getItem("praxio-cookies")) setShow(true); } catch { setShow(true); } }, []);
  if (!show) return null;
  const choose = (v: string) => { try { localStorage.setItem("praxio-cookies", v); } catch {} setShow(false); };
  return (
    <div className="cookie" role="dialog" aria-label="Cookie-Hinweis">
      <strong>Wir schätzen deine Privatsphäre</strong>
      <p style={{ fontSize: 14, color: "#5b6472", marginTop: 6 }}>Cookies nur für Betrieb und — mit deiner Zustimmung — anonyme Statistik. Keine US-Tracker.</p>
      <div className="row">
        <button className="primary" onClick={() => choose("all")}>Alle akzeptieren</button>
        <button onClick={() => choose("necessary")}>Nur notwendige</button>
        <button onClick={() => choose("declined")}>Alle ablehnen</button>
      </div>
    </div>
  );
}
