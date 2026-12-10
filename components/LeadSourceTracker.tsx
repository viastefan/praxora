"use client";
import { useEffect } from "react";
import { captureLeadSource } from "../lib/leads";

// Erfasst beim ersten Seitenaufruf der Session die Lead-Herkunft
// (UTM-Parameter, Referrer, Einstiegsseite), damit sie beim Absenden des
// Mini-Audits noch vorliegt — auch wenn der Besucher zwischendurch auf
// andere Seiten weiterklickt. Rendert nichts.
export default function LeadSourceTracker() {
  useEffect(() => {
    captureLeadSource();
  }, []);
  return null;
}
