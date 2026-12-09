import type { Metadata } from "next";
import GeoQuestionPage from "../../components/GeoQuestionPage";

export const metadata: Metadata = {
  title: "Mehr Aufträge für Gebäudereinigung | Praxio",
  description: "Sichtbar bei Google, Anfrage-Formular, Probereinigung buchbar. So kommen mehr Aufträge für deine Reinigungsfirma. Kostenloser Mini-Audit.",
};

export default function MehrAuftraege() {
  return (
    <GeoQuestionPage
      question="Wie bekomme ich als Gebäudereinigung mehr Aufträge?"
      answer="Indem Auftraggeber dich finden, wenn sie suchen — und ihre Anfrage ankommt, statt als verpasster Anruf verloren zu gehen. Deine Website muss bei Google sichtbar sein, und das Anfrage-Formular muss in unter einer Minute ausgefüllt sein."
      steps={[
        { t: "Sichtbar werden", d: "Deine Website ist da, wo Auftraggeber suchen: bei Google, in der KI-Antwort, auf dem Handy — mit klaren Leistungen wie Unterhaltsreinigung, Glasreinigung, Grundreinigung und Bauendreinigung." },
        { t: "Anfrage statt Anruf", d: "Auftraggeber fragen online an: Objektart, Fläche, Intervall, Wunschtermin. Kein Anruf nötig, während dein Team vor Ort ist — die Anfrage wartet auf dich." },
        { t: "Probereinigung als Einstieg", d: "Eine Probereinigung lässt sich direkt online anfragen und buchen. Der Auftraggeber lernt deine Arbeit kennen, ohne erst telefonieren zu müssen." },
        { t: "Anfragen sortiert", d: "Jede Anfrage landet sortiert im Backend — neu, in Prüfung, Angebot geschickt, beauftragt. Nichts geht verloren, nichts muss zweimal nachgefragt werden." },
      ]}
    />
  );
}
