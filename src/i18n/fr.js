/* Textes de l'interface en français : mêmes clés que en.js.
   Une clé absente ici affiche le texte anglais. */

const fr = {
  language: {
    label: "Langue",
  },
  nav: {
    label: "Navigation principale",
    dashboard: "Dashboard",
    training: "Training",
    account: "Compte",
    login: "Connexion",
    menu: "Menu",
  },
  // Compte (facultatif) : connexion, inscription, mot de passe oublié
  account: {
    title: "Mon compte",
    intro:
      "Le compte est facultatif : sans compte, l'app marche comme avant et tout reste enregistré sur cet appareil.",
    modeLabel: "Se connecter ou créer un compte",
    loginTab: "Se connecter",
    signupTab: "Créer un compte",
    email: "Email",
    didYouMean: "Tu voulais dire {email} ?",
    password: "Mot de passe",
    confirmPassword: "Confirme le mot de passe",
    passwordHint:
      "8 caractères minimum. Une petite phrase facile à retenir marche très bien.",
    show: "Afficher le mot de passe",
    hide: "Masquer le mot de passe",
    loginSubmit: "Se connecter",
    signupSubmit: "Créer mon compte",
    sending: "Envoi…",
    waking:
      "Le serveur se réveille (il dort quand personne ne s'en sert) : ça peut prendre jusqu'à 30 secondes…",
    forgotLink: "Mot de passe oublié ?",
    backToLogin: "Retour à la connexion",
    signedInAs: "Connecté avec",
    localNote:
      "Ton planning et ta licence restent enregistrés sur cet appareil.",
    logout: "Se déconnecter",
    passwordChanged: "Mot de passe changé : tu es connecté.",
    // Ce que le compte apporte (« Bientôt » = encore en préparation)
    benefits: {
      title: "Avec un compte",
      ranking: "Apparais dans le classement et compare-toi aux autres Hunters",
      sync: "Retrouve ton profil et ton planning sur n'importe quel appareil",
      monthlyChallenge: "Relève le défi mensuel pour gagner de l'expérience",
      monthlyRanking:
        "Grimpe dans le classement du mois grâce à ton expérience",
      faceId: "Connecte-toi d'un regard avec Face ID ou ton empreinte",
      soon: "Bientôt",
    },
    // Face ID / empreinte / Windows Hello (passkeys)
    passkey: {
      loginButton: "Connexion par Face ID / empreinte",
      toggle: "Activer Face ID / l'empreinte sur cet appareil",
      toggleHint:
        "Pour te connecter ensuite sans mot de passe. Ton visage et ton empreinte ne quittent jamais ton téléphone.",
      activating: "Activation de Face ID…",
      activated:
        "Face ID est activé : la prochaine fois, connecte-toi d'un regard ou avec ton empreinte.",
      notActivated:
        "Tu es connecté, mais Face ID n'a pas été activé. Tu pourras réessayer à ta prochaine connexion avec l'interrupteur.",
      sectionTitle: "Face ID / empreinte",
      activeHere: "Activé sur cet appareil.",
      devices: "Appareils enregistrés",
      unnamedDevice: "Appareil",
      addedOn: "ajouté le {date}",
      remove: "Retirer",
      confirmRemove:
        "Retirer cet appareil ? Il ne pourra plus se connecter avec Face ID.",
    },
    deleted:
      "Ton compte a été supprimé du serveur. Tes données restent sur cet appareil.",
    delete: {
      title: "Supprimer mon compte",
      intro:
        "Ton compte (email, mot de passe, appareils Face ID) sera effacé du serveur pour de bon. Ton planning et ta licence restent sur cet appareil.",
      submit: "Supprimer définitivement",
      confirm:
        "Supprimer ton compte pour de bon ? Impossible de revenir en arrière.",
    },
    forgot: {
      title: "Mot de passe oublié",
      intro:
        "Indique l'email de ton compte : tu vas recevoir un lien pour choisir un nouveau mot de passe.",
      submit: "Recevoir le lien",
      sent: "Si un compte existe avec {email}, un email vient de partir. Le lien est valable 1 heure. Pense à regarder dans les spams.",
    },
    reset: {
      title: "Nouveau mot de passe",
      intro: "Choisis ton nouveau mot de passe. Tu seras connecté juste après.",
      newPassword: "Nouveau mot de passe",
      submit: "Changer le mot de passe",
      missing:
        "Ce lien est incomplet. Ouvre le lien reçu par email, ou demande-en un nouveau.",
      newLink: "Demander un nouveau lien",
    },
    errors: {
      offline: "Tu es hors ligne. Reconnecte-toi à internet, puis réessaie.",
      network: "Impossible de joindre le serveur. Réessaie dans un instant.",
      timeout:
        "Le serveur met trop de temps à répondre. Réessaie dans un instant.",
      invalidEmail: "Cet email n'est pas valide.",
      passwordTooShort: "Le mot de passe doit faire au moins 8 caractères.",
      passwordTooLong:
        "Le mot de passe est trop long (72 caractères maximum, moins avec des accents ou des emojis).",
      passwordsDiffer: "Les deux mots de passe ne sont pas identiques.",
      emailTaken:
        "Un compte existe déjà avec cet email. Connecte-toi, ou utilise « Mot de passe oublié ».",
      invalidCredentials: "Email ou mot de passe incorrect.",
      wrongPassword: "Mot de passe incorrect.",
      invalidResetLink:
        "Ce lien n'est plus valable (expiré ou déjà utilisé). Demande un nouveau lien.",
      tooManyAttempts: "Trop d'essais. Attends 15 minutes avant de réessayer.",
      emailUnavailable:
        "L'envoi d'emails n'est pas encore disponible. Réessaie plus tard.",
      unauthorized: "Ta session a expiré. Reconnecte-toi.",
      serverError:
        "Le serveur a rencontré un problème. Réessaie dans un instant.",
      unknown: "Une erreur est survenue. Réessaie.",
      passkeyCancelled: "Face ID a été annulé.",
      passkeyExists: "Face ID est déjà activé sur cet appareil.",
      passkeyFailed: "Face ID n'a pas fonctionné sur cet appareil.",
      passkeyRejected: "Le serveur a refusé cette clé Face ID. Réessaie.",
      passkeyTaken: "Cette clé Face ID est déjà liée à un autre compte.",
      unknownPasskey:
        "Cette clé Face ID ne correspond à aucun compte (supprimé ?). Connecte-toi avec ton email et ton mot de passe.",
      tooManyPasskeys:
        "Trop d'appareils enregistrés (10 au maximum). Retires-en un d'abord.",
    },
  },
  theme: {
    dark: "Mode sombre",
  },
  install: "Installer l'app",
  modal: {
    close: "Fermer",
  },
  app: {
    storageFull:
      "Stockage plein : ton profil n'a pas pu être enregistré. Essaie une photo plus légère.",
    footer:
      "Aura Training · V2 (React) · Données enregistrées sur cet appareil (localStorage)",
    reset: "Effacer toutes les données",
    confirmReset:
      "Supprimer ton profil et toutes tes séances de ce navigateur ?",
    guide: "Revoir le guide",
    legalNav: "Informations légales",
    aboutLink: "À propos",
    legalLink: "Mentions légales",
    privacyLink: "Confidentialité (RGPD)",
    reportIssue: "Signaler un problème",
    newTab: "(ouvre GitHub dans un nouvel onglet)",
  },
  // Signalement d'un problème (issue GitHub préremplie)
  issue: {
    title: "[Bug] ",
    // Trame du message, une ligne par élément (jointes avec des retours à la ligne)
    body: [
      "**Ce qui se passe :**",
      "",
      "",
      "**Ce que j'attendais :**",
      "",
      "",
      "**Comment le reproduire (étapes) :**",
      "1. ",
      "2. ",
      "",
      "---",
      "Page : {page}",
      "Appareil : {device}",
    ],
  },
  // Pages « Mentions légales » et « Confidentialité (RGPD) », ouvertes depuis le pied de page
  about: {
    title: "À propos",
    intro:
      "Aura Training est un carnet d'entraînement gratuit pour le streetlifting, le powerlifting et le bodybuilding, inspiré des fiches de chasseur et du Nen.",
    creatorTitle: "Le créateur",
    creatorText:
      "Cet emblème et ce titre sont réservés au créateur d'Aura Training : ils ne peuvent pas être débloqués avec les défis.",
    projectTitle: "Le projet",
    project: [
      "Aura Training est un projet personnel, sans publicité et non commercial. Il est conçu d'abord pour le téléphone et s'installe comme une application.",
      "Tes données (profil, planning, photo) restent dans ton navigateur. Le compte est facultatif et ne garde que ton email et ton mot de passe chiffré.",
    ],
    contactTitle: "Une idée, un bug ?",
    contact:
      "Tes retours aident à améliorer le site. Tu peux signaler un problème ou proposer une idée sur GitHub (compte gratuit).",
  },
  legalPages: {
    back: "Retour à l'app",
    updated: "Dernière mise à jour : 15 décembre 2026",
    // Case de la page RGPD
    analytics: {
      title: "Ton choix pour les statistiques",
      label: "Participer aux statistiques anonymes d'utilisation",
      on: "Merci ! Tes actions sont comptées de façon anonyme pour améliorer l'app.",
      off: "Aucune statistique n'est envoyée depuis ce navigateur.",
    },
    otherPages: "Autres informations légales",
    legal: {
      title: "Mentions légales",
      sections: [
        {
          title: "Éditeur",
          paragraphs: [
            "Aura Training est un projet personnel et non commercial, édité par un particulier sous le pseudonyme « Moldu77 ».",
            "Comme le permet l'article 6, III, 2 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN), l'éditeur, qui n'agit pas à titre professionnel, ne publie pas son identité. Ses coordonnées sont connues de l'hébergeur.",
            "Directeur de la publication : l'éditeur (Moldu77).",
          ],
        },
        {
          title: "Contact",
          paragraphs: [
            "Pour toute question, signalement ou demande : ouvre un ticket (« issue ») sur le dépôt du projet : https://github.com/Moldu77/Aura-Training/issues",
          ],
        },
        {
          title: "Hébergeur",
          paragraphs: [
            "Le site est hébergé par GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis : https://github.com",
            "Les comptes (facultatifs) sont gérés par le serveur d'Aura Training, hébergé par Render Services, Inc., San Francisco, États-Unis (https://render.com), avec une base de données MongoDB Atlas de MongoDB, Inc., New York, États-Unis (https://www.mongodb.com).",
          ],
        },
        {
          title: "Propriété intellectuelle",
          paragraphs: [
            "Le code source du site est public et consultable sur GitHub. Les textes, le design, le logo et les emblèmes d'Aura Training appartiennent à l'éditeur : leur reproduction sans autorisation est interdite.",
            "Les références de rang viennent de classements publics : Official Streetlifting (https://rankings.officialstreetlifting.com/) et OpenIPF (https://www.openipf.org/). Ces données restent la propriété de leurs auteurs.",
            "Les photos et les contenus que tu ajoutes dans l'app restent les tiens. Ils ne quittent ton appareil que pour être synchronisés avec ton compte, si tu en as un.",
          ],
        },
        {
          title: "Responsabilité",
          paragraphs: [
            "Les stats, rangs et titres sont donnés à titre indicatif, pour te motiver. Ils ne remplacent pas l'avis d'un médecin ni d'un coach. Tu t'entraînes sous ta propre responsabilité : écoute ton corps et fais-toi accompagner si besoin.",
            "L'éditeur fait de son mieux pour que le site fonctionne et que ses informations soient justes, sans pouvoir le garantir. Il n'est pas responsable du contenu des sites externes vers lesquels pointent les liens.",
            "Si tu crées un compte, garde ton mot de passe pour toi et choisis-en un que tu n'utilises nulle part ailleurs. Les fonctions annoncées « Bientôt » (classement, défis mensuels) sont en préparation : leur arrivée n'est pas garantie à une date précise.",
          ],
        },
      ],
    },
    privacy: {
      title: "Confidentialité et données personnelles (RGPD)",
      intro:
        "En bref : sans compte, tes données d'entraînement restent sur ton appareil. Le compte est facultatif : si tu en crées un, une copie de tes données est gardée sur le serveur d'Aura Training pour les retrouver sur tous tes appareils. L'éditeur ne vend aucune de tes informations. Seules des statistiques anonymes d'utilisation sont comptées, et tu peux les refuser (en bas de cette page).",
      sections: [
        {
          title: "Responsable du traitement",
          paragraphs: [
            "L'éditeur du site (voir les mentions légales), joignable sur https://github.com/Moldu77/Aura-Training/issues",
          ],
        },
        {
          title: "Données utilisées par l'app",
          paragraphs: [
            "Profil : pseudo, âge, taille, poids, sexe, discipline, photo et records (PR).",
            "Entraînement : planning, séances, charges, RPE, courses, défis et titres débloqués.",
            "Réglages : langue, thème, jour affiché, lien du tableur Google Sheets et option d'import automatique.",
            "Le sexe et le poids servent uniquement à choisir ta catégorie pour calculer tes rangs (voir le bouton ⓘ du profil). Rien n'est envoyé ailleurs.",
          ],
        },
        {
          title: "Où sont-elles enregistrées ?",
          paragraphs: [
            "Ton profil, ta photo et ton entraînement sont enregistrés uniquement dans le stockage local (localStorage) de ton navigateur, sur ton appareil. Ils ne sont jamais envoyés à l'éditeur et sont propres à chaque appareil et navigateur.",
            "Si tu as un compte, une copie est aussi gardée sur le serveur pour la synchronisation (voir « Compte » plus bas).",
            "Ce stockage est nécessaire au fonctionnement de l'app : il ne demande donc pas de consentement (article 82 de la loi Informatique et Libertés).",
          ],
        },
        {
          title: "Compte (facultatif)",
          paragraphs: [
            "Si tu crées un compte, le serveur d'Aura Training enregistre : ton email, ton mot de passe chiffré avec bcrypt (personne ne peut le relire, pas même l'éditeur), la date de création du compte et celle du dernier changement de mot de passe.",
            "Si tu actives Face ID ou l'empreinte, il garde aussi, pour chaque appareil : sa clé publique, son nom (par exemple « iPhone »), la date d'ajout et celle de la dernière connexion. Ton visage et ton empreinte ne quittent jamais ton téléphone : c'est lui qui les vérifie.",
            "Données temporaires : l'empreinte chiffrée d'un lien « Mot de passe oublié » (effacée après usage ou au bout d'1 heure) et les codes à usage unique de Face ID (effacés au bout de 5 minutes).",
            "Sécurité : pour bloquer les tentatives de piratage, le serveur compte les essais de connexion par adresse IP. Ce compteur reste en mémoire 15 minutes au plus et n'est pas enregistré dans la base de données.",
            "Ton email sert uniquement à te connecter et à t'envoyer le lien « Mot de passe oublié ». Aucune newsletter, aucune publicité.",
            "Synchronisation : pour que tu retrouves tes données sur tous tes appareils, le serveur garde une copie de ton profil, de ta photo, de ton planning, de ta progression (défis, titres, emblèmes) et de tes réglages (thème, langue, lien Google Sheets et import automatique). La photo est réencodée par le serveur, sans ses métadonnées (position GPS, modèle du téléphone).",
            "La synchronisation ne fonctionne que si tu es connecté : déconnecté, plus rien n'est envoyé, et tes données restent sur cet appareil.",
            "Base légale : l'exécution du service que tu demandes en créant un compte (article 6.1.b du RGPD). Sur ton appareil, la connexion est gardée dans le stockage local pendant 30 jours au plus.",
          ],
        },
        {
          title: "Cookies et mesure d'audience",
          paragraphs: [
            "Aucun cookie, aucune publicité, aucun traceur publicitaire.",
            "Mesure d'audience anonyme avec Umami (https://umami.is), un outil open source sans cookie. Il compte les pages vues et quelques actions pour savoir ce qui sert ou non dans l'app : étapes du guide, séries cochées, séances « Fait », imports Google Sheets, PDF ou photo (réussis ou en erreur, jamais leur contenu), stories partagées, bulles ⓘ ouvertes, app installée.",
            "Ne sont jamais envoyés : ton pseudo, ta photo, ton âge, ton poids, ton sexe, tes records, ton planning ni le lien de ton tableur. Umami ne conserve pas ton adresse IP et ne permet pas de te reconnaître.",
            "Le réglage « Ne pas me pister » (Do Not Track) de ton navigateur est respecté. Tu peux aussi refuser ces statistiques à tout moment avec la case en bas de cette page.",
          ],
        },
        {
          title: "Services tiers",
          paragraphs: [
            "Statistiques : Umami Software, Inc. (service Umami Cloud) reçoit les compteurs anonymes décrits plus haut. Voir sa politique : https://umami.is/privacy",
            "Signalement d'un problème (seulement si tu l'utilises) : le lien « Signaler un problème » ouvre GitHub, où tu écris toi-même ton message avec ton compte GitHub. Le message est prérempli avec la page et le type de navigateur, que tu peux effacer avant d'envoyer.",
            "Compte (seulement si tu en crées un) : le serveur est hébergé par Render (Render Services, Inc., centre de données de Francfort, Allemagne) et la base de données par MongoDB Atlas (MongoDB, Inc., centre de données en Europe). Ces deux sociétés sont américaines : elles s'engagent à protéger les données selon les règles européennes (clauses contractuelles types de la Commission européenne). Voir leurs politiques : https://render.com/privacy et https://www.mongodb.com/legal/privacy/privacy-policy",
            "Email « Mot de passe oublié » (seulement si tu le demandes) : il est envoyé par Brevo (Sendinblue SAS, France), qui reçoit ton adresse email pour cela. Voir sa politique : https://www.brevo.com/legal/privacypolicy/",
            "Hébergement : comme tout site, GitHub Pages reçoit des données techniques (adresse IP, navigateur) pour afficher les pages et assurer la sécurité. Voir la politique de GitHub : https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement",
            "Import Google Sheets (seulement si tu l'utilises) : ton navigateur télécharge directement ton tableur depuis Google, qui reçoit alors ton adresse IP. Voir la politique de Google : https://policies.google.com/privacy",
            "Import d'un PDF ou d'une photo (seulement si tu l'utilises) : le fichier est lu sur ton appareil et n'est envoyé nulle part. La première fois, l'outil de lecture des photos (Tesseract) est téléchargé depuis jsDelivr, qui reçoit alors ton adresse IP. Voir sa politique : https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net",
            "Partage en story (seulement si tu l'utilises) : l'image est créée sur ton appareil. Elle n'est envoyée qu'au réseau social que tu choisis (Instagram, TikTok, Facebook), selon ses propres règles.",
          ],
        },
        {
          title: "Durée de conservation",
          paragraphs: [
            "Tes données restent sur ton appareil tant que tu ne les effaces pas. Safari peut effacer celles d'un site non installé après 7 jours sans visite.",
            "Compte : gardé sur le serveur tant que tu ne le supprimes pas. Un lien « Mot de passe oublié » expire au bout d'1 heure. Sur ton appareil, la connexion expire au bout de 30 jours, et changer de mot de passe déconnecte tous tes autres appareils.",
          ],
        },
        {
          title: "Tes droits",
          paragraphs: [
            "Le RGPD te donne le droit d'accéder à tes données, de les corriger, de les effacer et de les récupérer. Comme elles sont sur ton appareil, tu le fais toi-même : « Modifier le profil » pour les corriger, « Effacer toutes les données » en bas de page (ou les réglages de ton navigateur) pour les supprimer.",
            "Compte : la page Compte affiche ton email et tes appareils Face ID / empreinte ; « Retirer » supprime un appareil, et « Supprimer mon compte » efface le compte du serveur pour de bon, avec tout ce qu'il contient (données synchronisées, photo et appareils compris).",
            "Pour toute question, contacte l'éditeur (voir plus haut). Tu peux aussi adresser une réclamation à la CNIL : https://www.cnil.fr",
          ],
        },
      ],
    },
  },
  // Code secret du statut « Grand Architecte »
  adminCode: {
    title: "Code secret",
    label: "Code du Grand Architecte",
    submit: "Valider",
    errors: {
      wrong: "Code incorrect.",
      notSet: "Aucun code n'a été défini pour cette version de l'app.",
      unavailable:
        "Ce navigateur ne peut pas vérifier le code ici (il faut une adresse en https).",
    },
  },
  // Synchronisation avec le compte (hooks/useSync.js)
  sync: {
    status: {
      idle: "Synchronisation prête",
      syncing: "Synchronisation…",
      synced: "Données à jour sur ton compte",
      offline:
        "Hors ligne : tes changements seront envoyés au retour du réseau",
      error: "La synchronisation a échoué, nouvel essai dans 30 secondes",
      choice: "Synchronisation en pause : choisis quelles données garder",
    },
    at: "(à {time})",
    now: "Synchroniser maintenant",
    choose: "Choisir",
    choice: {
      title: "Ce compte a déjà des données",
      intro:
        "Cet appareil et ton compte ont chacun un profil et un planning. Lesquels veux-tu garder ? Les autres seront remplacés.",
      remoteTitle: "Sur ton compte",
      localTitle: "Sur cet appareil",
      pseudo: "Pseudo : {pseudo}",
      weeks: {
        one: "{n} semaine de planning",
        other: "{n} semaines de planning",
      },
      sessions: { one: "{n} séance faite", other: "{n} séances faites" },
      keepRemote: "Garder celles du compte",
      keepLocal: "Garder celles de cet appareil",
      note: "Dans les deux cas, les défis, titres et emblèmes débloqués sont additionnés : rien n'est perdu.",
    },
  },
  // Modale de bienvenue (première ouverture de l'app)
  welcome: {
    title: "Bienvenue dans l'Ordre !",
    haveAccount: "Déjà un compte ?",
    login: "Connecte-toi pour retrouver ta carte et ton planning",
    stepCount: "Étape {n} sur {total}",
    stepsLabel: "Étapes du guide",
    goToStep: "Aller à l'étape {n}",
    previous: "← Précédent",
    next: "Suivant →",
    finish: "Terminé",
    // Ligne « Installe l'app » de la 1re diapo, avec sa bulle ⓘ
    install: {
      text: "Installe l'app sur ton téléphone : elle s'ouvre en plein écran et marche même sans réseau.",
      button: "Comment installer l'app sur iPhone ou Android",
      title: "Installer l'app sur ton téléphone",
      iphoneTitle: "iPhone (Safari)",
      iphone: [
        "Ouvre le site dans Safari.",
        "Touche le bouton Partager (le carré avec une flèche vers le haut).",
        "Choisis « Sur l'écran d'accueil », puis « Ajouter ».",
      ],
      androidTitle: "Android (Chrome)",
      android: [
        "Ouvre le site dans Chrome.",
        "Touche « Installer l'app » en haut de la page, ou le menu ⋮ puis « Installer l'application » (ou « Ajouter à l'écran d'accueil »).",
        "Confirme avec « Installer ».",
      ],
      after:
        "L'icône Aura Training apparaît sur ton écran d'accueil. Tes données restent les mêmes, et sur iPhone l'app installée les garde même sans visite pendant longtemps.",
    },
    steps: {
      app: {
        title: "1. Aura Training, c'est quoi ?",
        points: [
          "Ton carnet d'entraînement façon fiche de personnage : streetlifting, powerlifting ou bodybuilding, et course à pied.",
          "Ta licence réunit ta photo, tes infos, tes records et ton rang.",
          "Tes données restent sur ton appareil. Le compte est facultatif : connexion en un geste avec Face ID ou ton empreinte. Il garde aussi tes données sur tous tes appareils. Bientôt : le classement et les défis mensuels.",
          "Sur téléphone, le menu ☰ en haut de l'écran mène aux pages Training et Dashboard, et à la connexion à ton compte.",
        ],
      },
      planning: {
        title: "2. Suis ton planning (page Training)",
        points: [
          "Choisis ta semaine, puis ton jour avec les onglets Lun… Dim. Rien ne change tout seul.",
          "Pour chaque exercice : séries, répétitions, charge et RPE prévus, puis tes répétitions, ta charge et ton RPE réels.",
          "Coche chaque série terminée, puis « Fait » quand la séance est finie. Tu peux la partager en story.",
          "Tu peux aussi importer ton programme depuis Google Sheets, un PDF ou une photo.",
        ],
      },
      hunter: {
        title: "3. Monte en rang (page Dashboard)",
        points: [
          "Tes séances calculent tes stats d'aura (Flux, Calme, Surge, Signature) et ton type.",
          "Tes PR sont comparés aux classements mondiaux de ta catégorie : ton rang va de E à S.",
          "Ta progression débloque des titres, des emblèmes et 12 défis : ce qui est gagné reste à toi.",
          "Dernière étape : crée ta carte de profil !",
        ],
      },
    },
    card: {
      title: "4. Crée ta carte de profil",
      intro:
        "Voici ta licence : touche un champ pour le remplir. Tu pourras tout modifier plus tard depuis le dashboard.",
      missing: "Encore à remplir : {fields}.",
      ready:
        "Ta carte est prête ! Appuie sur « Terminé » pour ouvrir ton dashboard.",
      chooseDiscipline: "Choisis ta discipline pour noter tes records.",
    },
  },

  units: {
    session: { one: "{n} séance", other: "{n} séances" },
    set: { one: "{n} série", other: "{n} séries" },
    rep: { one: "{n} répétition", other: "{n} répétitions" },
    exercise: { one: "{n} exercice", other: "{n} exercices" },
    years: { one: "{n} an", other: "{n} ans" },
    yearsShort: "ans",
  },

  days: [
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi",
    "Dimanche",
  ],
  daysShort: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],

  movements: {
    muscleUp: "Muscle-up",
    pullUp: "Traction",
    dip: "Dips",
    squat: "Squat",
    bench: "Développé couché",
    deadlift: "Soulevé de terre",
    ohp: "Développé militaire",
  },

  nenTypes: {
    enhancement: {
      name: "Puissance",
      alt: "Might",
      divination: "La force brute : tes charges mènent la danse.",
    },
    transmutation: {
      name: "Polyvalence",
      alt: "Versatility",
      divination: "Tu touches à beaucoup d'exercices différents.",
    },
    conjuration: {
      name: "Discipline",
      alt: "Discipline",
      divination: "Tu fais tout ce qui est prévu, à la charge prévue.",
    },
    specialization: {
      name: "Transcendance",
      alt: "Transcendence",
      divination: "Quelque chose d'unique : tu es fort partout.",
    },
    manipulation: {
      name: "Contrôle",
      alt: "Control",
      divination: "Tu respectes le RPE prévu : ton effort colle au programme.",
    },
    emission: {
      name: "Endurance",
      alt: "Stamina",
      divination: "Ton aura va loin, comme tes footings.",
    },
  },

  profileCard: {
    title: "Profil du Traqueur",
    pseudo: "Pseudo",
    age: "Âge",
    height: "Taille",
    weight: "Poids",
    discipline: "Discipline",
    photoOf: "Photo de profil de {name}",
    photo: "Photo de profil",
    badge: "Discipline : {name}",
    rank: "Rang de Traqueur",
    auraLevel: "Niveau d'aura {n}",
    records: "Records personnels",
    edit: "Modifier le profil",
    titles: "Titres, emblèmes et défis",
  },

  profileModal: {
    title: "Modifier le profil",
    preview: "Aperçu de la photo choisie",
    choosePicture: "Choisir ta photo",
    changePicture: "Changer ta photo",
    removePicture: "Retirer la photo",
    reframePicture: "Recadrer la photo",
    cropTitle: "Place ta photo",
    cropConfirm: "Valider",
    zoom: "Zoom",
    cropHint:
      "Fais glisser la photo pour la placer dans le cadre. Pince ou utilise le zoom pour l'agrandir.",
    cropAria:
      "Position de la photo : fais-la glisser, ou utilise les flèches du clavier (+ et - pour zoomer)",
    wrongFile: "Choisis une image (JPEG, PNG, WebP…).",
    photoFormat:
      "Ce format de photo ne peut pas être lu ici. Choisis une photo JPEG ou PNG " +
      "(sur iPhone : Réglages → Appareil photo → Formats → Le plus compatible).",
    pseudo: "Pseudo",
    age: "Âge",
    height: "Taille (cm)",
    weight: "Poids (kg)",
    sex: "Sexe",
    sexes: { male: "Homme", female: "Femme" },
    sexesPlural: { male: "hommes", female: "femmes" },
    sexInfo: {
      button: "Pourquoi indiquer ton sexe ? Explication et sources",
      title: "Pourquoi le sexe et le poids ?",
      why:
        "Tes PR sont comparés aux classements mondiaux officiels. En compétition, hommes " +
        "et femmes sont classés à part, et par catégorie de poids : à force égale, un " +
        "PR ne vaut pas la même chose selon le sexe et le poids de corps.",
      how:
        "Ton sexe et ton poids choisissent donc la bonne catégorie (par exemple hommes " +
        "-80 kg). Ils ne servent qu'à ce calcul et restent sur ton appareil.",
      levels:
        "Rang S : niveau du top 10 mondial de ta catégorie. A : top 10 % des athlètes " +
        "classés. B : top 25 %. C : la moitié. D : athlète qui débute en compétition.",
      sources: "Sources",
      streetlifting: "Streetlifting : classements Official Streetlifting",
      powerlifting:
        "Powerlifting : OpenIPF (IPF, contrôlé antidopage, sans équipement)",
      bodybuilding:
        "Bodybuilding : pas de classement de force, on reprend OpenIPF pour le squat, " +
        "le développé couché et le soulevé de terre ; le développé militaire garde ton objectif.",
    },
    sport: "Quel est ton sport ?",
    recordsLegend: "Records personnels (kg)",
    referenceClass:
      "Charge à atteindre pour chaque rang ({sex} {weightClass} kg). Seul le PR se remplit.",
    ladder: {
      you: "Toi : {value}",
      gauge: "Jauge en {movement}",
      noPr: "Indique ton PR pour voir ton rang.",
      next: "Rang {rank} · prochain : {next} à {value} (encore {diff})",
      top: "Rang S : niveau du top 10 mondial de ta catégorie !",
    },
    referenceMissing:
      "Indique ton sexe et ton poids pour voir la charge à atteindre pour chaque rang.",
    fixedGoal: "Pas de classement officiel : objectif fixe de {goal}.",
    hintNoDiscipline: "Choisis une discipline pour saisir tes records.",
    hintWeighted:
      "Mouvements lestés : indique la charge ajoutée (10 = +10 kg).",
    hintBest: "Indique ta meilleure charge pour chaque mouvement.",
    pr: "PR",
    prAria: "PR en {movement}",
    sessionsGoal: "Objectif de séances par semaine (Flux)",
    distanceGoal:
      "Objectif de course par semaine, km (Endurance, 0 = pas de course)",
    repsGoal: "Objectif de reps par semaine (Endurance si pas de course)",
    save: "Enregistrer",
    errors: {
      pseudo: "Indique ton pseudo.",
      sex: "Indique ton sexe (il choisit les classements de référence).",
      discipline: "Choisis une discipline.",
      negative:
        "L'âge, la taille, le poids et les objectifs ne peuvent pas être négatifs.",
      notNumbers: "Les PR doivent être des nombres (par exemple 37.5 ou 37,5).",
    },
  },

  sessions: {
    title: "Séances d'entraînement",
    previousWeek: "Semaine précédente",
    nextWeek: "Semaine suivante",
    chooseWeek: "Choisir une semaine",
    weekOption: "Semaine {n} / {total}",
    addWeek: "+ Ajouter une semaine",
    copyWeek: "Copier la semaine en cours",
    deleteWeek: "Supprimer la semaine en cours",
    confirmDelete: "Supprimer la semaine {week} et toutes ses séances ?",
    confirmDeleteRenumber:
      "Supprimer la semaine {week} et toutes ses séances ? Les semaines suivantes " +
      "avancent d'un numéro (la semaine {next} devient la semaine {week}).",
    lifted: "{kg} kg soulevés",
    km: "{km} km de course",
    doneCount: "{done} / {total} faites",
    weekComplete: "🎉 Toutes les séances de la semaine sont faites.",
  },

  dayTabs: {
    label: "Choisir le jour affiché",
    done: "terminé",
    toDo: "à faire",
    rest: "jour de repos",
  },

  fields: {
    name: "Exercice",
    sets: "Séries",
    reps: "Reps",
    load: "Charge (kg)",
    actualReps: "Reps réelles",
    actualLoad: "Charge réelle",
    rpe: "RPE",
    actualRpe: "RPE réel",
    comment: "Commentaire",
    distance: "Distance (km)",
    actualDistance: "Distance réelle",
    pace: "Allure (min/km)",
    actualPace: "Allure réelle",
    time: "Temps estimé",
  },
  // Exemples grisés des cases d'une course
  runPlaceholders: {
    name: "Footing",
    distance: "5",
    pace: "5:30",
    rpe: "6",
    comment: "Notes…",
  },
  placeholders: {
    name: "Traction",
    reps: "8-10",
    rpe: "7",
    comment: "Notes…",
  },

  day: {
    share: "Partager en Story",
    done: "Fait",
    doneAria: "{day}, terminé",
    restDay: "Jour de repos",
    sessionName: "Nom de la séance",
    sessionNameAria: "Nom de la séance du {day}",
    session: "Séance",
    caption: "Exercices du {day}",
    setsDone: "Séries faites",
    actions: "Actions",
    fieldAria: "{field}, exercice {n}, {day}",
    setsGroup: "Séries faites, {name}, {day}",
    exercise: "Exercice {n}",
    exerciseLower: "exercice {n}",
    setOf: "Série {i} sur {count}",
    enterSets: "Indique les séries",
    recapSets: "{done}/{count} séries faites",
    loadSign: "{field} : passer en charge négative (élastique) ou positive",
    loadSignHint:
      "Charge négative = aide d'un élastique (ex. -15 kg). Appuie pour changer le signe.",
    // Bulle ⓘ et exemple des dips, tractions et muscle-ups
    loadAssist: {
      placeholder: "ex. -15",
      button: "Pourquoi une charge négative ?",
      title: "Charge négative = élastique",
      what: "Sur les dips, tractions (pronation ou supination / chin-up) et muscle-ups, un élastique peut t'aider : note-le en charge négative. -15 = l'élastique t'enlève environ 15 kg de poids du corps.",
      how: "Le bouton ± change le signe de la charge (15 ↔ -15), pratique si ton clavier n'a pas de « − ».",
      stats:
        "Passer de -15 à -10, c'est moins d'aide : ça compte comme une progression. Une charge négative compte comme 0 kg dans le volume soulevé.",
    },
    actual: "réel {value}",
    openExercise: "{name}, terminé. Afficher l'exercice",
    deleteExercise: "Supprimer l'exercice {n} du {day}",
    addExercise: "+ Exercice",
    addExerciseAria: "Ajouter un exercice le {day}",
    addRun: "+ Course",
    addRunAria: "Ajouter une course à pied le {day}",
    runCaption: "Course à pied du {day}",
    runStatus: "Course",
    runDone: "Faite",
    runDoneAria: "Course faite, {name}, {day}",
    toRun: "{name} : exercice de musculation. Changer en course à pied",
    toStrength: "{name} : course à pied. Changer en exercice de musculation",
    // Fenêtre d'explication du bouton 🏋️ ⇄ / 🏃 ⇄ (affichée tant qu'on n'a pas coché la case)
    kindHelp: {
      title: "Musculation ou course ?",
      button:
        "Le bouton 🏋️ ⇄ ou 🏃 ⇄ montre le type de l'exercice : musculation ou course à pied. Il permet de le changer.",
      toRun:
        "« {name} » va devenir une course à pied : les champs deviennent distance, allure et RPE.",
      toStrength:
        "« {name} » va redevenir un exercice de musculation : séries, répétitions, charge et RPE.",
      kept: "Rien n'est perdu : les valeurs de l'autre type sont gardées, un nouveau toucher les fait revenir. Les séries cochées repartent à zéro.",
      hide: "Ne plus afficher ce message",
      cancel: "Annuler",
      confirmRun: "🏃 Changer en course",
      confirmStrength: "🏋️ Changer en musculation",
    },
  },

  import: {
    button: "Importer ma séance",
    chooseTitle: "Importer ma séance",
    chooseIntro: "D'où vient ta séance ?",
    sheets: "Google Sheets",
    sheetsText:
      "Ton programme dans un tableur Google, à réimporter quand il change.",
    pdf: "PDF",
    pdfText: "Un programme en PDF : envoyé par ton coach, exporté d'un site…",
    photo: "Photo",
    photoText:
      "Une photo ou une capture d'écran de ta séance (texte net, bien éclairé).",
    privacy:
      "Le PDF ou la photo est lu sur ton appareil : il n'est envoyé nulle part.",
    readingPdf: "Lecture du PDF…",
    loadingTools:
      "Préparation de la lecture… (la première fois, cela peut prendre un moment)",
    readingPhoto: "Lecture de la photo… {percent} %",
    previewTitle: "Vérifier l'import",
    previewIntro:
      "{exercises} reconnus. Vérifie avant d'importer : tu pourras tout modifier ensuite.",
    weekLabel: "Importer dans",
    currentWeek: "La semaine en cours (semaine {n})",
    newWeek: "Une nouvelle semaine",
    dayLabel: "Jour de ces exercices",
    ignored: {
      one: "{n} ligne non reconnue",
      other: "{n} lignes non reconnues",
    },
    editLater:
      "Astuce : un exercice par ligne, par exemple « Squat 4x8 100kg RPE 8 », est le mieux reconnu.",
    cancel: "Annuler",
    submit: "Importer",
    confirmReplace:
      "Les séances déjà écrites ce jour-là seront remplacées ({days}). Continuer ?",
    done: "Importé : {exercises} dans la semaine {week} ({days}).",
    errors: {
      noText:
        "Ce PDF ne contient que des images (c'est un scan). Fais une capture d'écran et choisis Photo.",
      noExercise:
        "Aucun exercice reconnu. Le mieux : un exercice par ligne, par exemple « Squat 4x8 100kg RPE 8 ».",
      offline:
        "Pas de connexion : l'outil de lecture doit être téléchargé la première fois.",
      failed: "Impossible de lire ce fichier. Essaie avec un autre.",
    },
  },

  sheets: {
    import: "Importer depuis Google Sheets",
    changeSheet: "Changer de tableur",
    notALink: "Ce lien n'est pas un lien Google Sheets.",
    importing: "Import depuis Google Sheets…",
    confirmReplace:
      "La ou les semaines {weeks} vont être remplacées par le contenu du tableur. Continuer ?",
    cancelled: "Import annulé.",
    imported: "Importé : {exercises} dans la ou les semaines {weeks}.",
    ignored: {
      one: "{n} ligne ignorée (semaine ou jour invalide).",
      other: "{n} lignes ignorées (semaine ou jour invalide).",
    },
    cannotRead:
      "Impossible de lire le tableur. Vérifie qu'il est partagé avec « Tous les utilisateurs disposant du lien » et que tu es connecté à Internet.",
    failed: "L'import a échoué : {message}",
    pasteFirst: "Colle d'abord le lien de ton Google Sheets.",
    forgotten: "Tableur oublié. Tes séances sont conservées.",
    copied: "Copié ! Dans un nouveau Google Sheet, colle-le dans la case A1.",
    copyFailed: "La copie a échoué : utilise plutôt Télécharger.",
    download: "Télécharger le modèle",
    copy: "Copier le modèle",
    step1:
      "Écris ton programme dans Google Sheets : un tableau avec les colonnes",
    step1Columns:
      "Semaine, Jour, Séance, Exercice, Séries, Reps, Charge, RPE, Commentaire",
    step1Or: ", ou un onglet par semaine nommé",
    step1Tabs: "S1, S2…",
    step2: "Dans Google Sheets :",
    share: "Partager",
    anyone: "Tous les utilisateurs disposant du lien",
    viewer: "Lecteur.",
    step3: "Copie le lien et colle-le ci-dessous.",
    linkLabel: "Lien du Google Sheets",
    auto: "Importer automatiquement à l'ouverture de l'app",
    submit: "Importer",
    submitting: "Import en cours…",
    forget: "Oublier ce tableur",
    lastImport: "Dernier import : {date}",
    columns: {
      week: "semaine",
      day: "jour",
      name: "exercice",
    },
    errors: {
      empty:
        "Le tableur est vide (il faut une ligne de titres et au moins une ligne).",
      missingColumns:
        "Colonne(s) manquante(s) : {columns}. Vérifie la première ligne de ton tableur.",
      noValidLine:
        "Aucune ligne valide : vérifie les colonnes Semaine et Jour.",
      noProgram:
        "Aucun programme trouvé. Utilise soit les colonnes Semaine, Jour, Exercice… sur un onglet, " +
        "soit un onglet par semaine nommé S1, S2… (voir le README).",
      noExercise:
        "Onglets de semaine trouvés, mais aucun exercice reconnu. Chaque jour a besoin d'une ligne " +
        "comme « Lundi — Push » suivie d'une ligne de titres « Exercice, Séries, Répétitions… ».",
    },
  },

  stats: {
    title: "Stats du Traqueur",
    auraType: "Type d'aura",
    // Onglets du bloc sur téléphone
    tabs: {
      label: "Parties des stats",
      aura: "Aura",
      pillars: "Piliers",
      lifts: "Mouvements",
    },
    typesDetail: "Détail des 6 types",
    auraLevel: "Niveau d'aura {n} · rang {rank}",
    efficiency: "eff. {n}%",
    principles: "Les 4 Piliers de l'Aura",
    // Noms des 4 piliers (jauges, sticker « Jauge d'Aura »)
    principleNames: {
      ten: "Flux",
      zetsu: "Calme",
      ren: "Surge",
      hatsu: "Signature",
    },
    smoothed: {
      one: "Flux, Calme et Surge : semaine affichée seulement (pas encore d'historique).",
      other:
        "Flux, Calme et Surge : lissés sur {n} semaines (40 % cette semaine, 60 % les précédentes).",
    },
    tenDetail: "{done} séance(s) faite(s) / {goal}",
    zetsuDetail: "{mastered}/{total} séries maîtrisées",
    renDetail: "charge {load}% du PR · RPE {rpe}%",
    mainLifts: "Mouvements principaux",
    prGoal: "(PR / niveau S de ta catégorie)",
    refClass: "réf. {weightClass} kg",
    help: "Comment l'aura est-elle calculée ?",
    gaugeValue: "{n}%, rang {rank}",
    hexagon: "Hexagone de l'aura",
    tooltip: "{name} ({alt}) : {score}% · efficacité {efficiency}%",
  },

  titles: {
    main: {
      floorMaster: "Seigneur de l'Arène",
      nenMaster: "Maître de l'Aura",
      licensed: "Traqueur Certifié",
      provisional: "Initié d'Acier",
      candidate: "Aspirant de la Guilde",
    },
    // Mêmes titres au féminin (profil « Femme »)
    mainFemale: {
      floorMaster: "Dame de l'Arène",
      nenMaster: "Maîtresse de l'Aura",
      licensed: "Traqueuse Certifiée",
      provisional: "Initiée d'Acier",
      candidate: "Aspirante de la Guilde",
    },
    stars: { one: "{n} étoile", other: "{n} étoiles" },
    // Statut secret du créateur (licence)
    admin: {
      title: "Grand Architecte",
      titleFemale: "Grande Architecte",
      specialty: "Créateur & Fondateur",
      specialtyFemale: "Créatrice & Fondatrice",
      rank: "Statut : Grand Architecte de l'Ordre des Traqueurs",
      rankFemale: "Statut : Grande Architecte de l'Ordre des Traqueurs",
    },
    // Condition pour débloquer chaque titre (modale « Titres, emblèmes et défis »)
    conditions: {
      candidate: "Au départ.",
      provisional:
        "Au moins 2 semaines complètes (toutes les séances « Fait »).",
      licensed: "Flux ≥ 50 et Calme ≥ 50.",
      nenMaster: "Niveau d'aura ≥ 75, Surge ≥ 70 et Signature ≥ 70.",
      floorMaster: "Rang A ou S et Signature ≥ 90.",
    },
  },

  titlesModal: {
    title: "Titres, emblèmes et défis",
    titlesLegend: "Ton titre de Traqueur",
    titlesHint:
      "Choisis le titre affiché sur ta licence. Un titre atteint une fois reste débloqué, même si tes stats baissent.",
    auto: "Automatique",
    autoDesc: "Ton meilleur titre du moment : {title}.",
    current: "actuel",
    emblemsLegend: "Ton emblème",
    emblemsHint:
      "Choisis l'emblème affiché sur ta licence. Chaque rang atteint débloque son emblème (et ceux d'en dessous), pour toujours.",
    autoEmblemDesc: "Celui de ton rang actuel : {rank}.",
    autoLegendDesc: "La Couronne des Douze, tes 12 défis réussis.",
    adminEmblem:
      "Affiché sur ta licence tant que le statut de Grand Architecte est activé.",
  },
  // Emblèmes de rang (modale « Titres, emblèmes et défis »)
  emblems: {
    names: {
      E: "Acier brut",
      D: "Bronze",
      C: "Argent",
      B: "Platine azur",
      A: "Or et rubis",
      S: "Or royal",
      admin: "Cœur de l'Architecte",
      legend: "Couronne des Douze",
    },
    start: "Au départ.",
    condition: "Atteindre le rang {rank}.",
    legendCondition: "Réussir les {n} défis de l'Ordre.",
  },
  // Bulle « i » à côté de « Ton emblème »
  emblemsInfo: {
    button: "Comment débloquer les emblèmes",
    title: "Comment obtenir un emblème ?",
    ranks:
      "Emblèmes de rang (E à S) : ton rang dépend de ton niveau, calculé avec tes stats. Atteindre un rang débloque son emblème et tous ceux d'en dessous. Le E est offert dès le départ.",
    forever:
      "Un emblème débloqué le reste pour toujours, même si ton rang baisse ensuite.",
    legend:
      "Couronne des Douze : l'emblème spécial, réservé à celles et ceux qui réussissent les 12 défis de l'Ordre (liste plus bas).",
    auto: "« Automatique » affiche l'emblème de ton rang actuel, ou la Couronne des Douze dès qu'elle est débloquée.",
  },

  challengesPanel: {
    title: "Défis de l'Ordre",
    count: "({n} / {total})",
    unlocked: "débloqué",
    locked: "verrouillé",
  },

  challenges: {
    week_perfect: {
      name: "Épreuve d'Endurance",
      text: "Toutes les séances prévues d'une semaine cochées « Fait ».",
    },
    streak_4w: {
      name: "Ascension de l'Arène",
      text: "4 semaines d'affilée avec au moins 3 séances « Fait ».",
    },
    zetsu_master: {
      name: "Maître du Calme",
      text: "Calme à 90 % ou plus sur une semaine d'au moins 3 séances « Fait ».",
    },
    precision_100: {
      name: "Précision Chirurgicale",
      text: "Une séance « Fait » où chaque exercice a sa charge réelle égale à la charge prévue et un RPE réel au plus égal au RPE prévu.",
    },
    limit_breaker: {
      name: "Briseur de Limites",
      text: "Une série à RPE 9,5 ou plus dans une séance « Fait ».",
    },
    progressive_overload: {
      name: "Surcharge Progressive",
      text: "Charge réelle en hausse sur 3 exercices par rapport à la semaine précédente.",
    },
    greed_island: {
      name: "Camp d'Entraînement",
      text: "Une séance « Fait » d'au moins 20 séries cochées.",
    },
    vow_condition: {
      name: "Serment de Force",
      text: "Une séance « Fait » avec un RPE réel moyen de 8,5 ou plus.",
    },
    new_pr: {
      name: "Nouveau Record (PR)",
      text: "Battre un ancien PR sur un mouvement principal (dans « Modifier le profil »).",
    },
    nen_versatility: {
      name: "Polyvalence de l'Aura",
      text: "Au moins 3 mouvements principaux au rang A (75 %).",
    },
    hatsu_awakening: {
      name: "Éveil de la Signature",
      text: "Un mouvement principal au niveau S : le top 10 mondial de ta catégorie.",
    },
    chimera_force: {
      name: "Force des Titans",
      text: "10 000 kg soulevés (reps × charge réelle) sur une seule séance « Fait ».",
    },
  },

  nenHelp: {
    title: "Comment l'aura est-elle calculée ?",
    dataText:
      "Les calculs utilisent les séries cochées. Des reps, une charge ou un RPE « réels » laissés vides " +
      "comptent comme la valeur prévue. Une séance est « clôturée » quand le jour est coché « Fait ».",
    typeTitle: "Type d'aura",
    typeText:
      "Chaque type d'aura correspond à une qualité de ton entraînement. Ton type est le plus " +
      "élevé. Comme sur l'hexagone de l'aura, tu es efficace à 100 % dans ton type, 80 % " +
      "dans les deux voisins, 60 % dans les deux suivants et 40 % dans l'opposé. La " +
      "Transcendance reste à 0 % sauf si c'est ton type.",
    types: [
      {
        term: "Puissance",
        text: " : moyenne des jauges de tes mouvements principaux (PR comparé aux classements mondiaux de ta catégorie).",
      },
      {
        term: "Endurance",
        text: " : distance courue dans la semaine ÷ ton objectif de course. Avec un objectif de course à 0 : reps cochées de la semaine ÷ ton objectif de reps (150 par défaut).",
      },
      {
        term: "Polyvalence",
        text: " (la variété) : combien d'exercices différents tu as faits sur les 2 dernières semaines (au moins une série cochée). Un exercice refait plusieurs fois ne compte qu'une fois. 20 exercices différents = 100 %, 10 = 50 %.",
      },
      {
        term: "Discipline",
        text: " (suivre son programme) : un exercice est réussi quand toutes ses séries prévues sont cochées et que tu as soulevé au moins la charge prévue (charge réelle vide = charge prévue). Score = exercices réussis ÷ exercices prévus cette semaine. Exemple : 8 réussis sur 10 = 80 %.",
      },
      {
        term: "Contrôle",
        text: " (respecter le RPE prévu) : le RPE note la difficulté d'un exercice de 1 à 10 (10 = impossible de faire une rep de plus). Pour chaque exercice fait qui a un RPE prévu, on compare ton RPE réel au RPE prévu. Il est respecté s'il est dans la fourchette prévue (« 6-7 » = de 6 à 7) ou à un demi-point près (« 8 » = de 7,5 à 8,5). RPE réel vide = respecté. Jusqu'à 3 écarts dans la semaine, tu restes à 100 %. À partir du 4e, la baisse double à chaque écart : 4 écarts = 95 %, 5 = 90 %, 6 = 80 %, 7 = 60 %, 8 = 20 %, 9 ou plus = 0 %. Aucun exercice fait avec un RPE prévu = 0 %.",
      },
      {
        term: "Transcendance",
        text: " : ton score le plus bas parmi les cinq autres. Elle devient ton type seulement si les cinq atteignent 80 %.",
      },
    ],
    principlesTitle: "Les 4 Piliers de l'Aura",
    smoothingText:
      "Flux, Calme et Surge sont lissés pour ne pas retomber à 0 chaque lundi : 40 % pour la " +
      "semaine affichée + 60 % pour la moyenne des 3 semaines actives d'avant (ou de " +
      "celles qui existent).",
    principles: [
      {
        term: "Flux",
        text: " (garder l'aura, régularité) : séances « Fait » ÷ ton objectif de séances par semaine.",
      },
      {
        term: "Calme",
        text: " (retenir l'aura, gestion de la fatigue) : part des séries cochées « maîtrisées », c'est-à-dire avec un RPE réel au plus égal au RPE prévu + 0,5 (RPE prévu vide = 8). Aucune série cochée = 0.",
      },
      {
        term: "Surge",
        text: " (libérer l'aura, intensité) : le plus haut entre la charge réelle max ÷ PR (moyenne des mouvements principaux faits) et le RPE réel moyen ÷ 10.",
      },
      {
        term: "Signature",
        text: " (capacité personnelle) : la jauge de ton meilleur mouvement, ta technique signature.",
      },
    ],
    rankTitle: "Niveau d'aura et rang",
    rankText:
      "Le niveau d'aura est la moyenne des quatre piliers. Il donne ton rang : S dès " +
      "90, A dès 75, B dès 60, C dès 40, D dès 20, E en dessous.",
    titlesTitle: "Titre de Traqueur",
    titlesText:
      "Affiché sur ta licence avec tes étoiles. Par défaut, c'est le premier titre dont tu remplis les conditions. Un titre atteint reste débloqué, et tu peux choisir celui à afficher dans « Titres, emblèmes et défis » :",
    titles: [
      {
        term: "Seigneur / Dame de l'Arène",
        text: " : rang A ou S et Signature ≥ 90.",
      },
      {
        term: "Maître / Maîtresse de l'Aura",
        text: " : niveau d'aura ≥ 75, Surge ≥ 70 et Signature ≥ 70.",
      },
      {
        term: "Traqueur Certifié / Traqueuse Certifiée",
        text: " : Flux ≥ 50 et Calme ≥ 50.",
      },
      {
        term: "Initié / Initiée d'Acier",
        text: " : au moins 2 semaines complètes (toutes les séances « Fait »).",
      },
      { term: "Aspirant / Aspirante de la Guilde", text: " : au départ." },
    ],
    starsTitle: "Étoiles",
    stars: [
      {
        term: "★",
        text: " : un mouvement principal au niveau S et rang C ou plus.",
      },
      {
        term: "★★",
        text: " : ★, Flux ≥ 80, 8 semaines complètes et 3 défis débloqués.",
      },
      {
        term: "★★★",
        text: " : ★★, tous les mouvements principaux au niveau S et rang S.",
      },
    ],
    emblemsTitle: "Emblèmes de rang",
    emblemsText:
      "Chaque rang atteint débloque son emblème (et ceux d'en dessous), pour toujours. " +
      "Plus le rang est haut, plus l'emblème est orné et animé. Choisis celui affiché sur " +
      "ta licence dans « Titres, emblèmes et défis ». Les animations s'arrêtent si ton " +
      "téléphone demande de réduire les animations.",
    emblems: [
      { term: "E · Acier brut", text: " : losange, croix X et 4 gemmes." },
      { term: "D · Bronze", text: " : + cadre carré." },
      { term: "C · Argent", text: " : + reflet argenté et lévitation douce." },
      {
        term: "B · Platine azur",
        text: " : + croix renforcée et orbite d'aura cyan qui gravite.",
      },
      {
        term: "A · Or et rubis",
        text: " : + couronne de laurier, orbite rapide et gemmes qui scintillent.",
      },
      {
        term: "S · Or royal",
        text: " : + double orbite inversée et étincelles d'aura violette.",
      },
      {
        term: "XII · Couronne des Douze",
        text: " : emblème spécial des 12 défis réussis. Couleurs d'aurore, couronne de 12 gemmes qui scintillent tour à tour, une par défi.",
      },
    ],
    challengesText:
      "Les 12 défis de l'Ordre se débloquent tout seuls quand tu les réussis, et " +
      "restent débloqués. Retrouve-les dans « Titres, emblèmes et défis », sur ta licence.",
  },
  story: {
    title: "Partager en Story",
    templatesLabel: "Modèle de sticker",
    templates: {
      compact: "Compact",
      license: "Licence de Traqueur",
      aura: "Jauge d'Aura",
    },
    previewLabel: "Aperçu du sticker « {template} » (fond transparent)",
    sessionOf: "Séance du {day}",
    pr: "★ PR",
    volume: "Volume",
    sets: "Séries",
    aura: "Aura",
    intensity: "Intensité",
    rpe: "RPE {n}",
    bodyweight: "PDC",
    more: { one: "+ {n} autre exercice", other: "+ {n} autres exercices" },
    auraLevel: "Aura · Rang {rank}",
    summary: "{result} · {n} séries",
    distance: "Distance",
    pace: "Allure /km",
    hybrid: "Séance hybride",
    run: "Course",
    setsCount: { one: "{n} série", other: "{n} séries" },
    anonymous: "Traqueur", // nom affiché si le profil n'a pas de pseudo
    platforms: {
      instagram: "Instagram",
      tiktok: "TikTok",
      facebook: "Facebook",
    },
    copy: "Copier le sticker",
    close: "Fermer",
    working: "Création de l'image…",
    copied: "Sticker copié ! Colle-le dans ta Story.",
    downloaded: "Image téléchargée : ajoute-la à ta Story comme sticker.",
    // Sur ordinateur, après l'ouverture du réseau dans un nouvel onglet
    computerHint: {
      instagram:
        "Image enregistrée ✓ Instagram s'ouvre dans un nouvel onglet : clique sur « Créer » et choisis l'image. (Les Stories ne se publient que depuis l'appli du téléphone.)",
      tiktok:
        "Image enregistrée ✓ TikTok s'ouvre dans un nouvel onglet : choisis l'image dans la page de publication.",
      facebook:
        "Image enregistrée ✓ Facebook s'ouvre dans un nouvel onglet : choisis « Story photo » puis l'image.",
    },
    failed: "Impossible de créer l'image. Réessaie.",
    shareText: "{session} terminée : {result} 💪",
  },
};

export default fr;
