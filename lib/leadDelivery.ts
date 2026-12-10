// Versand-Adapter für Mini-Audit-Leads (Lead-Strecke, siehe
// docs/lead-strecke.md).
//
// Die Praxio-Website ist ein statischer Export ohne Server. Ist zur
// Build-Zeit die Env-Variable NEXT_PUBLIC_LEAD_ENDPOINT gesetzt, geht jeder
// neue Lead zusätzlich per POST an diesen Endpoint (z. B. eine
// Serverless-Funktion, die per Resend die Benachrichtigung an Praxio und
// die individuelle Antwort an den Betrieb versendet). Ohne Endpoint bleibt
// es beim lokalen Stand — der Admin zeigt das ehrlich an („Versand nicht
// eingerichtet — Leads nur lokal").
//
// Kein API-Key steht je in diesem Code: Der Resend-Key gehört serverseitig
// in die Env des Endpoints und wird dort von Stefan eingetragen.
import type { Lead } from "./leads";

export function leadEndpoint(): string {
  return (process.env.NEXT_PUBLIC_LEAD_ENDPOINT || "").trim();
}

export function leadEndpointConfigured(): boolean {
  return leadEndpoint().length > 0;
}

export interface LeadDeliveryResult {
  status: "gesendet" | "fehler" | "nicht-eingerichtet";
  at: string;
  error?: string;
}

// Sendet den Lead an den Endpoint. Fehler werden nie verschluckt: Bei
// HTTP-Fehler oder nicht erreichbarem Endpoint kommt status "fehler" mit
// Grund zurück — der Aufrufer speichert das am Lead, der Lead selbst bleibt
// in jedem Fall zuerst lokal gespeichert (kein stiller Verlust).
export async function deliverLead(lead: Lead): Promise<LeadDeliveryResult> {
  const at = new Date().toISOString();
  const url = leadEndpoint();
  if (!url) return { status: "nicht-eingerichtet", at };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "mini-audit-lead", lead }),
    });
    if (!res.ok) {
      return { status: "fehler", at, error: `Endpoint antwortete mit HTTP ${res.status}.` };
    }
    return { status: "gesendet", at };
  } catch {
    return { status: "fehler", at, error: "Endpoint nicht erreichbar (Netzwerkfehler)." };
  }
}
