/* Textes de l'interface en français : mêmes clés que en.js.
   Une clé absente ici affiche le texte anglais. */

const fr = {
  language: {
    label: "Langue",
  },
  nav: {
    label: "Navigation principale",
    profile: "Profil",
    sessions: "Séances",
    stats: "Stats",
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
  // Modale de bienvenue (première ouverture de l'app)
  welcome: {
    title: "Bienvenue, futur Traqueur !",
    intro: "Voici comment fonctionne Aura Training, en 3 étapes.",
    stepCount: "Étape {n} sur {total}",
    stepsLabel: "Étapes du guide",
    goToStep: "Aller à l'étape {n}",
    previous: "← Précédent",
    next: "Suivant →",
    dismiss: "Compris, ne plus afficher",
    steps: {
      profile: {
        title: "1. Crée ta carte de profil",
        points: [
          "Appuie sur « Modifier le profil » sous ta licence de Traqueur.",
          "Renseigne ton nom, ton âge, ta taille, ton poids, ton sexe et ta discipline.",
          "Ajoute une photo depuis ta galerie ou l'appareil photo, puis fais-la glisser et zoome pour la cadrer.",
          "Note tes records (PR) : ils sont comparés aux classements mondiaux de ta catégorie pour calculer tes stats.",
        ],
      },
      planning: {
        title: "2. Suis ton planning d'entraînement",
        points: [
          "Choisis ta semaine, puis ton jour avec les onglets Lun… Dim. Rien ne change tout seul.",
          "Pour chaque exercice : séries, répétitions, charge et RPE prévus, puis ta charge et ton RPE réels.",
          "Coche chaque série terminée : la carte de l'exercice se replie. Touche-la pour la rouvrir.",
          "Coche « Fait » quand la séance est finie. Tu peux aussi importer ton programme depuis Google Sheets.",
        ],
      },
      hunter: {
        title: "3. Monte en rang : titres et défis",
        points: [
          "Tes séances calculent tes stats d'aura (Flux, Calme, Surge, Signature) et ton type, visibles dans « Stats ».",
          "Ton niveau d'aura donne ton rang, de E à S, affiché sur ta licence.",
          "Ta progression débloque des titres : un titre gagné reste à toi, même si tes stats baissent.",
          "Ouvre « Titres, emblèmes et défis » sur ta licence pour choisir ton titre et ton emblème, et suivre les 12 défis de l'Ordre.",
        ],
      },
    },
  },

  units: {
    session: { one: "{n} séance", other: "{n} séances" },
    set: { one: "{n} série", other: "{n} séries" },
    rep: { one: "{n} répétition", other: "{n} répétitions" },
    exercise: { one: "{n} exercice", other: "{n} exercices" },
    years: { one: "{n} an", other: "{n} ans" },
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
      divination: "Tu varies beaucoup ton entraînement.",
    },
    conjuration: {
      name: "Discipline",
      alt: "Discipline",
      divination: "Ton programme est précis et bien préparé.",
    },
    specialization: {
      name: "Transcendance",
      alt: "Transcendence",
      divination: "Quelque chose d'unique : tu es fort partout.",
    },
    manipulation: {
      name: "Contrôle",
      alt: "Control",
      divination: "Tu contrôles ton effort et ton rythme.",
    },
    emission: {
      name: "Endurance",
      alt: "Stamina",
      divination: "Ton aura va loin, comme tes footings.",
    },
  },

  profileCard: {
    title: "Profil du Traqueur",
    lastName: "Nom",
    firstName: "Prénom",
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
    zoom: "Zoom",
    cropHint:
      "Fais glisser la photo pour la placer dans le cadre. Pince ou utilise le zoom pour l'agrandir.",
    cropAria:
      "Position de la photo : fais-la glisser, ou utilise les flèches du clavier (+ et - pour zoomer)",
    wrongFile: "Choisis une image (JPEG, PNG, WebP…).",
    photoFormat:
      "Ce format de photo ne peut pas être lu ici. Choisis une photo JPEG ou PNG " +
      "(sur iPhone : Réglages → Appareil photo → Formats → Le plus compatible).",
    lastName: "Nom",
    firstName: "Prénom",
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
      names: "Indique ton nom et ton prénom.",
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
    copyWeek: "Copier la semaine précédente",
    deleteWeek: "Supprimer la semaine {week}",
    confirmCopy:
      "Remplacer la semaine {week} par une copie de la semaine {previous} ?",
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
    toRun: "Changer {name} en course à pied",
    toStrength: "Changer {name} en exercice de musculation",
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
    stars: { one: "{n} étoile", other: "{n} étoiles" },
    // Statut secret du créateur (licence)
    admin: {
      title: "Grand Architecte",
      specialty: "Créateur & Fondateur",
      rank: "Statut : Grand Architecte de l'Ordre des Traqueurs",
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
    },
    start: "Au départ.",
    condition: "Atteindre le rang {rank}.",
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
      "Les calculs utilisent les séries cochées. Une charge ou un RPE « réel » laissé vide " +
      "compte comme la valeur prévue. Une séance est « clôturée » quand le jour est coché « Fait ».",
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
        text: " : exercices différents cochés sur les 2 dernières semaines (20 = 100 %).",
      },
      {
        term: "Discipline",
        text: " : part des exercices de la semaine dont toutes les séries sont cochées, avec une charge réelle au moins égale à la charge prévue.",
      },
      {
        term: "Contrôle",
        text: " : part des séries cochées avec un RPE réel dans la zone de contrôle (6 à 8).",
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
        term: "Seigneur de l'Arène",
        text: " : rang A ou S et Signature ≥ 90.",
      },
      {
        term: "Maître de l'Aura",
        text: " : niveau d'aura ≥ 75, Surge ≥ 70 et Signature ≥ 70.",
      },
      { term: "Traqueur Certifié", text: " : Flux ≥ 50 et Calme ≥ 50." },
      {
        term: "Initié d'Acier",
        text: " : au moins 2 semaines complètes (toutes les séances « Fait »).",
      },
      { term: "Aspirant de la Guilde", text: " : au départ." },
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
    anonymous: "Traqueur", // nom affiché si le profil n'a ni nom ni prénom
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
