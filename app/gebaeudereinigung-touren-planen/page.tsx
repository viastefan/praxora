import type { Metadata } from "next";
import GeoQuestionPage from "../../components/GeoQuestionPage";

export const metadata: Metadata = {
  title: "Reinigungstouren planen ohne leere Lücken | Praxio",
  description: "Tourenplan im Dashboard: Team, Objekt, Zeit, Intervall. Freie Lücken werden sichtbar und mit Zusatzauftrag oder Probereinigung gefüllt. Kostenloser Mini-Audit.",
};

export default function TourenPlanen() {
  return (
    <GeoQuestionPage
      question="Wie plane ich Reinigungstouren, ohne dass Lücken leer bleiben?"
      answer="Mit einem Tourenplan im Dashboard: Team, Objekt, Zeit und Intervall stehen an einem Ort — und eine freie Lücke ist sichtbar, statt erst am Abend aufzufallen. Dann kann sie ein Zusatzauftrag oder eine Probereinigung füllen."
      steps={[
        { t: "Tourenplan im Dashboard", d: "Jede Tour steht im Plan: welches Team, welches Objekt, welche Zeit, welches Intervall. Kein Zettel, keine Excel-Liste, die nur einer kennt." },
        { t: "Freie Lücke wird sichtbar", d: "Fällt ein Objekt aus oder wird ein Vertrag beendet, ist die Lücke im Plan sofort zu sehen — nicht erst, wenn das Team schon unterwegs ist." },
        { t: "Lücke füllen", d: "Ein Zusatzauftrag oder eine Probereinigung kann die freie Lücke füllen. Der Auftraggeber fragt online an, die Tour ist wieder voll." },
        { t: "Erinnerung raus", d: "Team und Auftraggeber bekommen vor dem Termin eine Erinnerung — ohne dass du anrufen musst." },
      ]}
    />
  );
}
