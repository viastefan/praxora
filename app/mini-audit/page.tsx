import MiniAuditForm from "../../components/MiniAuditForm";
export default function MiniAudit() {
  return (<section><div className="container" style={{ maxWidth: 720 }}>
    <h1 className="h1">Kostenloser Mini-Audit.<br />In 24 Stunden.</h1>
    <p className="lead" style={{ marginTop: 10 }}>Wo gehen deine Anfragen verloren? Wir schauen uns Website, Google-Profil und Buchung an — und schicken dir eine kurze Übersicht mit drei sofort umsetzbaren Fixes.</p>
    <div style={{ marginTop: 28 }}><MiniAuditForm /></div>
  </div></section>);
}
