/* Configuration de l'application : valeurs fixes utilisées partout */

// Chemin de base des fichiers publics (icônes, modèle CSV).
// Vite le remplit selon l'hébergement ("/" en local, "/Aura-Training/" sur GitHub Pages).
const BASE = import.meta.env.BASE_URL;

// Langues de l'interface. Les textes sont dans src/i18n/en.js et src/i18n/fr.js.
// short = texte du bouton, name = nom lu par les lecteurs d'écran (dans sa langue)
export const LANGUAGES = [
  { id: "en", short: "EN", name: "English" },
  { id: "fr", short: "FR", name: "Français" },
];

// Chaque discipline a un libellé et ses mouvements principaux (son emblème : SpecialtyEmblem.jsx).
// Le nom des mouvements est traduit (clé movements.<id> dans src/i18n).
// "weighted: true" = mouvement au poids du corps : le PR est la charge AJOUTÉE (+10 kg).
// "goal" = objectif par défaut (palier maximum de la jauge), modifiable dans le profil.
export const DISCIPLINES = {
  streetlifting: {
    label: "Streetlifting",
    movements: [
      { id: "muscleUp", weighted: true, goal: 40 },
      { id: "pullUp", weighted: true, goal: 100 },
      { id: "dip", weighted: true, goal: 140 },
      { id: "squat", weighted: false, goal: 220 },
    ],
  },
  powerlifting: {
    label: "Powerlifting",
    movements: [
      { id: "squat", weighted: false, goal: 250 },
      { id: "bench", weighted: false, goal: 180 },
      { id: "deadlift", weighted: false, goal: 300 },
    ],
  },
  bodybuilding: {
    label: "Bodybuilding",
    movements: [
      { id: "bench", weighted: false, goal: 140 },
      { id: "squat", weighted: false, goal: 180 },
      { id: "deadlift", weighted: false, goal: 220 },
      { id: "ohp", weighted: false, goal: 90 },
    ],
  },
};

// Les 7 jours (lundi = 0). Leurs noms affichés sont traduits (clés days / daysShort).
export const DAYS_IN_WEEK = 7;

// Colonnes d'une ligne d'exercice (ordre d'affichage dans le tableau).
// Titre et exemple de chaque colonne : clés fields.<key> et placeholders.<key>.
export const EXERCISE_FIELDS = [
  { key: "name", type: "text" },
  { key: "sets", type: "number", min: 0, step: 1 },
  { key: "reps", type: "text" },
  // Reps vraiment faites (vide = les reps prévues, montrées en grisé)
  { key: "actualReps", type: "text", inputMode: "decimal", actualOf: "reps" },
  // Champ texte (et non "number") : un champ "number" refuse la virgule dans une page
  // en anglais, donc "37,5" était effacé. inputMode garde le clavier numérique sur téléphone.
  { key: "load", type: "text", inputMode: "decimal" },
  // actualOf = valeur réellement faite, à côté de la valeur prévue (montrée en grisé)
  { key: "actualLoad", type: "text", inputMode: "decimal", actualOf: "load" },
  { key: "rpe", type: "text" },
  { key: "actualRpe", type: "text", inputMode: "decimal", actualOf: "rpe" },
  { key: "comment", type: "text" },
];

// Colonnes d'une course à pied (kind: "run") : distance et allure à la place
// des séries, reps et charges. Titres : clés fields.<key>.
export const RUN_FIELDS = [
  { key: "name", type: "text" },
  { key: "distance", type: "text", inputMode: "decimal" },
  {
    key: "actualDistance",
    type: "text",
    inputMode: "decimal",
    actualOf: "distance",
  },
  // Allure en min/km : « 5:30 »
  { key: "pace", type: "text" },
  { key: "actualPace", type: "text", actualOf: "pace" },
  { key: "rpe", type: "text" },
  { key: "actualRpe", type: "text", inputMode: "decimal", actualOf: "rpe" },
  { key: "comment", type: "text" },
];

// Cases « série faite » : au plus 20 cases par exercice (au-delà, la ligne devient illisible)
export const MAX_SET_BOXES = 20;

// Les 6 types de Nen dans l'ordre de l'hexagone (sens des aiguilles d'une montre,
// en partant du haut). Noms et « test du verre d'eau » : clés nenTypes.<id> dans src/i18n.
export const NEN_TYPES = [
  { id: "enhancement" },
  { id: "transmutation" },
  { id: "conjuration" },
  { id: "specialization" },
  { id: "manipulation" },
  { id: "emission" },
];

// Les titres de Hunter, du plus bas au plus haut (noms : clés titles.main.<id>).
// Un titre atteint une fois reste débloqué : l'utilisateur peut le choisir.
export const HUNTER_TITLES = [
  "candidate",
  "provisional",
  "licensed",
  "nenMaster",
  "floorMaster",
];

// Les emblèmes de rang, du plus bas au plus haut (dessins : components/HunterEmblem.jsx).
// Atteindre un rang débloque son emblème et ceux d'en dessous, pour toujours.
export const HUNTER_EMBLEMS = ["E", "D", "C", "B", "A", "S"];

// Emblème spécial « Couronne des Douze » : débloqué en réussissant les 12 défis.
// ALL_EMBLEMS : tous les emblèmes qu'on peut débloquer, dans l'ordre d'affichage.
export const LEGEND_EMBLEM = "legend";
export const ALL_EMBLEMS = [...HUNTER_EMBLEMS, LEGEND_EMBLEM];

// Les 12 défis de l'Association des Hunters, détectés automatiquement
// (règles dans utils/nenCalculator.js, noms et descriptions : clés challenges.<id> dans src/i18n)
export const CHALLENGES = [
  "week_perfect",
  "streak_4w",
  "zetsu_master",
  "precision_100",
  "limit_breaker",
  "progressive_overload",
  "greed_island",
  "vow_condition",
  "new_pr",
  "nen_versatility",
  "hatsu_awakening",
  "chimera_force",
];

// Mots-clés pour reconnaître les mouvements principaux dans les noms d'exercices
export const MOVEMENT_KEYWORDS = {
  muscleUp: ["muscle-up", "muscle up", "muscleup"],
  pullUp: ["traction", "pull-up", "pull up", "pullup", "chin-up"],
  dip: ["dip"],
  squat: ["squat"],
  bench: ["bench", "developpe couche"],
  deadlift: ["deadlift", "souleve de terre"],
  ohp: ["overhead press", "developpe militaire", "ohp"],
};

// Dépôt GitHub public du projet (sert au lien « Signaler un problème »)
export const REPO_URL = "https://github.com/Moldu77/Aura-Training";

// Signalement d'un problème : nouvelle « issue » sur le dépôt GitHub du projet
// (lien en bas de page ; il faut un compte GitHub, gratuit)
export const ISSUES_URL = REPO_URL + "/issues/new";

// Créateur du site, montré sur la page « À propos » avec l'emblème et le titre
// de Grand Architecte. Écrit dans le code : personne ne peut prendre sa place.
// sex : "" (textes au masculin) ou "female"
export const CREATOR = { pseudo: "Moldu77", sex: "" };

// Longueur maximale d'un pseudo (il doit tenir sur la licence et la story)
export const PSEUDO_MAX_LENGTH = 24;

// Mouvements au poids du corps : la charge peut être négative (élastique qui aide,
// ex. -15 kg). Le bouton ± apparaît à côté de leurs charges dans le planning.
export const ASSISTED_MOVEMENTS = ["muscleUp", "pullUp", "dip"];
// Autres noms acceptés pour l'élastique : tractions supination écrites « chin up »
// (« Tractions supination » et « Chin-up » sont déjà reconnus par le mot-clé des tractions).
// Pas « supination » seul : un curl supination ne se fait pas à l'élastique.
export const ASSISTED_EXTRA_KEYWORDS = ["chin up", "chinup"];

// Les mots qui montrent qu'un exercice n'est PAS le mouvement principal
export const MOVEMENT_EXCLUSIONS = [
  "poids du corps",
  "technique",
  "bulgare",
  "jump",
];

// Noms de colonnes acceptés dans Google Sheets (minuscules, sans accents)
export const COLUMN_ALIASES = {
  week: ["week", "semaine", "sem"],
  day: ["day", "jour"],
  title: ["session", "seance", "session name", "nom de la seance"],
  name: ["exercise", "exercice", "exo"],
  sets: ["sets", "series", "serie"],
  reps: ["reps", "repetitions", "rep", "repetition"],
  load: ["load", "charge", "load (kg)", "charge (kg)", "kg", "poids"],
  rpe: ["rpe"],
  comment: [
    "comment",
    "comments",
    "commentaire",
    "commentaires",
    "notes",
    "note",
    "variante",
    "variant",
    "point faible variante",
  ],
  rest: ["rest", "repos", "recup", "recuperation"],
  actual: [
    "actual",
    "actual load",
    "reel",
    "charge reelle",
    "charge reelle (kg)",
    "done",
  ],
  actualRpe: ["actual rpe", "rpe reel"],
  actualReps: [
    "actual reps",
    "reps reelles",
    "reps reels",
    "reps reel",
    "repetitions reelles",
  ],
  // Course à pied
  distance: ["distance", "distance (km)", "km"],
  actualDistance: ["actual distance", "distance reelle", "km reels"],
  pace: ["pace", "allure", "allure (min/km)", "pace (min/km)"],
  actualPace: ["actual pace", "allure reelle"],
  minReps: ["reps min", "min reps"],
};

// Noms de jours acceptés : lundi = 0 … dimanche = 6
export const DAY_ALIASES = [
  ["monday", "mon", "lundi", "lun"],
  ["tuesday", "tue", "mardi", "mar"],
  ["wednesday", "wed", "mercredi", "mer"],
  ["thursday", "thu", "jeudi", "jeu"],
  ["friday", "fri", "vendredi", "ven"],
  ["saturday", "sat", "samedi", "sam"],
  ["sunday", "sun", "dimanche", "dim"],
];

// Empreinte SHA-256 du code secret « Président de l'Association » (jamais le code lui-même).
// Pour choisir ou changer le code : npm run admin-code (la commande remplit cette ligne).
// Vide = aucun code défini, le statut ne peut pas être activé.
export const ADMIN_CODE_HASH =
  "b9b9027f73184abbf22c278595afd17d65c4d167daea1722d7c585e1b3551285";

export const STORAGE_KEYS = {
  profile: "dashboard-training-profile",
  planning: "dashboard-training-planning",
  sync: "dashboard-training-sync",
  day: "dashboard-training-day", // jour choisi : 0 (lundi) à 6 (dimanche)
  // progression : { unlockedChallenges, unlockedTitles, selectedTitle (null = automatique) }
  hunter: "dashboard-training-hunter",
  theme: "dashboard-training-theme", // "light" ou "dark"
  language: "dashboard-training-language", // "en" ou "fr"
  // true quand l'utilisateur a cliqué « Compris, ne plus afficher » sur le guide de bienvenue
  welcomeHidden: "dashboard-training-welcome-hidden",
  // true = statut secret « Président de l'Association » activé sur cet appareil
  admin: "dashboard-training-admin",
  // compte connecté sur cet appareil : { token, user } (null = pas connecté)
  account: "dashboard-training-account",
  // comptes qui ont activé Face ID / l'empreinte SUR CET APPAREIL : [id, …]
  // (pour ne plus proposer l'activation, et l'afficher « activé » dans le compte)
  passkeys: "dashboard-training-passkeys",
  // true = « Ne plus afficher » coché dans l'explication du bouton musculation / course
  kindHelpHidden: "dashboard-training-kind-help-hidden",
  // Synchro avec le compte : versions, empreintes et envois en attente (utils/sync.js)
  syncState: "dashboard-training-sync-state",
};

// Réglages Google Sheets par défaut (clé STORAGE_KEYS.sync) : lien du tableur,
// import automatique à l'ouverture, date du dernier import (propre à l'appareil)
export const EMPTY_SHEET_SETTINGS = {
  url: "",
  syncOnLoad: false,
  lastSync: "",
};

// Adresse du serveur (API) pour les comptes. En local, on peut viser un serveur
// lancé sur le PC avec VITE_API_URL=http://localhost:3000/api dans .env.local
export const API_URL =
  import.meta.env.VITE_API_URL || "https://aura-training-api.onrender.com/api";

// Longueur minimum d'un mot de passe (même règle que le serveur)
export const PASSWORD_MIN_LENGTH = 8;

// Adresses des pages du compte. « reset » doit rester identique à celle du lien
// envoyé par email par le serveur (routes/auth.js du dépôt Aura-Training-API).
export const ACCOUNT_PATHS = {
  account: "/compte",
  forgot: "/mot-de-passe-oublie",
  reset: "/reinitialiser-mot-de-passe",
};

// Photo de profil : carré de 1080 px au maximum, en JPEG qualité 0,9.
// Assez net pour un écran de téléphone, et léger pour le localStorage (≈ 150 à 400 Ko).
export const MAX_PHOTO_SIZE = 1080;
export const PHOTO_QUALITY = 0.9;

export const TEMPLATE_URL = BASE + "template-program.csv";
