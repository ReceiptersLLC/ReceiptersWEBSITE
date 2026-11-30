import type { PolicyDoc } from './types';

export const de: PolicyDoc = {
  title: 'Datenschutzerklärung',
  effective: 'Gültig ab: 30. November 2026',
  intro:
    'Diese Erklärung beschreibt, welche personenbezogenen Daten die Receipters Technologies Limited erhebt, wofür, an wen wir sie weitergeben, wie lange wir sie speichern und welche Rechte Sie nach dem kenianischen Datenschutzgesetz von 2019 (Data Protection Act, 2019) haben.',
  sections: [
    {
      id: 'who',
      title: '1. Wer wir sind',
      blocks: [
        {
          p: 'Die Receipters Technologies Limited („Receipters“, „wir“) ist ein kenianisches Unternehmen mit Sitz im Kifaru Building, Büro 12, Mombasa Road, Nairobi. Wir entwickeln Produkte für digitale Belege, Kassen und Zahlungen: Receipters App, BodaPOS, LinearPOS, ChomaPOS, ChomaPOS Plus, NairoPOS, FursaPay und ShahidiBox.',
        },
        {
          p: 'Für die personenbezogenen Daten unserer eigenen Nutzer, Kunden, Mitarbeitenden und Kontakte sind wir der Verantwortliche. Nutzt ein Händler unsere Produkte, um Belege auszustellen oder seine Kasse zu betreiben, entscheidet der Händler über die Daten seiner Kunden und seines Personals, und wir verarbeiten sie in seinem Auftrag als Auftragsverarbeiter.',
        },
        { p: 'Unser Datenschutzbeauftragter ist Gordon Odira, erreichbar unter godira@receipters.com.' },
        {
          p: 'StateProof, unser Dienst für US-Onlinehändler unter getstateproof.com, wird von der Receipters LLC in den USA betrieben und hat einen eigenen Datenschutzhinweis.',
        },
      ],
    },
    {
      id: 'collect',
      title: '2. Von wem wir welche Daten erheben',
      blocks: [
        { p: 'Wir erheben nur die Daten, die wir für die jeweilige Personengruppe benötigen.' },
        {
          list: [
            'Nutzer der Receipters App: Name, E-Mail-Adresse, Telefonnummer, Konto- und Anmeldedaten (Passwörter nur als gesalzener Hash), die Belege, die Sie erhalten oder scannen, mit Artikeln, Beträgen, Steuern, Zahlungsart und eTIMS-Angaben, Belegfotos und PDFs, Ausgabenauswertungen, Ihre KRA-PIN, falls Sie sie hinzufügen, Personen, mit denen Sie Belege teilen, Ihr Standort nur mit Ihrer Erlaubnis, Geräte- und Nutzungsdaten sowie Ihre Nachrichten an den Support.',
            'Kunden von Händlern, die einen digitalen Beleg erhalten: Telefonnummer oder E-Mail-Adresse für den Versand, Ihr Name, falls der Händler ihn erfasst, Ihre KRA-PIN und Ihr Firmenname, falls Sie sie auf dem Beleg wünschen, was Sie gekauft und wie Sie bezahlt haben, sowie ob der Beleg zugestellt wurde.',
            'Inhaber, Direktoren und Zeichnungsberechtigte von Händlern: Name, Ausweis- oder Passnummer und eine Kopie davon, Geburtsdatum, Staatsangehörigkeit, Kontaktdaten, Handelsregistereintrag, KRA-PIN und eTIMS-Angaben, Liste der Direktoren, Gewerbeerlaubnis, Filialen, Bank- oder M-Pesa-Daten für Auszahlungen, Rechnungsverlauf sowie Konto- und Anmeldeverlauf.',
            'Personal von Händlern, das unsere Kassen und Konsolen nutzt: Name, Personal- oder Benutzer-ID, Funktion und Filiale, Telefonnummer oder E-Mail für die Anmeldung, PIN oder Passwort (gehasht) sowie Verkäufe, Erstattungen, Schichten und Änderungen unter Ihrem Login.',
            'Zahler und Empfänger bei FursaPay: Name, Ausweisnummer, wenn Identitätsprüfungen dies verlangen, Kontaktdaten, Mobile-Money- oder Bankdaten, Kartentyp und die letzten vier Ziffern (die vollständige Kartennummer bleibt beim Kartenabwickler), Transaktionsdetails sowie Betrugs- und Streitfallunterlagen.',
            'Besucher unserer Website und Apps: IP-Adresse, ungefährer Standort aus der IP-Adresse, Browser- und Geräteangaben, besuchte Seiten und Ihre Cookie-Einstellungen. Siehe unsere Cookie-Richtlinie.',
            'Personen, die uns kontaktieren, eine Demo anfragen oder unseren Newsletter abonnieren: Name, Kontaktdaten, Funktion, Firmenname, das Produkt, das Sie interessiert, Ihre Nachricht und unsere Antworten.',
            'Bewerber: Kontaktdaten, Geburtsdatum, Geschlecht, Ausweisnummer, Lebenslauf, Zeugnisse, beruflicher Werdegang, Referenzen, Gehaltsvorstellung, Gesprächsnotizen und bei engerer Auswahl ein Führungszeugnis.',
            'Mitarbeitende: Identität, Kontaktdaten, KRA-PIN, Angaben zu NSSF, SHA und Wohnungsabgabe (Housing Levy), Vertrag, Leistungs-, Urlaubs- und Anwesenheitsdaten, Gehalt und Bank- oder M-Pesa-Daten, Krankmeldungen und Krankenversicherungsunterlagen, Familienstand sowie Systemzugriffsprotokolle.',
            'Angehörige, Unterhaltsberechtigte und Begünstigte von Mitarbeitenden: Name, Verwandtschaftsverhältnis, Kontaktdaten und bei Mitversicherten in der Krankenversicherung oder SHA Geburtsdatum, Geschlecht und Ausweis- oder Geburtsurkundennummer.',
            'Praktikanten, Berater und Auftragnehmer: Identitäts- und Kontaktdaten, KRA-PIN, Lebenslauf und Zeugnisse, Vertrag, Rechnungen, Zahlungs- und Quellensteuerangaben sowie Systemzugriffsprotokolle.',
            'Ansprechpartner bei Lieferanten und Partnern: Name, Funktion, Unternehmen, geschäftliche E-Mail und Telefonnummer sowie bei Einzelunternehmern KRA-PIN, Ausweisnummer und Zahlungsdaten.',
            'Besucher unseres Büros: Name, Ausweisnummer, Telefonnummer, Organisation, besuchte Person, Ankunfts- und Abgangszeit sowie Videoaufnahmen, wo das Gebäude Kameras hat.',
          ],
        },
      ],
    },
    {
      id: 'sensitive',
      title: '3. Sensible personenbezogene Daten',
      blocks: [
        { p: 'Sensible Daten verarbeiten wir nur, wenn Gesetz oder Arbeitsverhältnis es erfordern, und nur für diese Zwecke:' },
        {
          list: [
            'Gesundheit: Krankmeldungen, Tauglichkeitsbescheinigungen, Krankenversicherungsunterlagen und Angaben zu Behinderungen von Mitarbeitenden sowie Angaben zu Behinderungen, die Bewerber freiwillig machen, um Krankheitsurlaub und Krankenversicherung zu verwalten und angemessene Vorkehrungen zu treffen.',
            'Familienangaben und Familienstand: Familienstand der Mitarbeitenden und Namen von Ehepartnern, Kindern und anderen Angehörigen, um Notfallkontakte zu erfassen, Angehörige in Krankenversicherung und SHA anzumelden und Begünstigte festzuhalten.',
            'Geschlecht: nur das Geschlecht, von Mitarbeitenden, Bewerbern und Angehörigen, wie für Arbeits-, NSSF-, SHA-, KRA- und Versicherungsunterlagen erforderlich.',
            'Biometrische Anmeldung: Manche Telefone und Kassengeräte erlauben die Anmeldung per Fingerabdruck oder Gesicht. Die Prüfung erfolgt auf dem Gerät. Receipters erhält oder speichert niemals Fingerabdrücke oder Gesichtsvorlagen.',
          ],
        },
        {
          p: 'Wir erheben keine Angaben zu rassischer oder ethnischer Herkunft, religiösen oder weltanschaulichen Überzeugungen, sexueller Orientierung, genetischen Daten oder GPS-Standort als sensible Daten.',
        },
      ],
    },
    {
      id: 'use',
      title: '4. Wofür wir Ihre Daten nutzen und auf welcher Rechtsgrundlage',
      blocks: [
        {
          list: [
            'Zur Erbringung unserer Leistungen aus dem Vertrag mit Ihnen: Konten anlegen, Belege ausstellen und speichern, Kassen betreiben, Zahlungen abwickeln und auszahlen, abrechnen und Support leisten.',
            'Zur Erfüllung gesetzlicher Pflichten: eTIMS- und Steuerunterlagen der KRA, Geldwäscheprüfungen bei Zahlungen, Arbeits-, NSSF-, SHA- und Wohnungsabgabe-Unterlagen sowie Anfragen von Behörden.',
            'Aus berechtigtem Interesse, abgewogen gegen Ihre Rechte: Sicherheit unserer Systeme, Betrugsvorbeugung, Verbesserung unserer Produkte und Beantwortung von Anfragen.',
            'Mit Ihrer Einwilligung: Marketing-E-Mails und Newsletter, optionaler Standort und nicht notwendige Cookies. Sie können Ihre Einwilligung jederzeit widerrufen.',
          ],
        },
        { p: 'Wir verkaufen Ihre personenbezogenen Daten nicht und treffen keine Entscheidungen über Sie, die ausschließlich auf automatisierter Verarbeitung beruhen und rechtliche oder ähnlich erhebliche Wirkung haben.' },
      ],
    },
    {
      id: 'share',
      title: '5. An wen wir Daten weitergeben',
      blocks: [
        {
          list: [
            'Händler: Belege und Transaktionsdetails gehen an den Händler, bei dem Sie gekauft haben, und Personalaktivitäten an den Händler, für den Sie arbeiten.',
            'Dienstleister, die unsere Systeme in unserem Auftrag hosten oder betreiben, gebunden an Auftragsverarbeitungsbedingungen: Amazon Web Services (Hosting), Google Cloud und Firebase (Datenbanken), Resend (E-Mail-Versand) und GitHub (Quellcode).',
            'WhatsApp (Meta): Wenn Sie uns über WhatsApp schreiben, verarbeitet WhatsApp Ihre Telefonnummer, Ihren Namen und Ihre Nachrichten nach seiner eigenen Datenschutzrichtlinie.',
            'Zahlungspartner: Mobile-Money-Anbieter, Banken und Kartenabwickler, um Zahlungen auszuführen und abzurechnen.',
            'Behörden: die Kenya Revenue Authority für eTIMS sowie Gerichte, Aufsichtsbehörden oder Polizei, wenn das Gesetz es verlangt.',
            'Ein Käufer unseres Unternehmens, falls Receipters fusioniert oder verkauft wird, unter denselben Schutzvorkehrungen wie in dieser Erklärung.',
          ],
        },
      ],
    },
    {
      id: 'transfers',
      title: '6. Übermittlungen außerhalb Kenias',
      blocks: [
        {
          p: 'Einige unserer Dienstleister speichern oder verarbeiten Daten außerhalb Kenias: Amazon Web Services in Irland sowie Google Cloud, Resend und GitHub in den USA.',
        },
        {
          p: 'Wir übermitteln Daten nur, soweit der Data Protection Act, 2019 es erlaubt. Jeder Dienstleister ist an Auftragsverarbeitungsbedingungen gebunden, verfügt über anerkannte Sicherheitszertifizierungen wie ISO 27001 und SOC 2 und verschlüsselt Daten bei der Übertragung und Speicherung.',
        },
      ],
    },
    {
      id: 'security',
      title: '7. Wie wir Ihre Daten schützen',
      blocks: [
        {
          p: 'Daten werden bei der Übertragung (HTTPS) und im Ruhezustand verschlüsselt. Passwörter werden nur als gesalzener Hash gespeichert. Konten werden nach mehreren falschen Passworteingaben gesperrt, Sitzungen laufen ab, und die Anmeldung nutzt Einmalcodes. Zugriff auf unsere Systeme haben nur namentlich benannte Personen, und jede Codeänderung wird vor der Veröffentlichung geprüft.',
        },
        {
          p: 'Gefährdet eine Datenpanne Ihre personenbezogenen Daten, melden wir dies innerhalb von 72 Stunden der ODPC und informieren Sie unverzüglich, wie es das Gesetz verlangt.',
        },
      ],
    },
    {
      id: 'retention',
      title: '8. Wie lange wir Daten speichern',
      blocks: [
        {
          list: [
            'Konto- und Belegdaten: solange Ihr Konto besteht. Wenn Sie Ihr Konto löschen, löschen wir sie, außer Unterlagen, die wir gesetzlich aufbewahren müssen.',
            'Steuer-, Rechnungs- und Zahlungsunterlagen: so lange, wie es das Steuerverfahrensgesetz (Tax Procedures Act) und die Zahlungsvorschriften verlangen, in der Regel fünf Jahre.',
            'Personalunterlagen: so lange, wie es Arbeits- und Steuerrecht nach dem Ende des Arbeitsverhältnisses verlangen.',
            'Bewerbungen: bis die Stelle besetzt ist und Fragen zur Entscheidung geklärt sind, es sei denn, Sie kommen zu uns oder bitten uns, Ihre Unterlagen für künftige Stellen aufzubewahren.',
            'Anfragen und Marketinglisten: bis Sie uns bitten aufzuhören oder unsere Hilfe nicht mehr benötigen.',
          ],
        },
      ],
    },
    {
      id: 'rights',
      title: '9. Ihre Rechte',
      blocks: [
        { p: 'Nach dem Data Protection Act, 2019 haben Sie das Recht,' },
        {
          list: [
            'zu erfahren, wie Ihre personenbezogenen Daten verwendet werden;',
            'eine Kopie Ihrer personenbezogenen Daten zu erhalten;',
            'falsche oder unvollständige Daten berichtigen zu lassen;',
            'Ihre Daten löschen zu lassen, wenn wir keinen Grund mehr haben, sie aufzubewahren;',
            'der Verarbeitung zu widersprechen, auch zu Marketingzwecken;',
            'Ihre Daten in einem gängigen Format zu erhalten und an einen anderen Dienst übermitteln zu lassen;',
            'Ihre Einwilligung jederzeit zu widerrufen.',
          ],
        },
        {
          p: 'Schreiben Sie an support@receipters.com oder an unseren Datenschutzbeauftragten unter godira@receipters.com. Wir beantworten Auskunftsanfragen möglichst innerhalb von 7 Tagen und Berichtigungs- oder Löschanfragen innerhalb von 14 Tagen. Sie können Ihr Konto selbst über die Seite „Konto löschen“ löschen.',
        },
        { p: 'Wenn Sie mit unserem Umgang mit Ihren Daten nicht zufrieden sind, können Sie sich beim Office of the Data Protection Commissioner unter www.odpc.go.ke beschweren.' },
      ],
    },
    {
      id: 'children',
      title: '10. Kinder',
      blocks: [
        {
          p: 'Unsere Dienste richten sich nicht an Personen unter 18 Jahren. Wir erheben wissentlich keine Daten von Kindern ohne Einwilligung eines Elternteils oder Vormunds. Wenn Sie glauben, dass wir Daten eines Kindes haben, schreiben Sie an info@receipters.com, und wir löschen sie.',
        },
      ],
    },
    {
      id: 'changes',
      title: '11. Änderungen dieser Erklärung',
      blocks: [
        {
          p: 'Wenn sich unsere Praxis ändert, aktualisieren wir diese Seite und ihr Gültigkeitsdatum. Bei wesentlichen Änderungen informieren wir Kontoinhaber zusätzlich per E-Mail oder in der App.',
        },
      ],
    },
    {
      id: 'contact',
      title: '12. Kontakt',
      blocks: [
        {
          list: [
            'Receipters Technologies Limited, Kifaru Building, Büro 12, Mombasa Road, Nairobi, Kenia',
            'Datenschutzbeauftragter: Gordon Odira, godira@receipters.com',
            'Allgemeine Anfragen: info@receipters.com, +254 700 031512',
          ],
        },
      ],
    },
  ],
};
