import type { PolicyDoc } from './types';

export const usFr: PolicyDoc = {
  title: 'Politique de confidentialité',
  effective: 'Date d’entrée en vigueur : 3 décembre 2026',
  intro:
    'Cette politique explique quelles informations personnelles Receipters LLC collecte via la version américaine de receipters.com et nos services aux États-Unis, pourquoi, avec qui nous les partageons, combien de temps nous les conservons, ainsi que vos choix et vos droits.',
  sections: [
    {
      id: 'who',
      title: '1. Qui sommes-nous',
      blocks: [
        {
          p: 'Receipters LLC (« Receipters », « nous ») est une société américaine située au 355 Ridgewood Ave, Suite 1, Newark, NJ 07112. Aux États-Unis, nous proposons StateProof, un service de taxe sur les ventes et de reçus pour les vendeurs en ligne, et des comptes Receipters pour conserver des reçus numériques.',
        },
        {
          p: 'StateProof dispose de sa propre notice de confidentialité sur getstateproof.com, qui couvre le site, la liste d’attente et l’application StateProof. Les visiteurs hors des États-Unis voient la version Afrique de ce site, exploitée par notre société affiliée Receipters Technologies Limited au Kenya, qui a sa propre politique de confidentialité.',
        },
      ],
    },
    {
      id: 'collect',
      title: '2. Ce que nous collectons, et auprès de qui',
      blocks: [
        {
          list: [
            'Visiteurs du site : adresse IP, localisation approximative déduite de l’IP (pays et région), informations sur le navigateur et l’appareil, pages consultées, version du site et langue choisies, et vos choix en matière de cookies. Voir notre Politique de cookies.',
            'Titulaires d’un compte Receipters : nom, adresse e-mail, téléphone, données de connexion (les mots de passe ne sont conservés que sous forme de hachage salé et la connexion utilise des codes à usage unique), les reçus que vous conservez avec le commerçant, les articles, montants, taxes et moyen de paiement, photos et PDF de reçus, et vos messages au support.',
            'Personnes qui nous contactent ou demandent une démonstration : nom, adresse e-mail, téléphone, entreprise, fonction, produit qui vous intéresse, votre message et nos réponses.',
            'Personnes qui discutent avec nous sur WhatsApp : votre numéro de téléphone, votre nom et vos messages, traités par WhatsApp selon sa propre politique de confidentialité.',
            'Candidats à un emploi : coordonnées, CV, parcours professionnel, références, prétentions salariales et notes d’entretien.',
            'Contacts chez nos fournisseurs et partenaires : nom, fonction, entreprise, e-mail et téléphone professionnels.',
          ],
        },
        {
          p: 'Via le site américain, nous ne collectons pas de numéros de sécurité sociale, de géolocalisation précise, de données biométriques ni d’informations sur la santé, l’origine, la religion ou l’orientation sexuelle.',
        },
      ],
    },
    {
      id: 'use',
      title: '3. Comment nous les utilisons',
      blocks: [
        {
          list: [
            'Pour fournir et assister votre compte et nos services, et répondre à vos questions et demandes de démonstration.',
            'Pour sécuriser nos systèmes, prévenir la fraude et les abus, et corriger les problèmes.',
            'Pour améliorer notre site et nos services.',
            'Pour vous envoyer des nouveautés et newsletters si vous les demandez. Chaque e-mail marketing contient un lien de désabonnement.',
            'Pour respecter nos obligations légales, fiscales et comptables, et répondre aux demandes légales.',
          ],
        },
      ],
    },
    {
      id: 'share',
      title: '4. Avec qui nous les partageons',
      blocks: [
        { p: 'Nous ne vendons pas vos informations personnelles et ne les partageons pas à des fins de publicité comportementale ciblée. Nous les partageons uniquement avec :' },
        {
          list: [
            'Les prestataires qui exploitent nos systèmes pour notre compte sous contrat : Amazon Web Services (hébergement), Google Cloud et Firebase (bases de données), Resend (envoi d’e-mails) et GitHub (code source).',
            'Notre société affiliée Receipters Technologies Limited au Kenya, qui assure l’ingénierie et le support client de nos services avec les mêmes protections que cette politique.',
            'WhatsApp (Meta), uniquement si vous choisissez de discuter avec nous par ce biais.',
            'Les tribunaux, régulateurs ou forces de l’ordre lorsque la loi l’exige.',
            'Un acquéreur de notre activité, en cas de fusion ou de cession de Receipters, avec les mêmes protections que cette politique.',
          ],
        },
      ],
    },
    {
      id: 'transfers',
      title: '5. Où vos informations sont conservées',
      blocks: [
        {
          p: 'Vos informations sont conservées chez nos prestataires aux États-Unis et en Irlande (Amazon Web Services, eu-west-1), et notre société affiliée peut y accéder depuis le Kenya pour le support et l’ingénierie. Où qu’elles soient traitées, elles sont protégées comme le décrit cette politique.',
        },
      ],
    },
    {
      id: 'cookies',
      title: '6. Cookies et vos choix',
      blocks: [
        {
          p: 'Nous utilisons les cookies nécessaires au fonctionnement du site et, uniquement avec votre accord, des cookies qui mémorisent vos préférences et chargent le bouton de discussion WhatsApp. Nous n’utilisons pas de cookies publicitaires ni de suivi. Vous pouvez modifier votre choix à tout moment via « Paramètres des cookies » en bas de chaque page. Notre Politique de cookies liste chaque cookie.',
        },
      ],
    },
    {
      id: 'security',
      title: '7. Comment nous les protégeons',
      blocks: [
        {
          p: 'Les informations sont chiffrées en transit (HTTPS) et au repos. Les mots de passe ne sont conservés que sous forme de hachage salé. Les comptes sont verrouillés après plusieurs mots de passe erronés, les sessions expirent et la connexion utilise des codes à usage unique. L’accès à nos systèmes est limité à des personnes nommément désignées, et chaque modification du code est revue avant sa mise en production.',
        },
        {
          p: 'Si une violation de sécurité touche vos informations personnelles, nous vous en informerons, ainsi que les autorités, comme l’exige la loi de votre État.',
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
            'Demandes de contact, de démonstration et messages au support : tant que nous en avons besoin pour vous aider, puis pendant une durée raisonnable pour nos archives.',
            'Listes marketing : jusqu’à votre désabonnement.',
            'Candidatures : jusqu’à ce que le poste soit pourvu et que toute question sur la décision soit réglée, sauf si vous nous rejoignez ou nous demandez de garder votre dossier pour de futurs postes.',
            'Documents fiscaux et comptables : aussi longtemps que l’exige la loi fiscale américaine, en général sept ans.',
          ],
        },
      ],
    },
    {
      id: 'rights',
      title: '9. Vos droits en matière de confidentialité',
      blocks: [
        { p: 'Où que vous résidiez aux États-Unis, vous pouvez nous demander de :' },
        {
          list: [
            'vous dire quelles informations personnelles nous détenons sur vous et vous en remettre une copie dans un format portable ;',
            'corriger des informations inexactes ;',
            'supprimer vos informations personnelles, sauf celles que la loi nous oblige à conserver ;',
            'cesser de vous envoyer des e-mails marketing.',
          ],
        },
        {
          p: 'Les résidents d’États dotés de lois sur la vie privée, comme la Californie, le New Jersey, le Colorado, le Connecticut, la Virginie et le Texas, peuvent aussi avoir le droit de s’opposer à la vente d’informations personnelles, à la publicité ciblée et au profilage. Nous ne pratiquons rien de tout cela.',
        },
        {
          p: 'Pour faire une demande, écrivez à support@receipters.com, ou supprimez votre compte vous-même depuis la page Supprimer le compte. Nous vérifierons votre identité grâce à l’adresse e-mail de votre compte et répondrons sous 45 jours. Vous pouvez passer par un mandataire autorisé ; nous lui demanderons la preuve de votre autorisation. Si nous refusons votre demande, vous pouvez faire appel en répondant à notre réponse, et nous traiterons l’appel sous 45 jours. Si le résultat ne vous satisfait pas, vous pouvez contacter le procureur général de votre État.',
        },
        { p: 'Nous ne vous traiterons pas différemment parce que vous exercez l’un de ces droits.' },
      ],
    },
    {
      id: 'children',
      title: '10. Enfants',
      blocks: [
        {
          p: 'Nos services s’adressent aux adultes et aux entreprises, pas aux enfants. Nous ne collectons pas sciemment d’informations personnelles auprès de personnes de moins de 13 ans. Si vous pensez que nous détenons des informations sur un enfant, écrivez à info@receipters.com et nous les supprimerons.',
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
            'Receipters LLC, 355 Ridgewood Ave, Suite 1, Newark, NJ 07112, États-Unis',
            'Demandes relatives à la vie privée : support@receipters.com',
            'Demandes générales : info@receipters.com, +1 (720) 930-2570',
          ],
        },
      ],
    },
  ],
};
