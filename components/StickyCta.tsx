"use client";
import Link from "next/link";
import { useState } from "react";

export default function StickyCta() {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div className="sticky-cta">
      <span>Mini-Audit — kostenlos &amp; unverbindlich</span>
      <Link href="/mini-audit" className="btn">Buchen</Link>
      <button type="button" className="dismiss" aria-label="Schließen" onClick={() => setShow(false)}>×</button>
    </div>
  );
}
