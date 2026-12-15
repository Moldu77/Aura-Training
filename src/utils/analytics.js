/* Statistiques d'utilisation anonymes avec Umami (https://umami.is) :
   sans cookie, sans donnée personnelle (jamais le pseudo, les PR ni la photo),
   seulement des compteurs d'actions pour savoir ce qui sert ou non dans l'app.

   Réglage : l'identifiant du site Umami vient de la variable VITE_UMAMI_WEBSITE_ID
   (fichier .env.local en local, variable du dépôt UMAMI_WEBSITE_ID sur GitHub).
   Sans identifiant, rien n'est chargé ni envoyé. */

const WEBSITE_ID = import.meta.env.VITE_UMAMI_WEBSITE_ID;
const SCRIPT_URL =
  import.meta.env.VITE_UMAMI_SCRIPT_URL || "https://cloud.umami.is/script.js";

// Clé lue par Umami lui-même : "1" = ne rien envoyer (choix fait sur la page RGPD)
const OPT_OUT_KEY = "umami.disabled";

// Actions faites avant que le script d'Umami soit prêt (ex. 1re étape du guide) :
// gardées ici, puis envoyées dès qu'il est chargé (20 au plus)
const waiting = [];
const MAX_WAITING = 20;

// Vrai si les statistiques sont configurées pour ce site
export function isAnalyticsConfigured() {
  return Boolean(WEBSITE_ID);
}

// Vrai si l'utilisateur a refusé les statistiques
export function isAnalyticsRefused() {
  try {
    return localStorage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    return false;
  }
}

// Accepte (false) ou refuse (true) les statistiques, pour ce navigateur
export function setAnalyticsRefused(refused) {
  try {
    if (refused) {
      localStorage.setItem(OPT_OUT_KEY, "1");
    } else {
      localStorage.removeItem(OPT_OUT_KEY);
    }
  } catch {
    // Stockage indisponible (navigation privée stricte) : rien à faire
  }
}

// Charge le script d'Umami une seule fois, au démarrage de l'app.
// data-do-not-track : le réglage « Ne pas me pister » du navigateur est respecté.
export function loadAnalytics() {
  if (!WEBSITE_ID || document.getElementById("umami-script")) {
    return;
  }
  const script = document.createElement("script");
  script.id = "umami-script";
  script.defer = true;
  script.src = SCRIPT_URL;
  script.dataset.websiteId = WEBSITE_ID;
  script.dataset.doNotTrack = "true";
  // La fin des adresses après « # » n'est jamais envoyée (elle peut contenir le
  // secret du lien « mot de passe oublié »)
  script.dataset.excludeHash = "true";
  script.addEventListener("load", sendWaiting);
  document.head.append(script);
}

// Envoie à Umami une action (une statistique ratée ne doit jamais gêner l'app)
function send(name, data) {
  try {
    window.umami.track(name, data);
  } catch {
    // rien à faire
  }
}

// Le script vient de se charger : on envoie les actions en attente
function sendWaiting() {
  while (waiting.length > 0 && window.umami) {
    const [name, data] = waiting.shift();
    send(name, data);
  }
}

// Compte une action. name : nom court de l'événement ; data : petits détails
// non personnels (ex. { step: 2 }). Ne fait rien si les stats sont coupées.
// Script pas encore chargé : l'action attend (perdue si l'app est hors ligne).
export function track(name, data) {
  if (!WEBSITE_ID || isAnalyticsRefused()) {
    return;
  }
  if (window.umami) {
    send(name, data);
  } else if (waiting.length < MAX_WAITING) {
    waiting.push([name, data]);
  }
}

// App installée : ouverte depuis l'icône de l'écran d'accueil (iPhone et Android),
// ou installée à l'instant avec le bouton du navigateur (Android, ordinateur)
export function trackInstallation() {
  const standalone =
    window.matchMedia?.("(display-mode: standalone)").matches ||
    window.navigator.standalone === true; // ancien Safari iPhone
  if (standalone) {
    track("app_opened_installed");
  }
  window.addEventListener("appinstalled", () => track("app_installed"));
}
