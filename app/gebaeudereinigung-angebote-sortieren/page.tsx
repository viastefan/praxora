import type { Metadata } from "next";
import GeoQuestionPage from "../../components/GeoQuestionPage";

export const metadata: Metadata = {
  title: "Reinigungs-Anfragen automatisch sortieren | Praxio",
  description: "Anfrage-Formular statt verpasster Anrufe: Anfragen für Reinigungsaufträge landen sortiert im Backend — mit Status. Kostenloser Mini-Audit.",
};

export default function AngeboteSortieren() {
  return (
    <GeoQuestionPage
      question="Wie sortiere ich Anfragen für Reinigungsaufträge automatisch?"
      answer="Mit einem Anfrage-Formular statt verpasster Anrufe: Der Auftraggeber gibt Objekt, Fläche und Intervall an, und die Anfrage landet sortiert im Backend — mit Status, statt als chaotische Mail."
      steps={[
        { t: "Anfrage-Formular", d: "Objektart (Büro, Praxis, Treppenhaus, Glas, Bau), Fläche, Intervall, Wunschtermin und Kontakt — alles in einem Formular, in unter einer Minute ausgefüllt." },
        { t: "Sortiert im Backend", d: "Jede Anfrage bekommt einen Status: neu, in Prüfung, Angebot geschickt, beauftragt, abgelehnt. Du siehst auf einen Blick, wer was will und was noch offen ist." },
        { t: "Angebot als PDF", d: "Aus dem Backend geht das Angebot als PDF raus — mit den Leistungen und Preisen, die du selbst einträgst. Keine erfundenen Preise, keine Vorlage mit fremden Zahlen." },
        { t: "Nichts geht verloren", d: "Keine Anfrage bleibt in einer Mailbox liegen, keine wird zweimal nachgefragt. Du antwortest, wenn es dir passt — die Anfrage wartet auf dich." },
      ]}
    />
  );
}
