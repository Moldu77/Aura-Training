/* Connexion par Face ID, empreinte ou Windows Hello (« passkeys », norme WebAuthn).
   Le visage ou l'empreinte ne quittent jamais l'appareil : le téléphone signe un
   « défi » envoyé par le serveur, et le serveur vérifie la signature avec la clé
   publique enregistrée à l'activation. */

import {
  browserSupportsWebAuthn,
  platformAuthenticatorIsAvailable,
  startAuthentication,
  startRegistration,
} from "@simplewebauthn/browser";
import { apiRequest, ApiError } from "./api.js";

// Vrai si cet appareil a un lecteur intégré (Face ID, empreinte, Windows Hello).
// Sinon, on ne propose pas l'option : elle ne marcherait pas.
export async function canUsePasskey() {
  if (!browserSupportsWebAuthn()) return false;
  try {
    return await platformAuthenticatorIsAvailable();
  } catch {
    return false;
  }
}

// Nom de l'appareil affiché dans la liste du compte (« iPhone », « Android »…)
export function guessDeviceName() {
  const agent = navigator.userAgent;
  if (/iPhone/.test(agent)) return "iPhone";
  if (/iPad/.test(agent)) return "iPad";
  if (/Android/.test(agent)) return "Android";
  if (/Macintosh/.test(agent)) return "Mac";
  if (/Windows/.test(agent)) return "Windows";
  return "";
}

// Transforme une erreur du navigateur en code traduisible (account.errors.*)
function toPasskeyError(error) {
  if (error instanceof ApiError) return error;
  // Déjà activé sur cet appareil pour ce compte
  if (error?.code === "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED") {
    return new ApiError("passkeyExists");
  }
  // Fenêtre Face ID fermée, annulée ou restée sans réponse
  if (error?.name === "NotAllowedError" || error?.name === "AbortError") {
    return new ApiError("passkeyCancelled");
  }
  return new ApiError("passkeyFailed");
}

// Active Face ID sur cet appareil pour le compte connecté → { user }
export async function registerPasskey(token, options) {
  try {
    const optionsJSON = await apiRequest("/passkeys/register/options", {
      method: "POST",
      token,
      ...options,
    });
    const response = await startRegistration({ optionsJSON });
    return await apiRequest("/passkeys/register/verify", {
      method: "POST",
      body: { response, deviceName: guessDeviceName() },
      token,
      ...options,
    });
  } catch (error) {
    throw toPasskeyError(error);
  }
}

// Connexion avec Face ID (sans email ni mot de passe) → { token, user }
export async function loginWithPasskey(options) {
  try {
    const optionsJSON = await apiRequest("/passkeys/login/options", {
      method: "POST",
      ...options,
    });
    const response = await startAuthentication({ optionsJSON });
    return await apiRequest("/passkeys/login/verify", {
      method: "POST",
      body: { response },
      ...options,
    });
  } catch (error) {
    throw toPasskeyError(error);
  }
}

// Retire une passkey du compte (téléphone perdu…) → { user }
export function removePasskey(token, passkeyId, options) {
  return apiRequest("/passkeys/" + encodeURIComponent(passkeyId), {
    method: "DELETE",
    token,
    ...options,
  });
}
