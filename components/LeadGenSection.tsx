import Link from "next/link";

// Lead-Gen-Sektion „So finden wir deine Kunden" — fertiger Text aus dem
// Marketing-Plan V2 (Abschnitt 1). Keine Zahlen, keine Versprechen, keine
// erfundenen Kunden. Varianten je Nische aus Plan-Tabelle 1.5.

export type LeadGenBranch = "praxis" | "immobilien" | "massage" | "reinigung";

export const LEAD_GEN_BRANCH_NAMES: Record<LeadGenBranch, string> = {
  praxis: "Praxis / Physio",
  immobilien: "Immobilien",
  massage: "Massage / Studio",
  reinigung: "Gebäudereinigung",
};

const STEPS = [
  {
    n: "01",
    title: "Sichtbar werden",
    sub: "Website + Google",
    text: "Deine Kunden suchen online — nach einer Praxis, einem Immobilienbüro, einem Studio in ihrer Nähe. Deine Website muss da sein, wo sie suchen: bei Google, in der KI-Antwort, auf dem Handy. Wir bauen sie so, dass sie gefunden wird und sofort klar macht, was du anbietest und wie man bei dir bucht.",
    points: [
      "Website, die auf Google und in KI-Antworten gefunden wird",
      "Klar, was du anbietest — in einem Satz, ohne Fachjargon",
      "Auf dem Handy genauso gut wie am Desktop",
    ],
  },
  {
    n: "02",
    title: "Anfragen sortiert",
    sub: "Formular + Backend",
    text: "Jede Anfrage landet bei dir — aber nicht als chaotische Mail, sondern sortiert im Backend. Du siehst auf einen Blick, wer was will, wann es passt und was noch offen ist. Nichts geht verloren, nichts muss zweimal nachgefragt werden.",
    points: [
      "Anfrage-Formular statt verpasster Anrufe",
      "Alle Anfragen sortiert im Backend, mit Status",
      "Du antwortest, wenn es dir passt — die Anfrage wartet auf dich",
    ],
  },
  {
    n: "03",
    title: "Buchen ohne Anruf",
    sub: "PWA statt App-Store",
    text: "Deine Kunden buchen direkt online — ohne Download, ohne App-Store, ohne Konto-Zwang. Sie tippen auf deine Website, wählen eine freie Zeit und sind fertig. Die Buchung ist in unter einer Minute gemacht, und du musst keinen Anruf annehmen.",
    points: [
      "Online-Buchung direkt auf der Website (PWA, kein Download)",
      "Freie Zeiten sichtbar, Buchung in unter einer Minute",
      "Rezept-Upload und digitale Anamnese bei Praxen, Besichtigungsbuchung bei Immobilien",
    ],
  },
  {
    n: "04",
    title: "Kein Termin bleibt leer",
    sub: "Erinnerung + Nachrücken",
    text: "Ein abgesagter Termin muss kein leerer Termin sein. Deine Kunden bekommen automatisch eine Erinnerung — und wenn jemand absagt, rückt der Nächste nach. Der Slot füllt sich von allein, und du merkst es erst, wenn der Kalender schon wieder voll ist.",
    points: [
      "Automatische Erinnerungen, ohne dass du anrufen musst",
      "Nachrücken: Freie Slots werden automatisch angeboten",
      "Serientermine, Recall und Stammkunden-Erinnerung",
    ],
  },
];

export const LEAD_GEN_VARIANTS: Record<LeadGenBranch, string[]> = {
  praxis: [
    "Patienten finden deine Praxis bei Google und buchen online",
    "Anfragen, Rezepte und Anamnese sortiert im Backend",
    "Patient bucht, verschiebt und sagt ab — online",
    "Erinnerung raus, abgesagter Slot rückt nach",
  ],
  immobilien: [
    "Interessenten finden dein Büro und buchen Besichtigungen",
    "Besichtigungs-Anfragen sortiert im Backend",
    "Interessent bucht seine Besichtigung selbst",
    "Abgesagte Besichtigung wird neu vergeben",
  ],
  massage: [
    "Kunden finden dein Studio und buchen Behandlungen",
    "Buchungen und Gutscheine sortiert im Backend",
    "Kunde bucht Behandlung und Gutschein online",
    "Freier Slot wird an Stammkunden angeboten",
  ],
  reinigung: [
    "Auftraggeber finden deinen Betrieb und fragen Reinigung an",
    "Anfragen, Objekte und Verträge sortiert im Backend",
    "Auftraggeber fragt Angebot an und bucht Probereinigung",
    "Freie Tour-Lücke wird mit Zusatzauftrag gefüllt",
  ],
};

const STEP_TITLES = ["Sichtbar werden", "Anfragen sortiert", "Buchen ohne Anruf", "Kein Termin bleibt leer"];

// Kompakte Variante: ein Satz pro Schritt, für eine einzelne Nische.
export function LeadGenVariant({ branch }: { branch: LeadGenBranch }) {
  const lines = LEAD_GEN_VARIANTS[branch];
  return (
    <div>
      {lines.map((line, i) => (
        <p key={i} style={{ padding: "8px 0", borderBottom: "1px solid #eef1f6", fontSize: 14.5, lineHeight: 1.5 }}>
          <b>{STEP_TITLES[i]}:</b> {line}
        </p>
      ))}
    </div>
  );
}

export default function LeadGenSection() {
  return (
    <section id="kunden-finden">
      <div className="container">
        <p className="lead" style={{ maxWidth: 760 }}>
          Deine Kunden suchen online. Sie rufen an, wenn niemand rangehen kann — oder sie buchen direkt.
          Praxio baut dir die Website, die App und das Backend, damit Anfragen ankommen, sortiert werden und
          Termine gebucht werden — auch dann, wenn du gerade arbeitest.
        </p>
        <h2 className="h2" style={{ marginTop: 16 }}>So finden wir deine Kunden</h2>
        <p className="lead" style={{ marginTop: 10, maxWidth: 760 }}>
          Die meisten Betriebe verlieren Anfragen nicht, weil sie schlecht sind — sondern weil niemand ans
          Telefon kann, wenn es klingelt. Wir bauen dir ein System, das Anfragen annimmt, sortiert und in
          gebuchte Termine verwandelt, ohne dass du ständig erreichbar sein musst.
        </p>
        <div className="lead-steps" style={{ marginTop: 24 }}>
          {STEPS.map((s) => (
            <div className="lead-step" key={s.n}>
              <b>{s.n}</b>
              <h3>{s.title}</h3>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#5b6472", marginTop: 2 }}>{s.sub}</p>
              <p style={{ marginTop: 8 }}>{s.text}</p>
              <ul style={{ margin: "12px 0 0", paddingLeft: 18, color: "#52525b", fontSize: 14, lineHeight: 1.55 }}>
                {s.points.map((p) => (
                  <li key={p} style={{ margin: "4px 0" }}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28 }}>
          <h3 style={{ fontSize: 20 }}>So sieht das in deinem Betrieb aus?</h3>
          <p className="lead" style={{ marginTop: 8, maxWidth: 720 }}>
            Im kostenlosen Mini-Audit schauen wir uns an, wo deine Anfragen heute verloren gehen — und was
            sich in 15 Minuten klären lässt. Kein Verkaufsdruck, keine Verpflichtung.
          </p>
          <p style={{ marginTop: 18, display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
            <Link href="/mini-audit" className="btn">Kostenloses Mini-Audit buchen</Link>
            <Link href="/leistungen" className="text-link">Mehr erfahren</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
