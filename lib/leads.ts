// Shared lead / project store for the static Praxio export.
// Everything is client-side localStorage (DEMO): there is no server in the
// static export, so leads, replies, mail settings and accounts live only in
// this browser. Real e-mail sending needs the Resend key entered in the
// admin panel; until then the site generates the individual reply e-mail as
// a preview and stores it with the lead. No keys are ever hardcoded here.

export type Branch = "Praxis" | "Immobilienbüro" | "Massage & Wellness" | "Gebäudereinigung";

export interface Lead {
  id: string;
  createdAt: string;
  branch: Branch | "";
  name: string;
  business: string;
  email: string;
  phone: string;
  problem: string;
  preferredAppointment: string;
  status: "Neu" | "Beantwortet" | "Im Gespräch" | "Pilot" | "Abgeschlossen";
  replyEmail?: string;
  replySentAt?: string;
}

export interface Project {
  id: string;
  leadId: string;
  title: string;
  branch: Branch | "";
  ownerName: string;
  ownerEmail: string;
  status: "Anfrage" | "Mini-Audit" | "Pilot" | "Live" | "Pausiert";
  notes: string;
  updatedAt: string;
}

export interface Account {
  name: string;
  email: string;
  createdAt: string;
  // Profilfoto als Data-URL (klein, max. 256 px), nur lokal im Browser gespeichert.
  avatarUrl?: string;
}

export const ADMIN_EMAILS = [
  "stefan.dierenberger@viawen.com",
  "diernbergerstefan8@gmail.com",
];

const LEADS_KEY = "praxio.leads.v1";
const PROJECTS_KEY = "praxio.projects.v1";
const ACCOUNT_KEY = "praxio.account.v1";
const MAIL_KEY = "praxio.mail.v1";

export function loadLeads(): Lead[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(LEADS_KEY) || "[]") as Lead[];
  } catch {
    return [];
  }
}

export function saveLead(lead: Lead): Lead[] {
  const leads = [lead, ...loadLeads()];
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  return leads;
}

export function updateLead(id: string, patch: Partial<Lead>): Lead[] {
  const leads = loadLeads().map((l) => (l.id === id ? { ...l, ...patch } : l));
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  return leads;
}

export function loadProjects(): Project[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(PROJECTS_KEY) || "[]") as Project[];
  } catch {
    return [];
  }
}

export function saveProjects(projects: Project[]) {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function projectFromLead(lead: Lead): Project {
  return {
    id: `projekt-${lead.id}`,
    leadId: lead.id,
    title: lead.business || lead.name,
    branch: lead.branch,
    ownerName: lead.name,
    ownerEmail: lead.email,
    status: "Anfrage",
    notes: lead.problem ? `Größtes Problem: ${lead.problem}` : "",
    updatedAt: new Date().toISOString(),
  };
}

export function ensureProjectForLead(lead: Lead) {
  const projects = loadProjects();
  if (projects.some((p) => p.leadId === lead.id)) return projects;
  const next = [projectFromLead(lead), ...projects];
  saveProjects(next);
  return next;
}

export function loadAccount(): Account | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ACCOUNT_KEY);
    return raw ? (JSON.parse(raw) as Account) : null;
  } catch {
    return null;
  }
}

export function saveAccount(account: Account) {
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
}

export function clearAccount() {
  localStorage.removeItem(ACCOUNT_KEY);
}

export interface MailSettings {
  notifyEmails: string[];
  resendKeyConfigured: boolean;
}

export function loadMailSettings(): MailSettings {
  if (typeof window === "undefined")
    return { notifyEmails: ADMIN_EMAILS, resendKeyConfigured: false };
  try {
    const raw = localStorage.getItem(MAIL_KEY);
    if (!raw) return { notifyEmails: ADMIN_EMAILS, resendKeyConfigured: false };
    return JSON.parse(raw) as MailSettings;
  } catch {
    return { notifyEmails: ADMIN_EMAILS, resendKeyConfigured: false };
  }
}

export function saveMailSettings(s: MailSettings) {
  localStorage.setItem(MAIL_KEY, JSON.stringify(s));
}

export const PROBLEM_SUGGESTIONS: Record<string, string[]> = {
  Praxis: [
    "Leere Termine nach Absagen",
    "Telefon klingelt während der Behandlung",
    "Patienten buchen nicht online",
    "Rezepte und Anamnese nur auf Papier",
  ],
  "Immobilienbüro": [
    "Besichtigungen nur per Telefon",
    "Anfragen gehen unter",
    "Termine doppelt vergeben",
    "Keine Übersicht über Interessenten",
  ],
  "Massage & Wellness": [
    "Leere Termine nach Absagen",
    "Buchungen nur per Telefon",
    "Gutscheine nur vor Ort",
    "Stammkunden werden nicht erinnert",
  ],
  "Gebäudereinigung": [
    "Anrufe verpasst, während das Team vor Ort ist",
    "Anfrage für einen neuen Vertrag geht verloren",
    "Lücke im Tourenplan bleibt leer",
    "Angebote und Verträge nur in Excel",
  ],
};

export const APPOINTMENT_SUGGESTIONS = [
  "Diese Woche, vormittags",
  "Diese Woche, nachmittags",
  "Nächste Woche",
  "Donnerstag ab 10 Uhr",
];

export function buildReplyEmail(lead: Lead): string {
  const greeting = lead.name ? `Hallo ${lead.name}` : "Hallo";
  return `${greeting},

danke für deine Anfrage zum kostenlosen Mini-Audit — hier ist deine individuelle Übersicht für ${lead.business || "deinen Betrieb"} (${lead.branch || "deine Branche"}).

Was du uns geschrieben hast
• Dein größtes Problem heute: ${lead.problem || "—"}
• Dein Wunschtermin für das Gespräch: ${lead.preferredAppointment || "—"}

Was im Mini-Audit passiert
1. Wir schauen uns deine Website, dein Google-Profil und deinen Buchungsweg an.
2. Du bekommst innerhalb von 1 Werktag eine kurze Übersicht mit drei sofort umsetzbaren Fixes.
3. In einem 15-Minuten-Gespräch besprechen wir das Ergebnis und klären den Festpreis — ohne Verkaufsdruck, kein Termin vor Ort nötig.

Was das danach kostet (Festpreis pro Standort)
• Pilot: 0 € Setup, 0 € während der Pilotphase
• Betrieb: 1.490 € Setup einmalig, 149 € / Monat
• Betrieb Plus: 2.490 € Setup einmalig, 199 € / Monat

Nächster Schritt
Antworte einfach auf diese E-Mail oder erstelle unten dein Konto: Dort findest du dein Projekt „${lead.business || lead.name}" aufgelistet und kannst es bearbeiten, den Stand verfolgen und uns Nachrichten hinterlassen.

Viele Grüße
Stefan Dierenberger · Praxio DACH
${ADMIN_EMAILS.join(" · ")}`;
}
