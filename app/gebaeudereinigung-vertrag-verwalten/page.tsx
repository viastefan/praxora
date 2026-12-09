import type { Metadata } from "next";
import GeoQuestionPage from "../../components/GeoQuestionPage";

export const metadata: Metadata = {
  title: "Reinigungsverträge digital verwalten | Praxio",
  description: "Verträge im Backend: Objekt, Leistung, Intervall, Laufzeit. Übersicht, was läuft, was endet und was verlängert werden muss. Kostenloser Mini-Audit.",
};

export default function VertragVerwalten() {
  return (
    <GeoQuestionPage
      question="Wie verwalte ich Reinigungsverträge digital?"
      answer="Mit den Verträgen im Backend: Objekt, Leistung, Intervall und Laufzeit stehen zu jedem Vertrag an einem Ort — und du siehst, was läuft, was bald endet und was verlängert werden muss."
      steps={[
        { t: "Verträge im Backend", d: "Jeder Vertrag hat Objekt, Leistung, Intervall und Laufzeit — und den Preis, den du selbst einträgst. Keine erfundenen Durchschnittspreise." },
        { t: "Übersicht, was läuft", d: "Du siehst auf einen Blick, welche Verträge laufen, welche bald enden und welche verlängert werden müssen." },
        { t: "Stammkunden-Erinnerung", d: "Die nächste Grundreinigung wird automatisch angeboten — „Nächste Grundreinigung fällig?“ — ohne dass du anrufen musst." },
        { t: "Anfragen dazu sortiert", d: "Neue Anfragen zu bestehenden Objekten landen beim richtigen Vertrag — nicht als verpasster Anruf, sondern sortiert im Backend." },
      ]}
    />
  );
}
