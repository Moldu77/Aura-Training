/* Outils du Nen de Hunter x Hunter : affinités de l'hexagone et lecture des cases
   (RPE, distance, mouvement principal). Le calcul complet des stats, des titres et
   des défis est dans nenCalculator.js.
   Efficacité selon la place sur l'hexagone : 100 % dans ton type,
   80 % pour les deux voisins, 60 % pour les deux suivants, 40 % pour l'opposé. */

import {
  MOVEMENT_EXCLUSIONS,
  MOVEMENT_KEYWORDS,
  NEN_TYPES,
} from "../config.js";
import { normalize } from "./format.js";

const SPECIALIZATION = NEN_TYPES.findIndex(
  (type) => type.id === "specialization",
);

// Efficacité d'un type selon sa distance avec ton type sur l'hexagone
export function getAffinity(typeIndex, userTypeIndex) {
  if (typeIndex === SPECIALIZATION && userTypeIndex !== SPECIALIZATION) {
    return 0; // la Spécialisation est réservée aux spécialistes
  }
  const gap = Math.abs(typeIndex - userTypeIndex);
  const distance = Math.min(gap, 6 - gap); // 0, 1, 2 ou 3 cases d'écart
  return [100, 80, 60, 40][distance];
}

// "6-7" -> 6.5, "8" -> 8, "" -> null
export function readRpe(value) {
  const numbers = String(value)
    .replace(",", ".")
    .match(/\d+(\.\d+)?/g);
  if (!numbers) {
    return null;
  }
  const sum = numbers.reduce((total, number) => total + parseFloat(number), 0);
  return sum / numbers.length;
}

// Distance en km d'une case « Reps » : "5 km" -> 5, "400 m" -> 0.4, "8-10" -> 0
export function readDistance(value) {
  const text = String(value).toLowerCase().replace(",", ".");
  const km = text.match(/(\d+(\.\d+)?)\s*km\b/);
  if (km) {
    return parseFloat(km[1]);
  }
  const meters = text.match(/(\d+(\.\d+)?)\s*m\b/);
  return meters ? parseFloat(meters[1]) / 1000 : 0;
}

// Le mouvement principal correspondant à un nom d'exercice (ou "")
export function findMovement(exerciseName) {
  const name = normalize(exerciseName);
  if (MOVEMENT_EXCLUSIONS.some((word) => name.includes(word))) {
    return "";
  }
  for (const id in MOVEMENT_KEYWORDS) {
    if (MOVEMENT_KEYWORDS[id].some((word) => name.includes(word))) {
      return id;
    }
  }
  return "";
}
