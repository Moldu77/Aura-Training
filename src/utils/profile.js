/* Vérification et mise au propre d'un brouillon de profil (guide de bienvenue).
   Fonctions pures : elles renvoient des codes, traduits dans les composants. */

import { DISCIPLINES } from "../config.js";
import { isDecimal, toNumber } from "./format.js";
import { SEXES } from "./references.js";

const isBlank = (value) => String(value ?? "").trim() === "";

// Champs obligatoires encore vides, dans l'ordre de la carte.
// Codes : lastName, firstName, sex, discipline (clés de traduction des étiquettes).
export function getMissingFields(draft) {
  const missing = [];
  if (isBlank(draft.lastname)) missing.push("lastName");
  if (isBlank(draft.firstname)) missing.push("firstName");
  if (!SEXES.includes(draft.sex)) missing.push("sex");
  if (!(draft.discipline in DISCIPLINES)) missing.push("discipline");
  return missing;
}

// Première erreur de saisie (code de profileModal.errors), ou "" si tout va bien.
// Seuls les PR du sport choisi comptent : on peut changer de discipline sans vider
// les autres champs.
export function getDraftError(draft) {
  const numbers = [draft.age, draft.height, draft.weight];
  if (
    numbers.some(
      (value) => !isBlank(value) && (!isDecimal(value) || toNumber(value) < 0),
    )
  ) {
    return "negative";
  }
  const movements = DISCIPLINES[draft.discipline]?.movements ?? [];
  const records = movements.map((movement) => draft.records?.[movement.id]);
  if (records.some((value) => !isBlank(value) && !isDecimal(value))) {
    return "notNumbers";
  }
  return "";
}

// Profil prêt à enregistrer : noms sans espaces autour, « 37,5 » écrit « 37.5 »
export function cleanProfile(draft) {
  const withDot = (value) =>
    String(value ?? "")
      .trim()
      .replace(",", ".");
  return {
    ...draft,
    lastname: draft.lastname.trim(),
    firstname: draft.firstname.trim(),
    age: withDot(draft.age),
    height: withDot(draft.height),
    weight: withDot(draft.weight),
    records: Object.fromEntries(
      Object.entries(draft.records ?? {}).map(([id, value]) => [
        id,
        withDot(value),
      ]),
    ),
  };
}
