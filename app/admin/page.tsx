"use client";
import { useEffect, useState } from "react";
import {
  ADMIN_EMAILS,
  loadLeads,
  loadMailSettings,
  saveMailSettings,
  sourceSummary,
  updateLead,
  type Branch,
  type Lead,
} from "../../lib/leads";
import { leadEndpointConfigured } from "../../lib/leadDelivery";

function deliveryLabel(l: Lead): { text: string; isError: boolean } {
  if (l.deliveryStatus === "gesendet") return { text: "Übermittlung: an Endpoint gesendet ✓", isError: false };
  if (l.deliveryStatus === "fehler") return { text: `Übermittlung: FEHLER — ${l.deliveryError || "fehlgeschlagen"} (Lead nur lokal gespeichert)`, isError: true };
  return { text: "Übermittlung: nur lokal gespeichert", isError: false };
}

const BRANCH_FILTERS: (Branch | "Alle")[] = ["Alle", "Praxis", "Immobilienbüro", "Massage & Wellness", "Gebäudereinigung"];

export default function Admin() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selected, setSelected] = useState<Lead | null>(null);
  const [reply, setReply] = useState("");
  const [emails, setEmails] = useState(ADMIN_EMAILS.join(", "));
  const [keySet, setKeySet] = useState(false);
  const [keyInput, setKeyInput] = useState("");
  const [saved, setSaved] = useState("");
  const [branchFilter, setBranchFilter] = useState<Branch | "Alle">("Alle");
  const shownLeads = branchFilter === "Alle" ? leads : leads.filter((l) => l.branch === branchFilter);

  useEffect(() => {
    setLeads(loadLeads());
    const m = loadMailSettings();
    setEmails(m.notifyEmails.join(", "));
    setKeySet(m.resendKeyConfigured);
  }, []);

  function saveMail() {
    const notifyEmails = emails.split(",").map((e) => e.trim()).filter(Boolean);
    saveMailSettings({ notifyEmails, resendKeyConfigured: keySet || !!keyInput.trim() });
    if (keyInput.trim()) setKeyInput("");
    setSaved("Mail-Einstellungen gespeichert. Der Resend-Key liegt nur lokal in diesem Browser — er wird nie in den Code geschrieben.");
  }

  function sendReply() {
    if (!selected || !reply.trim()) return;
    const next = updateLead(selected.id, { replyEmail: reply.trim(), replySentAt: new Date().toISOString(), status: "Beantwortet" });
    setLeads(next);
    setSelected(next.find((l) => l.id === selected.id) || null);
    setReply("");
  }

  return (
    <section><div className="container">
      <h1 className="h1">Posteingang.</h1>
      <p className="lead" style={{ marginTop: 12 }}>Alle Anfragen verwalten, einsehen und beantworten. Hinweis: Dieses Panel speichert in diesem Browser — ob Anfragen dich zusätzlich per Endpoint erreichen, zeigt die Karte „Lead-Strecke" unten.</p>

      <div className="card" style={{ marginTop: 32 }}>
        <h3>Mail-Einstellungen</h3>
        <p style={{ marginTop: 6 }}>Neue Anfragen gehen per E-Mail an:</p>
        <div className="field" style={{ marginTop: 14 }}>
          <label htmlFor="notify">Benachrichtigungs-E-Mails (Komma-getrennt)</label>
          <input id="notify" value={emails} onChange={(e) => setEmails(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="resend">Resend-API-Key {keySet ? "(hinterlegt ✓)" : "(noch nicht hinterlegt)"}</label>
          <input id="resend" type="password" value={keyInput} onChange={(e) => setKeyInput(e.target.value)} placeholder="re_… — nur lokal speichern, nie in den Code" autoComplete="off" />
          <p style={{ fontSize: 13, color: "#5b6472", marginTop: 8 }}>Ohne Key werden Anfragen nur im Panel gespeichert und die individuelle Antwort-E-Mail als Entwurf erzeugt. Mit Key startet der echte Versand über Resend.</p>
        </div>
        <button className="btn" type="button" onClick={saveMail}>Mail-Einstellungen speichern</button>
        {saved && <p style={{ marginTop: 10, color: "#2563eb" }}>{saved}</p>}
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <h3>Lead-Strecke (Mini-Audit)</h3>
        {leadEndpointConfigured() ? (
          <p style={{ marginTop: 6 }}>
            Versand eingerichtet: Neue Mini-Audit-Anfragen werden beim Absenden zusätzlich an den konfigurierten
            Lead-Endpoint übermittelt (Env <code>NEXT_PUBLIC_LEAD_ENDPOINT</code>). Der Übermittlungs-Status steht an
            jeder Anfrage unten; Fehler werden dort ehrlich angezeigt, die Anfrage bleibt dann lokal gespeichert.
          </p>
        ) : (
          <>
            <p style={{ marginTop: 6 }}>
              <b>Versand nicht eingerichtet — Leads nur lokal.</b> Neue Mini-Audit-Anfragen werden derzeit nur in
              diesem Browser gespeichert und <b>nicht</b> an dich übermittelt — wer das Formular auf einem anderen
              Gerät ausfüllt, erreicht dich nicht.
            </p>
            <p style={{ marginTop: 6 }}>
              Zum Anschließen: Lead-Endpoint bereitstellen (nimmt die Anfragen entgegen und versendet per Resend die
              Benachrichtigung + die individuelle Antwort), dessen URL als <code>NEXT_PUBLIC_LEAD_ENDPOINT</code> im
              Vercel-Projekt setzen und neu deployen. Der Resend-Key gehört serverseitig in die Env des Endpoints —
              nie in diese Website. Anleitung: <code>docs/lead-strecke.md</code> im Repo.
            </p>
          </>
        )}
      </div>

      <div style={{ marginTop: 24 }}>
        <h2 className="h2">{leads.length} {leads.length === 1 ? "Anfrage" : "Anfragen"}</h2>
        <div className="field" style={{ marginTop: 14, maxWidth: 320 }}>
          <label htmlFor="branch-filter">Nach Branche filtern</label>
          <select id="branch-filter" value={branchFilter} onChange={(e) => setBranchFilter(e.target.value as Branch | "Alle")}>
            {BRANCH_FILTERS.map((b) => (<option key={b} value={b}>{b === "Alle" ? "Alle Branchen" : b}</option>))}
          </select>
        </div>
        {leads.length === 0 && (
          <p style={{ marginTop: 12, color: "#5b6472" }}>Noch keine Anfragen. Schick dir selbst eine Testanfrage über das Mini-Audit-Formular — sie erscheint dann hier.</p>
        )}
        {leads.length > 0 && shownLeads.length === 0 && (
          <p style={{ marginTop: 12, color: "#5b6472" }}>Keine Anfragen in der Branche „{branchFilter}“.</p>
        )}
        <div className="grid3" style={{ marginTop: 20 }}>
          {shownLeads.map((l) => (
            <div key={l.id} className="card" style={{ cursor: "pointer", border: selected?.id === l.id ? "2px solid #2563eb" : undefined }} onClick={() => { setSelected(l); setReply(l.replyEmail || ""); }}>
              <span className="pill">{l.status}</span>
              <h3>{l.business || l.name}</h3>
              <p>{l.name} · {l.branch}</p>
              <p style={{ marginTop: 8 }}><b>Wunschtermin:</b> {l.preferredAppointment}</p>
              <p><b>Größtes Problem heute:</b> {l.problem}</p>
              <p style={{ fontSize: 13, marginTop: 8 }}>{l.email}{l.phone ? ` · ${l.phone}` : ""}</p>
              <p style={{ fontSize: 13, marginTop: 8 }}><b>Herkunft:</b> {sourceSummary(l.source)}</p>
              <p style={{ fontSize: 13, marginTop: 4, color: deliveryLabel(l).isError ? "#b91c1c" : "#5b6472" }}>{deliveryLabel(l).text}</p>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div className="card" style={{ marginTop: 32 }}>
          <h3>Anfrage: {selected.business || selected.name}</h3>
          <div style={{ marginTop: 10, fontSize: 13, color: "#5b6472", lineHeight: 1.7 }}>
            <p><b style={{ color: "inherit" }}>Herkunft:</b> {sourceSummary(selected.source)}</p>
            {selected.source && (
              <>
                <p>UTM: source={selected.source.utmSource || "—"} · medium={selected.source.utmMedium || "—"} · campaign={selected.source.utmCampaign || "—"} · content={selected.source.utmContent || "—"}</p>
                <p>Referrer: {selected.source.referrer || "—"} · Einstiegsseite: {selected.source.landingPage || "—"} · Erfasst: {new Date(selected.source.capturedAt).toLocaleString("de-DE")}</p>
              </>
            )}
            <p style={{ color: deliveryLabel(selected).isError ? "#b91c1c" : undefined }}>
              {deliveryLabel(selected).text}
              {selected.deliveryAt ? ` (${new Date(selected.deliveryAt).toLocaleString("de-DE")})` : ""}
            </p>
          </div>
          <p style={{ marginTop: 12, whiteSpace: "pre-wrap", fontSize: 14, lineHeight: 1.6, background: "#f5f5f7", borderRadius: 14, padding: 16 }}>
            {selected.replyEmail || "Noch keine individuelle Antwort erstellt."}
          </p>
          <div className="field" style={{ marginTop: 16 }}>
            <label htmlFor="reply">Antworten / E-Mail bearbeiten</label>
            <textarea id="reply" rows={8} value={reply} onChange={(e) => setReply(e.target.value)} />
          </div>
          <button className="btn" type="button" onClick={sendReply}>Antwort speichern &amp; als beantwortet markieren</button>
          <p style={{ fontSize: 13, color: "#5b6472", marginTop: 10 }}>Demo: Der Versand erfolgt erst mit hinterlegtem Resend-Key. Die Antwort bleibt auf der Karte gespeichert.</p>
        </div>
      )}
    </div></section>
  );
}
