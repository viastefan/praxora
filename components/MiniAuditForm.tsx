"use client";
import { useState } from "react";
export default function MiniAuditForm({ branch = "" }: { branch?: string }) {
  const [sent, setSent] = useState(false);
  if (sent) return <div className="card"><h3>Danke — Anfrage angekommen.</h3><p>Wir melden uns innerhalb von 1 Werktag mit deinem kostenlosen Mini-Audit.</p></div>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div className="field"><label htmlFor="name">Name</label><input id="name" required placeholder="Dein Name" /></div>
      <div className="field"><label htmlFor="email">E-Mail</label><input id="email" type="email" required placeholder="name@praxis.de" /></div>
      <div className="field"><label htmlFor="branch">Branche</label><select id="branch" defaultValue={branch}><option value="">Bitte wählen</option><option>Praxis</option><option>Immobilienbüro</option><option>Massage &amp; Wellness</option></select></div>
      <div className="field"><label htmlFor="msg">Wo verlierst du gerade Anfragen?</label><textarea id="msg" rows={4} placeholder="z. B. Telefon klingelt während der Behandlung …" /></div>
      <button className="btn" type="submit">Kostenlosen Mini-Audit anfragen</button>
      <p style={{ fontSize: 13, color: "#5b6472", marginTop: 12 }}>Kein Verkaufsdruck. Deine Daten werden nur zur Beantwortung deiner Anfrage genutzt.</p>
    </form>
  );
}
