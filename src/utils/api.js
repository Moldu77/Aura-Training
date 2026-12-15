/* Appels au serveur (API Aura Training) pour les comptes.
   Chaque fonction renvoie la réponse du serveur, ou lance une ApiError avec un
   code (« invalidCredentials », « offline »…) traduit par les composants
   (clés account.errors.* dans src/i18n). */

import { API_URL } from "../config.js";

// Le serveur gratuit s'endort après 15 min sans visite et met ~30 s à se
// réveiller : passé ce délai, on prévient l'utilisateur (onSlow)
const SLOW_AFTER_MS = 4000;
// Au-delà, on abandonne (réveil compris, le serveur répond bien avant)
const TIMEOUT_MS = 70000;

// Codes d'erreur que l'interface sait traduire (les autres = « unknown »)
export const KNOWN_ERRORS = [
  "offline",
  "network",
  "timeout",
  "invalidEmail",
  "passwordTooShort",
  "passwordTooLong",
  "passwordsDiffer",
  "emailTaken",
  "invalidCredentials",
  "invalidResetLink",
  "tooManyAttempts",
  "emailUnavailable",
  "unauthorized",
  "serverError",
  "conflict",
  // Face ID / empreinte (passkeys)
  "passkeyCancelled",
  "passkeyExists",
  "passkeyFailed",
  "passkeyRejected",
  "passkeyTaken",
  "unknownPasskey",
  "tooManyPasskeys",
  "reloginRequired",
];

// Erreur d'un appel au serveur, avec son code (et la réponse du serveur, ex. les
// données gagnantes d'un conflit de synchro)
export class ApiError extends Error {
  constructor(code, status = 0, data = null) {
    super(code);
    this.code = code;
    this.status = status;
    this.data = data;
  }
}

// Code d'erreur affichable (« unknown » si on ne le connaît pas)
export function errorCode(error) {
  const code = error?.code;
  return KNOWN_ERRORS.includes(code) ? code : "unknown";
}

// Appel générique. options : method, body (objet envoyé en JSON), form
// (FormData, pour un fichier), token (compte connecté), image (true = la réponse
// est une image, renvoyée en Blob), onSlow (appelée si le serveur tarde : il se réveille)
export async function apiRequest(
  path,
  { method = "GET", body, form, token, image = false, onSlow } = {},
) {
  if (navigator.onLine === false) {
    throw new ApiError("offline");
  }
  const slowTimer = onSlow ? setTimeout(onSlow, SLOW_AFTER_MS) : null;

  try {
    let response;
    try {
      response = await fetch(API_URL + path, {
        method,
        headers: {
          ...(body && { "Content-Type": "application/json" }),
          ...(token && { Authorization: "Bearer " + token }),
        },
        // FormData : le navigateur écrit lui-même l'en-tête du formulaire
        body: form ?? (body && JSON.stringify(body)),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (error) {
      // Pas de réponse du tout : réseau coupé, serveur injoignable ou trop lent
      throw new ApiError(error.name === "TimeoutError" ? "timeout" : "network");
    }

    // Image demandée et reçue : renvoyée telle quelle (204 = pas d'image)
    if (image && response.ok) {
      return response.status === 204 ? null : response.blob();
    }
    // 204 = réussi, sans contenu (ex. compte supprimé)
    const data =
      response.status === 204 ? null : await response.json().catch(() => null);
    if (!response.ok) {
      throw new ApiError(data?.error || "serverError", response.status, data);
    }
    return data;
  } finally {
    clearTimeout(slowTimer);
  }
}

// Inscription → { token, user }
export function signup(email, password, options) {
  return apiRequest("/auth/signup", {
    method: "POST",
    body: { email, password },
    ...options,
  });
}

// Connexion → { token, user }
export function login(email, password, options) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: { email, password },
    ...options,
  });
}

// Mot de passe oublié : le serveur envoie un lien par email (dans la langue
// de l'interface). Même réponse que l'email ait un compte ou non.
export function requestPasswordReset(email, language, options) {
  return apiRequest("/auth/forgot-password", {
    method: "POST",
    body: { email, language },
    ...options,
  });
}

// Nouveau mot de passe depuis le lien de l'email → { token, user }
export function resetPassword(resetToken, password, options) {
  return apiRequest("/auth/reset-password", {
    method: "POST",
    body: { token: resetToken, password },
    ...options,
  });
}

// Suppression du compte (le mot de passe est redemandé) → true
export function deleteAccount(token, password, options) {
  return apiRequest("/auth/me", {
    method: "DELETE",
    body: { password },
    token,
    ...options,
  }).then(() => true);
}

// Compte connecté, à jour → { user }
export function fetchAccount(token, options) {
  return apiRequest("/auth/me", { token, ...options });
}

// Compte enregistré sur l'appareil : { token, user } valide, sinon null
// (donnée ancienne ou abîmée = pas connecté)
export function repairAccount(saved) {
  return saved &&
    typeof saved.token === "string" &&
    typeof saved.user?.email === "string"
    ? saved
    : null;
}

/* ===== Synchronisation des données (voir utils/sync.js) ===== */

// Toutes les sections du compte, et les infos de la photo
// → { sections: { profile, planning, hunter, settings }, photo }
export function fetchSyncData(token) {
  return apiRequest("/data", { token });
}

// Envoie une section → { version, changedAt } (+ data pour la progression).
// Conflit perdu : ApiError « conflict » (409), error.data.section = version du serveur.
export function putSyncSection(token, name, { data, baseVersion, changedAt }) {
  return apiRequest("/data/" + name, {
    method: "PUT",
    body: { data, baseVersion, changedAt },
    token,
  });
}

// Photo du compte en data URL (texte, pour le localStorage), "" si aucune
export async function fetchSyncPhoto(token) {
  const blob = await apiRequest("/data/photo", { token, image: true });
  if (!blob) return "";
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new ApiError("network"));
    reader.readAsDataURL(blob);
  });
}

// Envoie la photo (data URL), ou l'enlève si photo = "" → { version, changedAt, hasPhoto }
export async function putSyncPhoto(token, photo, { baseVersion, changedAt }) {
  const form = new FormData();
  form.append("baseVersion", String(baseVersion));
  form.append("changedAt", String(changedAt));
  if (photo) {
    const blob = await (await fetch(photo)).blob();
    form.append("photo", blob, "photo.jpg");
  }
  return apiRequest("/data/photo", { method: "PUT", form, token });
}
