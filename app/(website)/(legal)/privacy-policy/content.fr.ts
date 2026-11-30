import type { PolicyDoc } from './types';

export const fr: PolicyDoc = {
  title: 'Politique de confidentialité',
  effective: 'Date d’entrée en vigueur : 30 novembre 2026',
  intro:
    'Cette politique explique quelles données personnelles Receipters Technologies Limited collecte, pourquoi, avec qui nous les partageons, combien de temps nous les conservons et les droits que vous confère la loi kényane sur la protection des données de 2019 (Data Protection Act, 2019).',
  sections: [
    {
      id: 'who',
      title: '1. Qui sommes-nous',
      blocks: [
        {
          p: 'Receipters Technologies Limited (« Receipters », « nous ») est une société kényane située au Kifaru Building, bureau 12, Mombasa Road, Nairobi. Nous développons des produits de reçus numériques, de caisse et de paiement : Receipters App, BodaPOS, LinearPOS, ChomaPOS, ChomaPOS Plus, NairoPOS, FursaPay et ShahidiBox.',
        },
        {
          p: 'Nous sommes responsable du traitement des données personnelles de nos propres utilisateurs, clients, employés et contacts. Lorsqu’un commerçant utilise nos produits pour émettre des reçus ou gérer sa caisse, c’est lui qui décide de l’usage des données de ses clients et de son personnel, et nous les traitons pour son compte en tant que sous-traitant.',
        },
        { p: 'Notre délégué à la protection des données est Gordon Odira, joignable à godira@receipters.com.' },
        {
          p: 'StateProof, notre service pour les vendeurs en ligne américains sur getstateproof.com, est exploité par Receipters LLC aux États-Unis et dispose de sa propre notice de confidentialité.',
        },
      ],
    },
    {
      id: 'collect',
      title: '2. De qui nous collectons des données, et lesquelles',
      blocks: [
        { p: 'Nous ne collectons que les données nécessaires pour chacun des groupes de personnes ci-dessous.' },
        {
          list: [
            'Utilisateurs de Receipters App : nom, adresse e-mail, numéro de téléphone, données de compte et de connexion (les mots de passe ne sont conservés que sous forme de hachage salé), les reçus que vous recevez ou numérisez avec leurs articles, montants, taxes, moyen de paiement et données eTIMS, photos et PDF de reçus, analyses de dépenses, votre PIN KRA si vous l’ajoutez, les personnes avec qui vous partagez des reçus, votre position uniquement si vous l’autorisez, données d’appareil et d’utilisation, et vos messages au support.',
            'Clients de commerçants qui reçoivent un reçu numérique : numéro de téléphone ou adresse e-mail utilisés pour l’envoi, votre nom si le commerçant l’enregistre, votre PIN KRA et le nom de votre entreprise si vous les demandez sur le reçu, ce que vous avez acheté et comment vous avez payé, et la confirmation de livraison du reçu.',
            'Propriétaires, administrateurs et signataires autorisés des commerçants : nom, numéro et copie de la pièce d’identité ou du passeport, date de naissance, nationalité, coordonnées, immatriculation de l’entreprise, PIN KRA et données eTIMS, liste des administrateurs, permis d’exploitation, points de vente, coordonnées bancaires ou M-Pesa de règlement, historique de facturation, et historique du compte et des connexions.',
            'Personnel des commerçants utilisant nos caisses et consoles : nom, identifiant d’employé ou d’utilisateur, fonction et point de vente, téléphone ou e-mail de connexion, PIN ou mot de passe (haché), et les ventes, remboursements, services et modifications effectués sous votre identifiant.',
            'Payeurs et bénéficiaires FursaPay : nom, numéro d’identité lorsque des vérifications l’exigent, coordonnées, données de mobile money ou bancaires, type de carte et quatre derniers chiffres (le numéro complet reste chez le processeur de cartes), détails des transactions, et dossiers de fraude et de litiges.',
            'Visiteurs de notre site et de nos applications : adresse IP, localisation approximative déduite de l’IP, informations sur le navigateur et l’appareil, pages consultées et vos choix en matière de cookies. Voir notre Politique de cookies.',
            'Personnes qui nous contactent, demandent une démonstration ou s’abonnent à notre newsletter : nom, coordonnées, fonction, nom de l’entreprise, produit qui vous intéresse, votre message et nos réponses.',
            'Candidats à un emploi : coordonnées, date de naissance, sexe, numéro d’identité, CV, diplômes, parcours professionnel, références, prétentions salariales, notes d’entretien et, pour les candidats présélectionnés, certificat de bonne conduite.',
            'Employés : identité, coordonnées, PIN KRA, données NSSF, SHA et taxe logement (Housing Levy), contrat, évaluations, congés et présences, salaire et coordonnées bancaires ou M-Pesa, certificats médicaux et dossiers d’assurance maladie, situation matrimoniale, et journaux d’accès aux systèmes.',
            'Proches, personnes à charge et bénéficiaires des employés : nom, lien de parenté, coordonnées et, pour les personnes à charge couvertes par l’assurance maladie ou la SHA, date de naissance, sexe et numéro d’identité ou d’acte de naissance.',
            'Stagiaires, consultants et prestataires : identité et coordonnées, PIN KRA, CV et diplômes, contrat, factures, données de paiement et de retenue à la source, et journaux d’accès aux systèmes.',
            'Contacts chez nos fournisseurs et partenaires : nom, fonction, entreprise, e-mail et téléphone professionnels et, pour les fournisseurs individuels, PIN KRA, numéro d’identité et données de paiement.',
            'Visiteurs de nos bureaux : nom, numéro d’identité, téléphone, organisation, personne visitée, heures d’arrivée et de départ, et images de vidéosurveillance lorsque l’immeuble en est équipé.',
          ],
        },
      ],
    },
    {
      id: 'sensitive',
      title: '3. Données personnelles sensibles',
      blocks: [
        { p: 'Nous ne traitons des données sensibles que lorsque la loi ou l’emploi l’exige, et uniquement aux fins suivantes :' },
        {
          list: [
            'Santé : certificats d’arrêt maladie et d’aptitude des employés, dossiers d’assurance maladie et informations sur un handicap, ainsi que les informations sur un handicap que les candidats choisissent de communiquer, pour gérer les congés maladie et la couverture santé et procéder à des aménagements raisonnables.',
            'Situation familiale et matrimoniale : situation matrimoniale des employés et noms des conjoints, enfants et autres personnes à charge, pour enregistrer les proches à prévenir, affilier les personnes à charge à l’assurance maladie et à la SHA, et désigner les bénéficiaires.',
            'Sexe : uniquement le sexe, pour les employés, candidats et personnes à charge, tel qu’exigé pour les dossiers d’emploi, NSSF, SHA, KRA et d’assurance.',
            'Connexion biométrique : certains téléphones et terminaux de caisse permettent de se connecter avec une empreinte digitale ou le visage. La vérification se fait sur l’appareil. Receipters ne reçoit ni ne conserve jamais d’empreintes ou de modèles faciaux.',
          ],
        },
        {
          p: 'Nous ne collectons ni l’origine raciale ou ethnique, ni les convictions religieuses ou philosophiques, ni l’orientation sexuelle, ni les données génétiques, ni la localisation GPS en tant que données sensibles.',
        },
      ],
    },
    {
      id: 'use',
      title: '4. Pourquoi nous utilisons vos données, et sur quelle base légale',
      blocks: [
        {
          list: [
            'Pour fournir nos services en exécution de notre contrat avec vous : création de comptes, émission et conservation de reçus, fonctionnement des caisses, traitement et règlement des paiements, facturation et support.',
            'Pour respecter nos obligations légales : dossiers eTIMS et fiscaux de la KRA, contrôles anti-blanchiment sur les paiements, dossiers d’emploi, NSSF, SHA et taxe logement, et demandes des autorités.',
            'Pour nos intérêts légitimes, mis en balance avec vos droits : sécurité de nos systèmes, prévention de la fraude, amélioration de nos produits et réponse aux demandes.',
            'Avec votre consentement : e-mails marketing et newsletters, localisation facultative et cookies non essentiels. Vous pouvez retirer votre consentement à tout moment.',
          ],
        },
        { p: 'Nous ne vendons pas vos données personnelles et ne prenons pas de décisions vous concernant sur la seule base d’un traitement automatisé produisant des effets juridiques ou des effets significatifs similaires.' },
      ],
    },
    {
      id: 'share',
      title: '5. Avec qui nous les partageons',
      blocks: [
        {
          list: [
            'Les commerçants : les reçus et détails de transaction vont au commerçant chez qui vous avez acheté, et l’activité du personnel au commerçant qui vous emploie.',
            'Les prestataires qui hébergent ou exploitent nos systèmes pour notre compte, liés par des conditions de traitement des données : Amazon Web Services (hébergement), Google Cloud et Firebase (bases de données), Resend (envoi d’e-mails) et GitHub (code source).',
            'WhatsApp (Meta) : si vous choisissez de discuter avec nous sur WhatsApp, votre numéro de téléphone, votre nom et vos messages sont traités par WhatsApp selon sa propre politique de confidentialité.',
            'Les partenaires de paiement : opérateurs de mobile money, banques et processeurs de cartes, pour exécuter et régler les paiements.',
            'Les autorités : la Kenya Revenue Authority pour eTIMS, et les tribunaux, régulateurs ou la police lorsque la loi l’exige.',
            'Un acquéreur de notre activité, en cas de fusion ou de cession de Receipters, avec les mêmes protections que celles de cette politique.',
          ],
        },
      ],
    },
    {
      id: 'transfers',
      title: '6. Transferts hors du Kenya',
      blocks: [
        {
          p: 'Certains de nos prestataires stockent ou traitent des données hors du Kenya : Amazon Web Services en Irlande, et Google Cloud, Resend et GitHub aux États-Unis.',
        },
        {
          p: 'Nous ne transférons des données que dans les conditions prévues par le Data Protection Act, 2019. Chaque prestataire est lié par des conditions de traitement des données, détient des certifications de sécurité reconnues telles qu’ISO 27001 et SOC 2, et chiffre les données en transit et au repos.',
        },
      ],
    },
    {
      id: 'security',
      title: '7. Comment nous les protégeons',
      blocks: [
        {
          p: 'Les données sont chiffrées en transit (HTTPS) et au repos. Les mots de passe ne sont conservés que sous forme de hachage salé. Les comptes sont verrouillés après plusieurs mots de passe erronés, les sessions expirent et la connexion utilise des codes à usage unique. L’accès à nos systèmes est limité à des personnes nommément désignées, et chaque modification du code est revue avant sa mise en production.',
        },
        {
          p: 'Si une violation met vos données personnelles en danger, nous le notifierons à l’ODPC dans les 72 heures et vous en informerons dans les meilleurs délais, comme l’exige la loi.',
        },
      ],
    },
    {
      id: 'retention',
      title: '8. Durée de conservation',
      blocks: [
        {
          list: [
            'Données de compte et reçus : tant que votre compte est ouvert. Lorsque vous supprimez votre compte, nous les supprimons, sauf les documents que la loi nous oblige à conserver.',
            'Documents fiscaux, factures et paiements : aussi longtemps que l’exigent la loi sur les procédures fiscales (Tax Procedures Act) et la réglementation des paiements, en général cinq ans.',
            'Dossiers des employés : aussi longtemps que l’exigent le droit du travail et le droit fiscal après la fin de l’emploi.',
            'Candidatures : jusqu’à ce que le poste soit pourvu et que toute question sur la décision soit réglée, sauf si vous nous rejoignez ou nous demandez de garder votre dossier pour de futurs postes.',
            'Demandes de contact et listes marketing : jusqu’à ce que vous nous demandiez d’arrêter ou n’ayez plus besoin de notre aide.',
          ],
        },
      ],
    },
    {
      id: 'rights',
      title: '9. Vos droits',
      blocks: [
        { p: 'En vertu du Data Protection Act, 2019, vous avez le droit :' },
        {
          list: [
            'd’être informé de l’usage de vos données personnelles ;',
            'd’obtenir une copie de vos données personnelles ;',
            'de faire rectifier des données inexactes ou incomplètes ;',
            'de faire effacer vos données lorsque nous n’avons plus de raison de les conserver ;',
            'de vous opposer au traitement, y compris à des fins de marketing ;',
            'de recevoir vos données dans un format courant et de les faire transmettre à un autre service ;',
            'de retirer votre consentement à tout moment.',
          ],
        },
        {
          p: 'Écrivez à support@receipters.com ou à notre délégué à la protection des données à godira@receipters.com. Nous visons à répondre aux demandes d’accès sous 7 jours et aux demandes de rectification ou d’effacement sous 14 jours. Vous pouvez supprimer votre compte vous-même depuis la page Supprimer le compte.',
        },
        { p: 'Si vous n’êtes pas satisfait de la façon dont nous traitons vos données, vous pouvez déposer une plainte auprès de l’Office of the Data Protection Commissioner sur www.odpc.go.ke.' },
      ],
    },
    {
      id: 'children',
      title: '10. Enfants',
      blocks: [
        {
          p: 'Nos services ne s’adressent pas aux personnes de moins de 18 ans. Nous ne collectons pas sciemment les données d’un enfant sans le consentement d’un parent ou tuteur. Si vous pensez que nous détenons les données d’un enfant, écrivez à info@receipters.com et nous les supprimerons.',
        },
      ],
    },
    {
      id: 'changes',
      title: '11. Modifications de cette politique',
      blocks: [
        {
          p: 'Nous mettrons à jour cette page et sa date d’entrée en vigueur lorsque nos pratiques changeront. En cas de changement important, nous en informerons aussi les titulaires de compte par e-mail ou dans l’application.',
        },
      ],
    },
    {
      id: 'contact',
      title: '12. Nous contacter',
      blocks: [
        {
          list: [
            'Receipters Technologies Limited, Kifaru Building, bureau 12, Mombasa Road, Nairobi, Kenya',
            'Délégué à la protection des données : Gordon Odira, godira@receipters.com',
            'Demandes générales : info@receipters.com, +254 700 031512',
          ],
        },
      ],
    },
  ],
};
