"use client";
import { useState } from "react";
import Link from "next/link";
import {
  APPOINTMENT_SUGGESTIONS,
  buildReplyEmail,
  captureLeadSource,
  ensureProjectForLead,
  PROBLEM_SUGGESTIONS,
  saveLead,
  updateLead,
  type Branch,
  type Lead,
} from "../lib/leads";
import { deliverLead, leadEndpointConfigured } from "../lib/leadDelivery";

const BRANCHES: Branch[] = ["Praxis", "Immobilienbüro", "Massage & Wellness", "Gebäudereinigung"];
const STEPS = ["Branche", "Name", "Betrieb", "E-Mail", "Telefon", "Problem", "Wunschtermin"];

export default function MiniAuditForm({ branch = "" }: { branch?: string }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    branch: (branch as Branch) || ("" as Branch | ""),
    name: "",
    business: "",
    email: "",
    phone: "",
    problem: "",
    preferredAppointment: "",
  });
  const [done, setDone] = useState<Lead | null>(null);
  const [sending, setSending] = useState(false);

  const set = (patch: Partial<typeof data>) => setData((d) => ({ ...d, ...patch }));
  const canNext =
    step === 0 ? !!data.branch
    : step === 1 ? data.name.trim().length > 1
    : step === 2 ? data.business.trim().length > 1
    : step === 3 ? /^\S+@\S+\.\S+$/.test(data.email)
    : step === 4 ? true
    : step === 5 ? data.problem.trim().length > 2
    : data.preferredAppointment.trim().length > 2;

  async function submit() {
    const lead: Lead = {
      id: `lead-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
      branch: data.branch,
      name: data.name.trim(),
      business: data.business.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      problem: data.problem.trim(),
      preferredAppointment: data.preferredAppointment.trim(),
      status: "Neu",
      replyEmail: "",
      source: captureLeadSource(),
      deliveryStatus: "lokal",
    };
    lead.replyEmail = buildReplyEmail(lead);
    // Erst lokal sichern — der Lead geht nie verloren, auch wenn die
    // Übermittlung an den Endpoint danach fehlschlägt.
    saveLead(lead);
    ensureProjectForLead(lead);
    setDone(lead);
    if (leadEndpointConfigured()) {
      setSending(true);
      const result = await deliverLead(lead);
      const patch: Partial<Lead> =
        result.status === "gesendet"
          ? { deliveryStatus: "gesendet", deliveryAt: result.at, deliveryError: "" }
          : { deliveryStatus: "fehler", deliveryAt: result.at, deliveryError: result.error || "Übermittlung fehlgeschlagen." };
      const next = updateLead(lead.id, patch);
      setDone(next.find((l) => l.id === lead.id) || { ...lead, ...patch });
      setSending(false);
    }
  }

  if (done) {
    const endpointReady = leadEndpointConfigured();
    return (
      <div>
        <div className="card">
          <span className="pill">Anfrage gespeichert — danke!</span>
          <h3 style={{ marginTop: 12 }}>Deine individuelle Antwort ist als Entwurf fertig.</h3>
          <p style={{ marginTop: 8 }}>
            Wir haben aus deinen Angaben eine Antwort-Mail erstellt — mit deiner Branche, deinem Problem,
            deinem Wunschtermin ({done.preferredAppointment}), den nächsten Schritten und den Preisen im Überblick.
            Den Entwurf siehst du unten.
          </p>
          {sending && (
            <p style={{ marginTop: 8 }}>Deine Anfrage wird gerade an uns übermittelt …</p>
          )}
          {!sending && done.deliveryStatus === "gesendet" && (
            <p style={{ marginTop: 8 }}>
              Deine Anfrage ist bei uns eingegangen. Wir melden uns zu deinem Wunschtermin
              ({done.preferredAppointment}) bei dir.
            </p>
          )}
          {!sending && done.deliveryStatus === "fehler" && (
            <p style={{ marginTop: 8 }}>
              <b>Wichtiger Hinweis:</b> Die Übermittlung an uns hat gerade nicht geklappt. Deine Angaben sind in
              diesem Browser gespeichert, erreichen uns so aber nicht. Schreib uns bitte kurz direkt an{" "}
              <b>hallo@praxio-dach.de</b> — dann geht nichts verloren.
            </p>
          )}
          {!sending && done.deliveryStatus !== "gesendet" && done.deliveryStatus !== "fehler" && !endpointReady && (
            <p style={{ marginTop: 8 }}>
              <b>Wichtiger Hinweis:</b> Diese Website übermittelt Anfragen noch nicht automatisch an uns — deine
              Angaben werden nur in diesem Browser gespeichert. Wenn du sicher gehen willst, schreib uns bitte
              zusätzlich kurz an <b>hallo@praxio-dach.de</b>.
            </p>
          )}
          <div style={{ marginTop: 20, background: "#f5f5f7", borderRadius: 16, padding: 18, whiteSpace: "pre-wrap", fontSize: 14, lineHeight: 1.6 }}>
            {done.replyEmail}
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
            <Link href="/konto" className="btn">Konto erstellen &amp; Projekt ansehen</Link>
            <Link href="/preise" className="btn ghost">Preise ansehen</Link>
          </div>
          <p style={{ fontSize: 13, color: "#5b6472", marginTop: 14 }}>
            Mit einem Konto findest du dein Projekt „{done.business}“ aufgelistet und kannst es bearbeiten.
          </p>
        </div>
      </div>
    );
  }

  const progress = Math.round(((step + 1) / (STEPS.length + 1)) * 100);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#5b6472", marginBottom: 8 }}>
        <span>Schritt {step + 1} von {STEPS.length + 1} · {STEPS[step] || "Zusammenfassung"}</span>
        <span>{progress} %</span>
      </div>
      <div style={{ height: 6, background: "#eef1f6", borderRadius: 999, overflow: "hidden", marginBottom: 28 }}>
        <div style={{ width: `${progress}%`, height: "100%", background: "#2563eb", borderRadius: 999, transition: "width .3s" }} />
      </div>

      {step === 0 && (
        <div>
          <h3 style={{ fontSize: 26 }}>In welcher Branche bist du?</h3>
          <div className="grid3" style={{ marginTop: 20, gridTemplateColumns: "repeat(2, 1fr)" }}>
            {BRANCHES.map((b) => (
              <button key={b} type="button" onClick={() => set({ branch: b })}
                style={{ textAlign: "left", cursor: "pointer", borderRadius: 20, padding: 20, border: data.branch === b ? "2px solid #2563eb" : "1px solid #e6e9f0", background: data.branch === b ? "#eef4ff" : "#fff", font: "inherit", fontWeight: 600 }}>
                {b}
              </button>
            ))}
          </div>
        </div>
      )}
      {step === 1 && (
        <div className="field"><label htmlFor="name">Wie heißt du?</label>
          <input id="name" autoFocus value={data.name} onChange={(e) => set({ name: e.target.value })} placeholder="Dein Name" />
        </div>
      )}
      {step === 2 && (
        <div className="field"><label htmlFor="business">Wie heißt dein Betrieb?</label>
          <input id="business" autoFocus value={data.business} onChange={(e) => set({ business: e.target.value })} placeholder="z. B. Physiotherapie Thiele" />
        </div>
      )}
      {step === 3 && (
        <div className="field"><label htmlFor="email">An welche E-Mail schicken wir deine Antwort?</label>
          <input id="email" type="email" autoFocus value={data.email} onChange={(e) => set({ email: e.target.value })} placeholder="name@praxis.de" />
        </div>
      )}
      {step === 4 && (
        <div className="field"><label htmlFor="phone">Telefon <span style={{ fontWeight: 400, color: "#5b6472" }}>(optional)</span></label>
          <input id="phone" autoFocus value={data.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="Für Rückfragen, wenn du magst" />
        </div>
      )}
      {step === 5 && (
        <div>
          <label>Was ist dein größtes Problem heute?</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
            {(PROBLEM_SUGGESTIONS[data.branch] || []).map((s) => (
              <button key={s} type="button" onClick={() => set({ problem: s })}
                style={{ cursor: "pointer", borderRadius: 999, padding: "9px 14px", border: data.problem === s ? "2px solid #2563eb" : "1px solid #e6e9f0", background: data.problem === s ? "#eef4ff" : "#fff", font: "inherit", fontSize: 14 }}>{s}</button>
            ))}
          </div>
          <textarea rows={3} style={{ marginTop: 14 }} value={data.problem} onChange={(e) => set({ problem: e.target.value })} placeholder="Oder schreib es in eigenen Worten …" />
        </div>
      )}
      {step === 6 && (
        <div>
          <label>Wann passt dir das Mini-Audit-Gespräch?</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
            {APPOINTMENT_SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => set({ preferredAppointment: s })}
                style={{ cursor: "pointer", borderRadius: 999, padding: "9px 14px", border: data.preferredAppointment === s ? "2px solid #2563eb" : "1px solid #e6e9f0", background: data.preferredAppointment === s ? "#eef4ff" : "#fff", font: "inherit", fontSize: 14 }}>{s}</button>
            ))}
          </div>
          <input style={{ marginTop: 14 }} value={data.preferredAppointment} onChange={(e) => set({ preferredAppointment: e.target.value })} placeholder="Oder genauer Wunschtermin …" />
        </div>
      )}
      {step === 7 && (
        <div>
          <h3 style={{ fontSize: 26 }}>Passt das so?</h3>
          <div className="card" style={{ marginTop: 16 }}>
            {([["Branche", data.branch], ["Name", data.name], ["Betrieb", data.business], ["E-Mail", data.email], ["Telefon", data.phone || "—"], ["Größtes Problem", data.problem], ["Wunschtermin", data.preferredAppointment]] as const).map(([k, v]) => (
              <p key={k} style={{ padding: "8px 0", borderBottom: "1px solid #eef1f6" }}><b>{k}:</b> {v}</p>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
        {step > 0 && <button type="button" className="btn ghost" onClick={() => setStep(step - 1)}>Zurück</button>}
        {step < 7 && <button type="button" className="btn" disabled={!canNext} onClick={() => setStep(step + 1)} style={{ opacity: canNext ? 1 : 0.5 }}>
          {step === 4 ? "Weiter" : "Weiter"}
        </button>}
        {step === 7 && <button type="button" className="btn" disabled={sending} onClick={submit} style={{ opacity: sending ? 0.5 : 1 }}>{sending ? "Wird übermittelt …" : "Anfrage absenden"}</button>}
        {step === 4 && <button type="button" className="btn ghost" onClick={() => { set({ phone: "" }); setStep(5); }}>Überspringen</button>}
      </div>
      <p style={{ fontSize: 13, color: "#5b6472", marginTop: 14 }}>Kein Verkaufsdruck. Deine Daten werden nur zur Beantwortung deiner Anfrage genutzt.{leadEndpointConfigured() ? "" : " Hinweis: In dieser Version werden Anfragen zusätzlich lokal in deinem Browser gespeichert."}</p>
    </div>
  );
}
