/* Rang des mouvements principaux d'après les références officielles
   (classements mondiaux : voir src/data/liftReferences.js). Fonctions pures. */

import {
  LIFT_REFERENCES,
  REFERENCE_SCORES,
  REFERENCE_SOURCES,
} from "../data/liftReferences.js";
import { toNumber } from "./format.js";

export const SEXES = ["male", "female"];

// Table de références de la discipline. Le bodybuilding n'a pas de classement officiel :
// il reprend celles du powerlifting pour le squat, le développé couché et le soulevé de
// terre (le développé militaire garde l'objectif personnel).
function getTable(discipline) {
  const source = discipline === "bodybuilding" ? "powerlifting" : discipline;
  return LIFT_REFERENCES[source]
    ? { source, table: LIFT_REFERENCES[source] }
    : null;
}

// Catégorie de poids : la première « -X » qui contient le poids, sinon la « +X »
// ("-80" = jusqu'à 80 kg, "+101" = plus de 101 kg)
export function getWeightClass(classes, weight) {
  const names = Object.keys(classes);
  const limited = names
    .filter((name) => name.startsWith("-"))
    .sort((a, b) => toNumber(a.slice(1)) - toNumber(b.slice(1)));
  const found = limited.find((name) => weight <= toNumber(name.slice(1)));
  return found ?? names.find((name) => name.startsWith("+")) ?? null;
}

// Référence d'un mouvement pour ce profil, ou null (sexe ou poids pas indiqué,
// mouvement sans classement) : on utilise alors l'objectif personnel.
// profile : { discipline, sex, weight }
export function getReference(profile, movementId) {
  const weight = toNumber(profile.weight);
  const found = getTable(profile.discipline);
  if (!found || !SEXES.includes(profile.sex) || weight <= 0) {
    return null;
  }
  const classes = found.table[profile.sex];
  const weightClass = getWeightClass(classes, weight);
  const levels = classes[weightClass]?.[movementId];
  if (!levels) {
    return null;
  }
  return {
    levels,
    weightClass,
    source: found.source,
    url: REFERENCE_SOURCES[found.source],
  };
}

// Rang atteint par un PR : index du meilleur seuil atteint (0 = S … 4 = D),
// ou -1 si aucun (rang E)
export function getReachedLevel(value, levels) {
  const record = toNumber(value);
  if (record <= 0) {
    return -1;
  }
  return levels.findIndex((level) => record >= level);
}

// Score de 0 à 100 % : chaque seuil donne le score de son rang (S = 90, A = 75…),
// et on avance en ligne droite entre deux seuils. Au-dessus de S, 100 % est atteint
// à 10 % de plus que S (le niveau des records du monde).
export function getReferenceScore(value, levels) {
  const record = toNumber(value);
  if (record <= 0) {
    return 0;
  }
  const [top] = levels;
  if (record >= top) {
    return Math.min(100, Math.round(90 + (10 * (record - top)) / (top * 0.1)));
  }
  for (let index = 1; index < levels.length; index++) {
    const low = levels[index];
    if (record >= low) {
      const high = levels[index - 1];
      const lowScore = REFERENCE_SCORES[index];
      const highScore = REFERENCE_SCORES[index - 1];
      const ratio = high > low ? (record - low) / (high - low) : 1;
      return Math.round(lowScore + ratio * (highScore - lowScore));
    }
  }
  const last = levels[levels.length - 1];
  return Math.round(
    (REFERENCE_SCORES[REFERENCE_SCORES.length - 1] * record) / last,
  );
}
