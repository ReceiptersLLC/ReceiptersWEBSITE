import type { PolicyDoc } from './types';

export const usDe: PolicyDoc = {
  title: 'Datenschutzerklärung',
  effective: 'Gültig ab: 3. Dezember 2026',
  intro:
    'Diese Erklärung beschreibt, welche personenbezogenen Daten die Receipters LLC über die US-Version von receipters.com und unsere Dienste in den USA erhebt, wofür, an wen wir sie weitergeben, wie lange wir sie speichern und welche Wahlmöglichkeiten und Rechte Sie haben.',
  sections: [
    {
      id: 'who',
      title: '1. Wer wir sind',
      blocks: [
        {
          p: 'Die Receipters LLC („Receipters“, „wir“) ist ein US-Unternehmen mit Sitz in 355 Ridgewood Ave, Suite 1, Newark, NJ 07112. In den USA bieten wir StateProof an, einen Umsatzsteuer- und Belegdienst für Onlinehändler, sowie Receipters-Konten zur Aufbewahrung digitaler Belege.',
        },
        {
          p: 'StateProof hat einen eigenen Datenschutzhinweis auf getstateproof.com, der die StateProof-Website, Warteliste und App abdeckt. Besucher außerhalb der USA sehen die Afrika-Version dieser Website, die unser verbundenes Unternehmen Receipters Technologies Limited in Kenia betreibt und die eine eigene Datenschutzerklärung hat.',
        },
      ],
    },
    {
      id: 'collect',
      title: '2. Was wir von wem erheben',
      blocks: [
        {
          list: [
            'Website-Besucher: IP-Adresse, ungefährer Standort aus der IP-Adresse (Land und Region), Browser- und Geräteangaben, besuchte Seiten, die gewählte Website-Version und Sprache sowie Ihre Cookie-Einstellungen. Siehe unsere Cookie-Richtlinie.',
            'Inhaber eines Receipters-Kontos: Name, E-Mail-Adresse, Telefonnummer, Anmeldedaten (Passwörter nur als gesalzener Hash, Anmeldung mit Einmalcodes), die Belege, die Sie aufbewahren, mit Händler, Artikeln, Beträgen, Steuern und Zahlungsart, Belegfotos und PDFs sowie Ihre Nachrichten an den Support.',
            'Personen, die uns kontaktieren oder eine Demo anfragen: Name, E-Mail-Adresse, Telefonnummer, Unternehmen, Funktion, das Produkt, das Sie interessiert, Ihre Nachricht und unsere Antworten.',
            'Personen, die uns über WhatsApp schreiben: Ihre Telefonnummer, Ihr Name und Ihre Nachrichten, die WhatsApp nach seiner eigenen Datenschutzrichtlinie verarbeitet.',
            'Bewerber: Kontaktdaten, Lebenslauf, beruflicher Werdegang, Referenzen, Gehaltsvorstellung und Gesprächsnotizen.',
            'Ansprechpartner bei Lieferanten und Partnern: Name, Funktion, Unternehmen, geschäftliche E-Mail und Telefonnummer.',
          ],
        },
        {
          p: 'Über die US-Website erheben wir keine Sozialversicherungsnummern, keinen genauen Standort, keine biometrischen Daten und keine Angaben zu Gesundheit, Herkunft, Religion oder sexueller Orientierung.',
        },
      ],
    },
    {
      id: 'use',
      title: '3. Wofür wir sie nutzen',
      blocks: [
        {
          list: [
            'Um Ihr Konto und unsere Dienste bereitzustellen und zu betreuen und Ihre Fragen und Demo-Anfragen zu beantworten.',
            'Um unsere Systeme zu schützen, Betrug und Missbrauch zu verhindern und Fehler zu beheben.',
            'Um unsere Website und Dienste zu verbessern.',
            'Um Ihnen Neuigkeiten und Newsletter zu senden, wenn Sie das wünschen. Jede Marketing-E-Mail enthält einen Abmeldelink.',
            'Um gesetzliche, steuerliche und buchhalterische Pflichten zu erfüllen und rechtmäßige Anfragen zu beantworten.',
          ],
        },
      ],
    },
    {
      id: 'share',
      title: '4. An wen wir sie weitergeben',
      blocks: [
        { p: 'Wir verkaufen Ihre personenbezogenen Daten nicht und geben sie nicht für kontextübergreifende verhaltensbasierte (zielgerichtete) Werbung weiter. Wir geben sie nur weiter an:' },
        {
          list: [
            'Dienstleister, die unsere Systeme vertraglich für uns betreiben: Amazon Web Services (Hosting), Google Cloud und Firebase (Datenbanken), Resend (E-Mail-Versand) und GitHub (Quellcode).',
            'Unser verbundenes Unternehmen Receipters Technologies Limited in Kenia, das Entwicklung und Kundensupport für unsere Dienste unter denselben Schutzvorkehrungen wie in dieser Erklärung erbringt.',
            'WhatsApp (Meta), nur wenn Sie uns dort schreiben.',
            'Gerichte, Aufsichtsbehörden oder Strafverfolgungsbehörden, wenn das Gesetz es verlangt.',
            'Einen Käufer unseres Unternehmens, falls Receipters fusioniert oder verkauft wird, unter denselben Schutzvorkehrungen wie in dieser Erklärung.',
          ],
        },
      ],
    },
    {
      id: 'transfers',
      title: '5. Wo Ihre Daten gespeichert werden',
      blocks: [
        {
          p: 'Ihre Daten werden bei unseren Dienstleistern in den USA und in Irland (Amazon Web Services, eu-west-1) gespeichert, und unser verbundenes Unternehmen kann für Support und Entwicklung von Kenia aus darauf zugreifen. Wo immer sie verarbeitet werden, sind sie wie in dieser Erklärung beschrieben geschützt.',
        },
      ],
    },
    {
      id: 'cookies',
      title: '6. Cookies und Ihre Wahl',
      blocks: [
        {
          p: 'Wir verwenden Cookies, die die Website zum Funktionieren braucht, und nur mit Ihrer Zustimmung Cookies, die Ihre Einstellungen speichern und den WhatsApp-Chat-Button laden. Werbe- oder Tracking-Cookies verwenden wir nicht. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ unten auf jeder Seite ändern. Unsere Cookie-Richtlinie führt jedes Cookie auf.',
        },
      ],
    },
    {
      id: 'security',
      title: '7. Wie wir sie schützen',
      blocks: [
        {
          p: 'Daten werden bei der Übertragung (HTTPS) und im Ruhezustand verschlüsselt. Passwörter werden nur als gesalzener Hash gespeichert. Konten werden nach mehreren falschen Passworteingaben gesperrt, Sitzungen laufen ab, und die Anmeldung nutzt Einmalcodes. Zugriff auf unsere Systeme haben nur namentlich benannte Personen, und jede Codeänderung wird vor der Veröffentlichung geprüft.',
        },
        {
          p: 'Betrifft eine Sicherheitsverletzung Ihre personenbezogenen Daten, informieren wir Sie und die Behörden, wie es das Recht Ihres Bundesstaats verlangt.',
        },
      ],
    },
    {
      id: 'retention',
      title: '8. Wie lange wir sie speichern',
      blocks: [
        {
          list: [
            'Konto- und Belegdaten: solange Ihr Konto besteht. Wenn Sie Ihr Konto löschen, löschen wir sie, außer Unterlagen, die wir gesetzlich aufbewahren müssen.',
            'Anfragen, Demo-Anfragen und Support-Nachrichten: solange wir sie brauchen, um Ihnen zu helfen, und danach für einen angemessenen Zeitraum für unsere Unterlagen.',
            'Marketinglisten: bis Sie sich abmelden.',
            'Bewerbungen: bis die Stelle besetzt ist und Fragen zur Entscheidung geklärt sind, es sei denn, Sie kommen zu uns oder bitten uns, Ihre Unterlagen für künftige Stellen aufzubewahren.',
            'Steuer- und Buchhaltungsunterlagen: so lange, wie es das US-Steuerrecht verlangt, in der Regel sieben Jahre.',
          ],
        },
      ],
    },
    {
      id: 'rights',
      title: '9. Ihre Datenschutzrechte',
      blocks: [
        { p: 'Wo immer Sie in den USA wohnen, können Sie uns bitten,' },
        {
          list: [
            'Ihnen mitzuteilen, welche personenbezogenen Daten wir über Sie haben, und Ihnen eine Kopie in einem übertragbaren Format zu geben;',
            'falsche Angaben zu berichtigen;',
            'Ihre personenbezogenen Daten zu löschen, außer denen, die wir gesetzlich aufbewahren müssen;',
            'Ihnen keine Marketing-E-Mails mehr zu senden.',
          ],
        },
        {
          p: 'Einwohner von Bundesstaaten mit Datenschutzgesetzen, etwa Kalifornien, New Jersey, Colorado, Connecticut, Virginia und Texas, haben möglicherweise zusätzlich das Recht, dem Verkauf personenbezogener Daten, zielgerichteter Werbung und Profiling zu widersprechen. Nichts davon tun wir.',
        },
        {
          p: 'Für eine Anfrage schreiben Sie an support@receipters.com oder löschen Ihr Konto selbst über die Seite „Konto löschen“. Wir bestätigen Ihre Identität über die E-Mail-Adresse Ihres Kontos und antworten innerhalb von 45 Tagen. Sie können einen bevollmächtigten Vertreter beauftragen; wir verlangen dann einen Nachweis Ihrer Vollmacht. Lehnen wir Ihre Anfrage ab, können Sie Widerspruch einlegen, indem Sie auf unsere Antwort antworten; wir beantworten den Widerspruch innerhalb von 45 Tagen. Sind Sie mit dem Ergebnis unzufrieden, können Sie sich an den Generalstaatsanwalt Ihres Bundesstaats wenden.',
        },
        { p: 'Wir behandeln Sie nicht anders, weil Sie eines dieser Rechte nutzen.' },
      ],
    },
    {
      id: 'children',
      title: '10. Kinder',
      blocks: [
        {
          p: 'Unsere Dienste richten sich an Erwachsene und Unternehmen, nicht an Kinder. Wir erheben wissentlich keine personenbezogenen Daten von Personen unter 13 Jahren. Wenn Sie glauben, dass wir Daten eines Kindes haben, schreiben Sie an info@receipters.com, und wir löschen sie.',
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
            'Receipters LLC, 355 Ridgewood Ave, Suite 1, Newark, NJ 07112, USA',
            'Datenschutzanfragen: support@receipters.com',
            'Allgemeine Anfragen: info@receipters.com, +1 (720) 930-2570',
          ],
        },
      ],
    },
  ],
};
