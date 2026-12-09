"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  clearAccount,
  ensureProjectForLead,
  loadAccount,
  loadLeads,
  loadProjects,
  saveAccount,
  saveProjects,
  type Account,
  type Project,
} from "../../lib/leads";

export default function Konto() {
  const [account, setAccount] = useState<Account | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editNotes, setEditNotes] = useState<Record<string, string>>({});
  const [editStatus, setEditStatus] = useState<Record<string, Project["status"]>>({});

  useEffect(() => {
    setAccount(loadAccount());
    // Projekte aus den Anfragen in diesem Browser ableiten.
    loadLeads().forEach((l) => ensureProjectForLead(l));
    setProjects(loadProjects());
  }, []);

  function createAccount(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email)) return;
    const acc: Account = { name: name.trim(), email: email.trim(), createdAt: new Date().toISOString() };
    saveAccount(acc);
    setAccount(acc);
  }

  function updateProject(p: Project) {
    const next = loadProjects().map((x) =>
      x.id === p.id
        ? { ...x, status: editStatus[p.id] || x.status, notes: editNotes[p.id] ?? x.notes, updatedAt: new Date().toISOString() }
        : x,
    );
    saveProjects(next);
    setProjects(next);
  }

  if (!account) {
    return (
      <section><div className="container" style={{ maxWidth: 640 }}>
        <p className="eyebrow">Kundenkonto</p>
        <h1 style={{ fontSize: 44, marginTop: 10 }}>Konto erstellen.</h1>
        <p className="lead" style={{ marginTop: 12 }}>Erstelle dein Konto — danach findest du dein Projekt hier aufgelistet und kannst es bearbeiten.</p>
        <form className="card" style={{ marginTop: 32 }} onSubmit={createAccount}>
          <div className="field"><label htmlFor="acc-name">Name</label><input id="acc-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Dein Name" required /></div>
          <div className="field"><label htmlFor="acc-email">E-Mail</label><input id="acc-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@praxis.de" required /></div>
          <button className="btn" type="submit">Konto erstellen</button>
          <p style={{ fontSize: 13, color: "#5b6472", marginTop: 12 }}>Demo-Hinweis: In dieser statischen Version wird das Konto nur lokal in deinem Browser angelegt — kein Server, kein Passwort im Netz.</p>
        </form>
        <p style={{ marginTop: 20 }}><Link href="/mini-audit" style={{ color: "#2563eb", fontWeight: 600 }}>Noch keine Anfrage gestellt? Mini-Audit starten →</Link></p>
      </div></section>
    );
  }

  return (
    <section><div className="container">
      <p className="eyebrow">Kundenkonto</p>
      <h1 style={{ fontSize: 44, marginTop: 10 }}>Hallo, {account.name}.</h1>
      <p className="lead" style={{ marginTop: 12 }}>{account.email} · Konto seit {new Date(account.createdAt).toLocaleDateString("de-DE")}</p>
      <p style={{ marginTop: 16 }}><button className="btn ghost" type="button" onClick={() => { clearAccount(); setAccount(null); }}>Abmelden</button></p>

      <h2 style={{ fontSize: 28, marginTop: 48 }}>Deine Projekte</h2>
      {projects.length === 0 && (
        <div className="card" style={{ marginTop: 20 }}>
          <h3>Noch kein Projekt hier.</h3>
          <p>Stell eine Mini-Audit-Anfrage — dein Projekt erscheint dann automatisch in dieser Liste.</p>
          <p style={{ marginTop: 16 }}><Link href="/mini-audit" className="btn">Mini-Audit buchen</Link></p>
        </div>
      )}
      <div className="grid3" style={{ marginTop: 20 }}>
        {projects.map((p) => (
          <div key={p.id} className="card">
            <span className="pill">{p.status}</span>
            <h3>{p.title}</h3>
            <p>{p.branch} · {p.ownerName}</p>
            <div className="field" style={{ marginTop: 14 }}>
              <label>Status</label>
              <select value={editStatus[p.id] || p.status} onChange={(e) => setEditStatus({ ...editStatus, [p.id]: e.target.value as Project["status"] })}>
                {(["Anfrage", "Mini-Audit", "Pilot", "Live", "Pausiert"] as const).map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Notizen / Projekt bearbeiten</label>
              <textarea rows={3} value={editNotes[p.id] ?? p.notes} onChange={(e) => setEditNotes({ ...editNotes, [p.id]: e.target.value })} />
            </div>
            <button className="btn" type="button" onClick={() => updateProject(p)}>Projekt speichern</button>
          </div>
        ))}
      </div>
    </div></section>
  );
}
