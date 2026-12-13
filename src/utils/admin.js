/* Code secret du statut « Président de l'Association ».
   Le code lui-même n'est écrit nulle part : on garde seulement son empreinte SHA-256
   (ADMIN_CODE_HASH dans config.js). On calcule l'empreinte de ce que l'utilisateur
   tape et on compare. Retrouver le code à partir de l'empreinte est impossible. */

import { ADMIN_CODE_HASH } from "../config.js";

// Empreinte SHA-256 d'un texte, en hexadécimal (64 caractères)
export async function hashCode(text) {
  const bytes = new TextEncoder().encode(text.trim());
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

// Vérifie le code tapé. Renvoie "ok", "wrong" ou un code d'erreur :
// - "notSet" : aucun code n'a encore été défini (npm run admin-code)
// - "unavailable" : le navigateur ne sait pas calculer l'empreinte
//   (crypto.subtle n'existe qu'en https ou sur localhost)
export async function checkAdminCode(text) {
  if (!ADMIN_CODE_HASH) {
    return "notSet";
  }
  if (!globalThis.crypto?.subtle) {
    return "unavailable";
  }
  return (await hashCode(text)) === ADMIN_CODE_HASH ? "ok" : "wrong";
}
