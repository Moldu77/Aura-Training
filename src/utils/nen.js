/* Lecture des cases (RPE, distance, mouvement principal). Le calcul complet des
   stats, des titres et des défis est dans nenCalculator.js. */

import {
  ASSISTED_EXTRA_KEYWORDS,
  ASSISTED_MOVEMENTS,
  MOVEMENT_EXCLUSIONS,
  MOVEMENT_KEYWORDS,
} from "../config.js";
import { normalize } from "./format.js";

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

// Vrai pour les dips, tractions (pronation ou supination / chin-up) et muscle-ups,
// même « au poids du corps » :
// leur charge peut descendre sous zéro avec un élastique
export function isAssistable(exerciseName) {
  const name = normalize(exerciseName ?? "");
  return (
    ASSISTED_MOVEMENTS.some((id) =>
      MOVEMENT_KEYWORDS[id].some((word) => name.includes(word)),
    ) || ASSISTED_EXTRA_KEYWORDS.some((word) => name.includes(word))
  );
}

// Inverse le signe d'une charge saisie : "15" -> "-15", "-15" -> "15", "" -> "-"
export function toggleLoadSign(value) {
  const text = String(value ?? "").trim();
  return text.startsWith("-") ? text.slice(1) : "-" + text.replace(/^\+/, "");
}

// Fourchette d'un RPE prévu : "8" -> 7,5 à 8,5 (tolérance d'un demi-point),
// "6-7" -> 6 à 7 (la fourchette elle-même). null si rien n'est écrit.
export function readRpeRange(value) {
  const numbers = (
    String(value)
      .replace(/(\d),(\d)/g, "$1.$2")
      .match(/\d+(\.\d+)?/g) ?? []
  ).map(Number);
  if (numbers.length === 0) {
    return null;
  }
  if (numbers.length === 1) {
    return { min: numbers[0] - 0.5, max: numbers[0] + 0.5 };
  }
  return { min: Math.min(...numbers), max: Math.max(...numbers) };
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
