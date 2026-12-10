// GEO-/Antwort-Seiten (Entwurf, Branch): Nischen- und Frage-Seiten zuerst,
// danach lokale Seiten. Inhalte sind bewusst ehrlich gehalten: keine
// erfundenen Kunden, Zahlen oder Standorte — Preise sind die echten
// Praxio-Preise (Pilot 0 €, Setup 1.490 €, Betrieb ab 149 €/Monat).

export interface GeoBlock { h: string; p: string }
export interface GeoFaq { q: string; a: string }
export interface GeoPage {
  slug: string;
  kind: "nische" | "lokal";
  title: string;        // H1
  metaTitle: string;    // <title>
  description: string;  // Meta-Description + direkte Antwort unter der H1
  blocks: GeoBlock[];
  faq: GeoFaq[];
  cta: string;          // Button-Text zum Mini-Audit
}

const PREIS_FAQ: GeoFaq = {
  q: "Was kostet das bei Praxio?",
  a: "Der Einstieg ist ein kostenloser Mini-Audit. Der Pilot kostet 0 € Setup und 0 € während der Pilotphase. Danach: 1.490 € Setup einmalig und Betrieb ab 149 € im Monat — Festpreis pro Standort, keine versteckten Posten.",
};
const ABLAUF_FAQ: GeoFaq = {
  q: "Wie läuft der Start?",
  a: "Kostenloser Mini-Audit, dann ein 15-Minuten-Gespräch mit Festpreis, dann der Pilot — Setup, Website und Buchung sind in der Regel in 6 Wochen live, danach folgen App und Backend.",
};
const DSGVO_FAQ: GeoFaq = {
  q: "Ist das DSGVO-konform?",
  a: "Ja. Hosting in Deutschland, AV-Vertrag, keine US-Tracker. Personenbezogene Daten werden nur für Buchung, Erinnerung und Verwaltung verarbeitet.",
};

export const GEO_PAGES: GeoPage[] = [
  // ---------- 10 Nischen-/Frage-Seiten ----------
  {
    slug: "eigene-app-physiotherapie-praxis",
    kind: "nische",
    title: "Eigene App für die Physiotherapie-Praxis: Was bringt sie wirklich?",
    metaTitle: "Eigene App für Physiotherapie-Praxen — Praxio",
    description: "Eine eigene Praxis-App bündelt Terminbuchung, Rezept-Upload und Anamnese in deinem Branding. Patienten buchen selbst, dein Team sieht Kalender, Warteliste und Recall in einem Backend — statt Telefon, Zettel und drei getrennten Tools.",
    blocks: [
      { h: "Buchung ohne Anruf", p: "Patienten wählen Leistung und freie Zeit selbst — auch abends und am Wochenende. Serientermine und Folgetermine lassen sich direkt mitbuchen, Bestätigung und Erinnerung laufen automatisch." },
      { h: "Rezept und Anamnese digital", p: "Rezepte werden per Foto hochgeladen, die Anamnese vor dem ersten Termin ausgefüllt. Dein Team startet die Behandlung vorbereitet, statt Formulare am Empfang zu sortieren." },
      { h: "Kalender, Warteliste, Recall", p: "Sagt jemand ab, rückt die Warteliste automatisch nach. Recall erinnert Patienten an fällige Folgetermine — kein Slot bleibt leer, nur weil niemand angerufen hat." },
    ],
    faq: [
      { q: "Ersetzt die App mein Praxis-System oder die Abrechnung?", a: "Nein. Abrechnung und Praxis-System bleiben. Die App übernimmt nur Anfragen, Buchungen, Formulare, Erinnerungen und Recall." },
      { q: "Müssen Patienten eine App installieren?", a: "Nein. Das Portal ist eine PWA: Link öffnen, Termin wählen, fertig — installierbar, aber ohne App-Store und ohne Konto-Zwang." },
      PREIS_FAQ,
    ],
    cta: "Mini-Audit für meine Praxis starten",
  },
  {
    slug: "online-terminbuchung-praxis",
    kind: "nische",
    title: "Online-Terminbuchung für Praxen: So funktioniert sie ohne Telefon",
    metaTitle: "Online-Terminbuchung für Praxen — Praxio",
    description: "Online-Terminbuchung heißt: Patienten sehen freie Zeiten in Echtzeit, buchen selbst und bekommen Bestätigung und Erinnerung automatisch. Die Praxis behält die Kontrolle über Kalender, Puffer und Serientermine — im eigenen Backend statt auf einer fremden Plattform.",
    blocks: [
      { h: "Freie Zeiten statt Rückruflisten", p: "Der Kalender zeigt nur echte freie Slots. Wer bucht, ist sofort eingetragen — keine Doppelvergabe, keine Rückrufe, keine Zettel am Empfang." },
      { h: "Erinnerungen, die ankommen", p: "24 Stunden und 2 Stunden vor dem Termin kommt eine Nachricht. Bestätigen oder Verschieben geht mit einem Tipp — das senkt No-Shows, ohne dass jemand hinterhertelefoniert." },
      { h: "Im eigenen Branding", p: "Die Buchung sieht aus wie deine Praxis: dein Logo, deine Farben, deine Domain. Patienten bleiben bei dir, statt auf einem Portal mit Werbung der Konkurrenz zu landen." },
    ],
    faq: [
      { q: "Ist die Online-Buchung barrierefrei (BFSG)?", a: "Die Buchung wird barrierearm nach BFSG / WCAG 2.1 AA umgesetzt." },
      DSGVO_FAQ,
      ABLAUF_FAQ,
    ],
    cta: "Mini-Audit zur Online-Buchung starten",
  },
  {
    slug: "no-shows-vermeiden-praxis",
    kind: "nische",
    title: "No-Shows vermeiden: Erinnerungen, Warteliste und Nachrücker",
    metaTitle: "No-Shows vermeiden in der Praxis — Praxio",
    description: "Ein leerer Termin kostet Umsatz und Planung. No-Shows lassen sich nicht auf null bringen, aber deutlich senken: mit rechtzeitigen Erinnerungen, einfacher Verschiebung und einer Warteliste, die freie Slots automatisch neu vergibt.",
    blocks: [
      { h: "Erinnern, bevor es vergessen wird", p: "Die meisten No-Shows sind keine Absicht, sondern Vergessen. Zwei Erinnerungen (24 h und 2 h vorher) mit Bestätigen- oder Verschieben-Button holen den Termin zurück in den Kopf — und in den Kalender." },
      { h: "Absagen werden zu Chancen", p: "Wer früh absagt, gibt den Slot frei. Die Warteliste wird automatisch informiert, der erste Zusagende rückt nach. Aus Leerlauf wird ein vergebener Termin." },
      { h: "Recall für Folgetermine", p: "Nach einer Behandlungsserie meldet sich das System zum richtigen Zeitpunkt wieder — Patienten müssen nicht selbst daran denken, dein Team nicht hinterhertelefonieren." },
    ],
    faq: [
      { q: "Brauche ich dafür eine eigene App?", a: "Erinnerungen und Warteliste laufen im Praxio-Backend; Patienten nutzen ein Portal im Browser (PWA), ganz ohne App-Store und Konto-Zwang." },
      { q: "Was, wenn Patienten keine Nachrichten wollen?", a: "Erinnerungen sind Teil der Terminverwaltung und lassen sich je Patient anpassen. Versand und Inhalte klären wir im Mini-Audit." },
      PREIS_FAQ,
    ],
    cta: "Mini-Audit gegen No-Shows starten",
  },
  {
    slug: "eigene-app-immobilienbuero",
    kind: "nische",
    title: "Eigene App für Immobilienbüros: Besichtigungen selbst buchen lassen",
    metaTitle: "Eigene App für Immobilienbüros — Praxio",
    description: "Ein eigenes System für Immobilienbüros lässt Interessenten Besichtigungen selbst buchen und sortiert jede Anfrage in dein Backend — mit Status, Termin und Ansprechpartner. Kein Interessent geht mehr in einem überfüllten Postfach unter.",
    blocks: [
      { h: "Besichtigungen ohne Telefon-Pingpong", p: "Interessenten sehen freie Besichtigungszeiten je Objekt und buchen selbst. Bestätigung und Erinnerung laufen automatisch, dein Team sieht alle Termine in einer Übersicht." },
      { h: "Jede Anfrage sortiert", p: "Statt E-Mails, Portal-Nachrichten und Anrufen an drei Orten landet alles in einem Backend: Wer fragt was zu welchem Objekt, in welchem Status, mit welchem nächsten Schritt." },
      { h: "Dein Auftritt, nicht der des Portals", p: "Die Buchung läuft unter deiner Marke und Domain. Interessenten erleben dein Büro — nicht eine Plattform, die daneben die Konkurrenz bewirbt." },
    ],
    faq: [
      { q: "Ersetzt das die großen Immobilienportale?", a: "Nein — Portale bringen Reichweite. Praxio sorgt dafür, dass die Anfragen von dort bei dir sortiert ankommen und Besichtigungen ohne Hin und Her gebucht werden." },
      { q: "Kann ich mehrere Objekte und Makler abbilden?", a: "Ja. Objekte, Zeiten und Ansprechpartner werden je Standort gepflegt; der Festpreis gilt pro Standort." },
      PREIS_FAQ,
    ],
    cta: "Mini-Audit für mein Büro starten",
  },
  {
    slug: "besichtigung-online-buchen",
    kind: "nische",
    title: "Besichtigung online buchen: Wie Interessenten selbst ihren Termin wählen",
    metaTitle: "Besichtigung online buchen — Praxio",
    description: "Besichtigungen online zu buchen heißt: Das Objekt zeigt freie Zeiten, Interessenten wählen selbst, Bestätigung und Erinnerung laufen automatisch. Das Büro spart die Termin-Abstimmung per Telefon und E-Mail und behält alle Anfragen im Blick.",
    blocks: [
      { h: "Freie Zeiten je Objekt", p: "Jedes Objekt hat eigene Besichtigungsfenster. Interessenten buchen nur, was wirklich frei ist — Doppeltermine und Leerfahrten entfallen." },
      { h: "Alle Daten vor dem Termin", p: "Name, Kontakt und Fragen zum Objekt stehen vor der Besichtigung im Backend. Dein Team bereitet sich vor, statt vor Ort erst alles zu erfragen." },
      { h: "Erinnerung inklusive", p: "Automatische Erinnerungen senken das Risiko, dass Interessenten nicht erscheinen — Verschieben geht mit einem Tipp statt per Rückruf." },
    ],
    faq: [
      { q: "Funktioniert das auch für Einzeltermine mit Makler?", a: "Ja. Zeiten lassen sich je Makler und Objekt getrennt freigeben, inklusive Puffer zwischen Terminen." },
      ABLAUF_FAQ,
      DSGVO_FAQ,
    ],
    cta: "Mini-Audit zur Besichtigungs-Buchung starten",
  },
  {
    slug: "eigene-app-massage-wellness-studio",
    kind: "nische",
    title: "Eigene App für Massage- & Wellness-Studios: Buchungen und Gutscheine online",
    metaTitle: "Eigene App für Massage- & Wellness-Studios — Praxio",
    description: "Ein eigenes System für Studios verkauft Behandlungen und Gutscheine online, erinnert Stammkunden automatisch und füllt freie Slots über die Warteliste. Alles in deinem Branding — statt Buchung nur per Telefon und Gutscheinen nur an der Theke.",
    blocks: [
      { h: "Behandlungen online buchen", p: "Kunden wählen Behandlung, Therapeut und freie Zeit selbst — auch abends, wenn dein Studio längst geschlossen hat. Bestätigung und Erinnerung laufen automatisch." },
      { h: "Gutscheine ohne Theken-Verkauf", p: "Gutscheine werden online gekauft und verschenkt, der Code landet beim Beschenkten und wird beim Besuch eingelöst — nachvollziehbar in deinem Backend." },
      { h: "Stammkunden kommen wieder", p: "Recall erinnert an die nächste Behandlung, bevor der Rhythmus abreißt. Und sagt jemand ab, rückt die Warteliste nach — kein Slot bleibt leer." },
    ],
    faq: [
      { q: "Müssen Kunden eine App herunterladen?", a: "Nein. Buchung und Gutscheine laufen als PWA im Browser — Link öffnen, fertig, ohne App-Store." },
      { q: "Kann ich mehrere Therapeuten und Räume abbilden?", a: "Ja. Verfügbarkeiten werden je Therapeut und Raum gepflegt, das System zeigt nur echte freie Zeiten." },
      PREIS_FAQ,
    ],
    cta: "Mini-Audit für mein Studio starten",
  },
  {
    slug: "gutscheine-online-verkaufen-studio",
    kind: "nische",
    title: "Gutscheine online verkaufen: So geht es für Studios ohne fremde Plattform",
    metaTitle: "Gutscheine online verkaufen für Studios — Praxio",
    description: "Gutscheine online zu verkaufen heißt: Kunden kaufen rund um die Uhr auf deiner eigenen Website, der Beschenkte bekommt den Gutschein digital, und du behältst Verkauf und Einlösung in deinem System — ohne fremde Plattform dazwischen und ohne Verkauf nur zu Öffnungszeiten.",
    blocks: [
      { h: "Verkauf rund um die Uhr", p: "Die meisten Gutscheine werden abends und kurz vor Anlässen gekauft — genau dann, wenn dein Studio zu hat. Online-Verkauf nimmt diese Käufe mit, statt sie zu verpassen." },
      { h: "Einlösung ohne Zettelwirtschaft", p: "Jeder Gutschein hat einen eigenen Code. Beim Besuch wird er im Backend eingelöst — Restwerte und doppelte Einlösungen sind ausgeschlossen." },
      { h: "Deine Marke auf dem Gutschein", p: "Der Gutschein sieht aus wie dein Studio: Logo, Farben, persönliche Widmung. Verschenkt wird dein Betrieb, nicht ein Portal-Gutschein." },
    ],
    faq: [
      { q: "Wie läuft die Zahlung?", a: "Die Zahlungsabwicklung wird im Setup mit eingerichtet; welche Verfahren sinnvoll sind, klären wir im Mini-Audit." },
      ABLAUF_FAQ,
      PREIS_FAQ,
    ],
    cta: "Mini-Audit zum Gutschein-Verkauf starten",
  },
  {
    slug: "eigene-app-gebaeudereinigung",
    kind: "nische",
    title: "Eigene App für Gebäudereinigung: Anfragen, Einsatzplanung, Rückmeldungen",
    metaTitle: "Eigene App für Gebäudereinigung — Praxio",
    description: "Ein eigenes System für Reinigungsbetriebe nimmt Anfragen digital an, plant Objekte, Teams und Einsätze in einem Backend und hält Kunden-Rückmeldungen sortiert fest. Schluss mit Einsatzplanung auf Papier, in Excel und über drei Messenger.",
    blocks: [
      { h: "Anfragen digital statt nur telefonisch", p: "Neukunden beschreiben Objekt und Wunschleistung über ein Formular auf deiner Website — die Anfrage landet mit allen Angaben in deinem Backend, nicht als verpasster Anruf." },
      { h: "Objekte und Einsätze in einem Plan", p: "Welche Teams sind wann an welchem Objekt? Der Plan zeigt Einsätze, Vertretungen und Änderungen an einem Ort — Änderungen sind für alle sofort sichtbar." },
      { h: "Rückmeldungen sortiert festhalten", p: "Kunden-Lob, Reklamationen und Zusatzwünsche werden je Objekt dokumentiert. Du siehst, wo es läuft und wo du nachsteuern musst — ohne Postfach-Chaos." },
    ],
    faq: [
      { q: "Ersetzt das meine Branchensoftware?", a: "Nein. Praxio übernimmt Anfragen, Planung und Rückmeldungen nach außen; Abrechnung und Lohn bleiben in deinen bestehenden Systemen." },
      { q: "Können Kunden Zusatzleistungen anfragen?", a: "Ja. Zusatzleistungen wie Grund- oder Fensterreinigung lassen sich als Anfrage je Objekt auslösen und im Backend freigeben." },
      PREIS_FAQ,
    ],
    cta: "Mini-Audit für meinen Reinigungsbetrieb starten",
  },
  {
    slug: "was-kostet-eigene-app-betrieb",
    kind: "nische",
    title: "Was kostet eine eigene App für meinen Betrieb?",
    metaTitle: "Was kostet eine eigene App für den Betrieb? — Praxio",
    description: "Bei Praxio kostet der Einstieg nichts: Mini-Audit und Pilot sind kostenlos (0 € Setup, 0 € in der Pilotphase). Danach zahlst du 1.490 € Setup einmalig und ab 149 € im Monat für den Betrieb — als Festpreis pro Standort, mit Website, Buchung, App und Backend.",
    blocks: [
      { h: "Festpreis statt Stundenzettel", p: "Du kennst den Preis, bevor wir starten: Setup einmalig, Betrieb monatlich, pro Standort. Keine Stundenabrechnung, keine Überraschungen mitten im Projekt." },
      { h: "Pilot zuerst, zahlen später", p: "Der Pilot zeigt mit deinem echten Betrieb, ob Buchung und Backend im Alltag funktionieren — erst danach entscheidest du über den laufenden Betrieb." },
      { h: "Was im Betrieb enthalten ist", p: "Hosting in Deutschland, Wartung, Updates und die Weiterentwicklung deiner App und deines Backends. Betrieb Plus (199 €/Monat) erweitert Umfang und Betreuung — Details stehen auf der Preis-Seite." },
    ],
    faq: [
      PREIS_FAQ,
      ABLAUF_FAQ,
      { q: "Gibt es versteckte Kosten?", a: "Nein. Setup und Monatsbetrag sind der Preis. Optionale Erweiterungen werden vorher als Festpreis angeboten — nie einfach mitberechnet." },
    ],
    cta: "Kostenlosen Mini-Audit starten",
  },
  {
    slug: "pwa-oder-native-app",
    kind: "nische",
    title: "PWA oder native App: Was passt für kleine Betriebe?",
    metaTitle: "PWA oder native App für kleine Betriebe? — Praxio",
    description: "Für Buchung, Formulare und Kundenportale ist eine PWA für kleine Betriebe meist die bessere Wahl: Link öffnen statt App-Store, keine Installation, keine Updates durch Kunden — bei gleichem Look wie eine App. Native Apps lohnen sich erst bei speziellen Geräte-Funktionen.",
    blocks: [
      { h: "Der Download ist die größte Hürde", p: "Jeder Schritt zwischen Wunsch und Buchung kostet Anfragen. Eine PWA startet im Browser, lässt sich auf den Startbildschirm legen und fühlt sich an wie eine App — ohne Store, Konto und Wartezeit." },
      { h: "Ein System für alle Geräte", p: "PWA läuft auf Handy, Tablet und Desktop mit derselben Codebasis. Änderungen sind sofort live — niemand muss erst ein Update installieren." },
      { h: "Wann native sinnvoll ist", p: "Wenn spezielle Hardware-Funktionen oder Store-Präsenz entscheidend sind, planen wir native Bausteine dazu. Für Buchung und Portal ist das selten der Fall — das klären wir ehrlich im Mini-Audit." },
    ],
    faq: [
      { q: "Sieht eine PWA aus wie mein Betrieb?", a: "Ja. Logo, Farben und Domain sind deine — Kunden erleben deine App, nicht eine fremde Plattform." },
      DSGVO_FAQ,
      PREIS_FAQ,
    ],
    cta: "Mini-Audit: PWA für meinen Betrieb prüfen",
  },
  // ---------- Lokale Seiten ----------
  {
    slug: "app-praxen-teltow",
    kind: "lokal",
    title: "Eigene App für Praxen in Teltow: Termine buchen ohne Telefon-Warteschleife",
    metaTitle: "App für Praxen in Teltow — Praxio",
    description: "Praxio baut für Praxen in Teltow die eigene App mit Online-Terminbuchung, Rezept-Upload und Anamnese — Patienten buchen selbst, das Team arbeitet mit Kalender, Warteliste und Recall in einem Backend.",
    blocks: [
      { h: "Für Praxen in Teltow und Umgebung", p: "Ob Physio, Zahnarzt oder Hausarzt: Deine Patienten kommen aus Teltow, Stahnsdorf und Kleinmachnow — und erwarten, Termine online zu buchen wie überall sonst auch. Deine App macht genau das möglich, in deinem Branding." },
      { h: "Alles an einem Ort", p: "Buchung, Rezept-Upload, Anamnese, Erinnerungen und Nachrücker laufen in einem System. Dein Team sieht den Tag auf einen Blick, statt zwischen Telefon, E-Mail und Zetteln zu wechseln." },
      { h: "Start ohne Risiko", p: "Der Einstieg ist ein kostenloser Mini-Audit mit drei konkreten Fixes für deine Praxis — danach entscheidest du über den kostenlosen Pilot." },
    ],
    faq: [PREIS_FAQ, ABLAUF_FAQ, DSGVO_FAQ],
    cta: "Mini-Audit für meine Praxis in Teltow",
  },
  {
    slug: "app-praxen-stahnsdorf",
    kind: "lokal",
    title: "Eigene App für Praxen in Stahnsdorf: Buchung, Rezepte und Recall digital",
    metaTitle: "App für Praxen in Stahnsdorf — Praxio",
    description: "Für Praxen in Stahnsdorf baut Praxio die eigene App: Patienten buchen Termine online, laden Rezepte hoch und füllen die Anamnese vorab aus — dein Team plant mit Kalender und Warteliste in einem Backend.",
    blocks: [
      { h: "Patienten aus Stahnsdorf buchen selbst", p: "Freie Zeiten sehen, Termin wählen, Bestätigung bekommen — auch abends und am Wochenende. Serientermine und Erinnerungen laufen automatisch mit." },
      { h: "Weniger Leerlauf am Empfang", p: "Anamnese und Rezept-Upload passieren vor dem Termin. Am Empfang bleibt Zeit für die Patienten vor Ort, statt für Formulare und Rückrufe." },
      { h: "Kostenlos testen", p: "Mini-Audit und Pilot sind kostenlos. Du siehst mit deinem echten Praxisalltag, ob das System trägt — erst dann fällt die Entscheidung für den Betrieb." },
    ],
    faq: [PREIS_FAQ, ABLAUF_FAQ, DSGVO_FAQ],
    cta: "Mini-Audit für meine Praxis in Stahnsdorf",
  },
  {
    slug: "app-betriebe-kleinmachnow",
    kind: "lokal",
    title: "Eigene App für Betriebe in Kleinmachnow: Praxen, Büros und Studios",
    metaTitle: "App für Betriebe in Kleinmachnow — Praxio",
    description: "Praxio baut für Betriebe in Kleinmachnow — Praxen, Immobilienbüros und Studios — die eigene App mit Buchung und Backend: Kunden buchen selbst, Anfragen landen sortiert bei dir.",
    blocks: [
      { h: "Ein System für deinen Betrieb", p: "Termin- und Besichtigungsbuchung, Anfragen, Erinnerungen und Nachrücker — alles in deiner App und deinem Backend, unter deiner Marke und Domain." },
      { h: "Für Kleinmachnow und die Region", p: "Deine Kunden kommen aus Kleinmachnow, Teltow und Zehlendorf. Sie buchen dort, wo sie dich finden: auf deiner Website und in deiner App — nicht auf einer fremden Plattform." },
      { h: "Festpreis pro Standort", p: "Pilot kostenlos, danach 1.490 € Setup und Betrieb ab 149 € im Monat. Der Preis steht, bevor wir starten." },
    ],
    faq: [PREIS_FAQ, ABLAUF_FAQ, DSGVO_FAQ],
    cta: "Mini-Audit für meinen Betrieb in Kleinmachnow",
  },
  {
    slug: "app-praxen-potsdam",
    kind: "lokal",
    title: "Eigene App für Praxen in Potsdam: Online-Buchung im eigenen Branding",
    metaTitle: "App für Praxen in Potsdam — Praxio",
    description: "Praxen in Potsdam bekommen mit Praxio die eigene App: Online-Terminbuchung, Rezept-Upload, Anamnese, Erinnerungen und Warteliste — Patienten buchen selbst, dein Team plant in einem Backend.",
    blocks: [
      { h: "Buchung wie deine Patienten sie erwarten", p: "In Potsdam bucht man Termine online — bei Praxen oft noch nicht. Deine App schließt diese Lücke: freie Zeiten in Echtzeit, Bestätigung sofort, Erinnerung automatisch." },
      { h: "Kalender und Warteliste in einem Backend", p: "Absagen füllen sich über die Warteliste neu, Recall holt Folgetermine zurück. Dein Team sieht alles an einem Ort und muss niemandem hinterhertelefonieren." },
      { h: "DSGVO und Barrierefreiheit inklusive", p: "Hosting in Deutschland, AV-Vertrag, barrierearme Buchung nach BFSG / WCAG 2.1 AA — Gesundheitsdaten werden besonders geschützt." },
    ],
    faq: [PREIS_FAQ, ABLAUF_FAQ, DSGVO_FAQ],
    cta: "Mini-Audit für meine Praxis in Potsdam",
  },
  {
    slug: "app-betriebe-berlin-zehlendorf",
    kind: "lokal",
    title: "Eigene App für Betriebe in Berlin-Zehlendorf: Buchung und Backend aus einem System",
    metaTitle: "App für Betriebe in Berlin-Zehlendorf — Praxio",
    description: "Für Betriebe in Berlin-Zehlendorf — Praxen, Immobilienbüros, Studios und Reinigungsbetriebe — baut Praxio die eigene App mit Online-Buchung und Backend: Kunden buchen selbst, Anfragen landen sortiert bei dir.",
    blocks: [
      { h: "Dein Betrieb, deine App", p: "Logo, Farben, Domain: Kunden erleben deinen Betrieb, nicht eine Plattform. Buchung, Anfragen und Formulare laufen in deinem System zusammen." },
      { h: "Weniger Abstimmung, mehr Überblick", p: "Besichtigungen, Behandlungen und Termine werden selbst gebucht; Erinnerungen und Nachrücker laufen automatisch. Dein Team arbeitet mit einer Übersicht statt mit Postfach und Telefonliste." },
      { h: "Kostenloser Einstieg", p: "Der Mini-Audit zeigt dir drei konkrete Fixes für deinen Betrieb — kostenlos und ohne Verkaufsdruck. Der Pilot danach ist ebenfalls kostenlos." },
    ],
    faq: [PREIS_FAQ, ABLAUF_FAQ, DSGVO_FAQ],
    cta: "Mini-Audit für meinen Betrieb in Zehlendorf",
  },
  {
    slug: "app-betriebe-berlin",
    kind: "lokal",
    title: "Eigene App für Betriebe in Berlin: Praxen, Büros, Studios und Reinigung",
    metaTitle: "App für Betriebe in Berlin — Praxio",
    description: "Praxio baut für Berliner Betriebe die eigene App mit Buchung und Backend: Praxen, Immobilienbüros, Massage- & Wellness-Studios und Gebäudereinigung bekommen ein System, in dem Kunden selbst buchen und Anfragen sortiert ankommen.",
    blocks: [
      { h: "Vier Branchen, ein Prinzip", p: "Jede Branche bekommt die Abläufe, die sie braucht: Rezept-Upload in der Praxis, Besichtigungsbuchung im Büro, Gutscheine im Studio, Einsatzplanung in der Reinigung — alles im eigenen Branding." },
      { h: "Anfragen kommen sortiert an", p: "Statt Telefon, E-Mail und Portal-Nachrichten an drei Orten landet alles in einem Backend — mit Status, Termin und Ansprechpartner." },
      { h: "Pilot in Berlin starten", p: "Pilotplätze werden pro Runde vergeben. Der Einstieg ist immer der kostenlose Mini-Audit; der Pilot selbst kostet 0 €." },
    ],
    faq: [PREIS_FAQ, ABLAUF_FAQ, DSGVO_FAQ],
    cta: "Mini-Audit für meinen Betrieb in Berlin",
  },
  {
    slug: "gebaeudereinigung-teltow-potsdam",
    kind: "lokal",
    title: "Gebäudereinigung in Teltow & Potsdam: Anfragen und Einsätze digital planen",
    metaTitle: "Gebäudereinigung Teltow & Potsdam digital — Praxio",
    description: "Reinigungsbetriebe in Teltow, Stahnsdorf, Kleinmachnow und Potsdam nehmen mit Praxio Anfragen digital an und planen Objekte, Teams und Einsätze in einem Backend — statt auf Papier, in Excel und über Messenger.",
    blocks: [
      { h: "Anfragen aus der Region, sortiert im Backend", p: "Objekt-Anfragen aus Teltow bis Potsdam kommen über deine Website direkt in dein System: Objekt, Leistung, Wunschtermin — alles beisammen, nichts geht im Postfach unter." },
      { h: "Einsatzplanung ohne Zettel", p: "Welche Teams sind wann an welchem Objekt? Änderungen bei Krankheit oder Zusatzleistungen sind sofort für alle sichtbar — ein Plan, ein Stand." },
      { h: "Rückmeldungen je Objekt", p: "Lob, Reklamationen und Zusatzwünsche werden je Objekt dokumentiert. Du erkennst Muster, bevor ein Kunde abspringt." },
    ],
    faq: [PREIS_FAQ, ABLAUF_FAQ, DSGVO_FAQ],
    cta: "Mini-Audit für meinen Reinigungsbetrieb",
  },
  {
    slug: "gebaeudereinigung-berlin",
    kind: "lokal",
    title: "Gebäudereinigung in Berlin: Eigene App für Anfragen, Objekte und Teams",
    metaTitle: "Gebäudereinigung Berlin digital — Praxio",
    description: "Berliner Reinigungsbetriebe bekommen mit Praxio ein eigenes System: Anfragen digital annehmen, Objekte und Einsätze planen, Kunden-Rückmeldungen je Objekt festhalten — alles in einem Backend unter deiner Marke.",
    blocks: [
      { h: "Mehr Anfragen, weniger Telefon", p: "Gewerbe- und Privatkunden beschreiben ihr Objekt online; die Anfrage landet mit allen Angaben in deinem Backend und wird innerhalb deines Prozesses beantwortet — nachvollziehbar und mit Status." },
      { h: "Objekte und Teams im Griff", p: "Regeltermine, Vertretungen und Zusatzleistungen stehen in einem Plan. Dein Team sieht den aktuellen Stand, du siehst Auslastung und offene Punkte." },
      { h: "Qualität sichtbar machen", p: "Kontrollen und Kunden-Rückmeldungen je Objekt zeigen, wo dein Betrieb stark ist — die Grundlage für Empfehlungen und Folgeaufträge." },
    ],
    faq: [PREIS_FAQ, ABLAUF_FAQ, DSGVO_FAQ],
    cta: "Mini-Audit für meinen Reinigungsbetrieb in Berlin",
  },
];

export function getGeoPage(slug: string): GeoPage | undefined {
  return GEO_PAGES.find((p) => p.slug === slug);
}
