import MiniAuditForm from "../../components/MiniAuditForm";
export default function MiniAudit() {
  return (<section><div className="container" style={{ maxWidth: 720 }}>
    <h1 style={{ fontSize: 36, lineHeight: 1.1, letterSpacing: "-.04em", fontWeight: 600 }}>Kostenloser Mini-Audit.<br />In 24 Stunden.</h1>
    <p className="lead" style={{ marginTop: 14 }}>Wo verlieren deine Patienten? Wir schauen uns Website, Google-Profil und Buchung an — und schicken dir eine kurze Übersicht mit drei sofort umsetzbaren Fixes.</p>
    <div style={{ marginTop: 36 }}><MiniAuditForm /></div>
  </div></section>);
}
