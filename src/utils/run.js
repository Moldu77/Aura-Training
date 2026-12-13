/* Exercices de course à pied (fonctions pures).
   Un exercice de course a kind: "run" et ses propres cases :
   distance / actualDistance (km), pace / actualPace (allure en min/km, ex. "5:30"),
   rpe / actualRpe et comment. Une valeur réelle vide = la valeur prévue.
   Une course se coche avec une seule case (pas de séries ni de reps). */

import { toNumber } from "./format.js";
import { readDistance } from "./nen.js";

export function isRun(exercise) {
  return exercise?.kind === "run";
}

function isFilled(value) {
  return value !== "" && value !== null && value !== undefined;
}

// Distance faite en km : la réelle, sinon la prévue
export function getRunDistance(exercise) {
  const actual = toNumber(exercise.actualDistance);
  return isFilled(exercise.actualDistance) && actual > 0
    ? actual
    : toNumber(exercise.distance);
}

// Allure "5:30" (ou "5'30", "5.5") -> secondes par km ; null si illisible
export function readPace(value) {
  const text = String(value ?? "").trim();
  const minSec = text.match(/^(\d{1,2})\s*[:'’h]\s*(\d{1,2})/);
  if (minSec) {
    return Number(minSec[1]) * 60 + Number(minSec[2]);
  }
  const minutes = toNumber(text);
  return minutes > 0 ? Math.round(minutes * 60) : null;
}

// Allure faite : la réelle, sinon la prévue (secondes par km, ou null)
export function getRunPace(exercise) {
  return readPace(exercise.actualPace) ?? readPace(exercise.pace);
}

// 330 -> "5:30" ; 3725 -> "1:02:05"
export function formatDuration(seconds) {
  const total = Math.round(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = String(total % 60).padStart(2, "0");
  return hours > 0
    ? hours + ":" + String(minutes).padStart(2, "0") + ":" + secs
    : minutes + ":" + secs;
}

// Temps estimé = distance × allure (en secondes, ou null s'il manque une valeur)
export function estimateRunTime(exercise) {
  const distance = getRunDistance(exercise);
  const pace = getRunPace(exercise);
  return distance > 0 && pace ? distance * pace : null;
}

// Exercice vide de course (même forme que createEmptyExercise, en version course)
export function createEmptyRun() {
  return {
    kind: "run",
    name: "",
    distance: "",
    actualDistance: "",
    pace: "",
    actualPace: "",
    rpe: "",
    actualRpe: "",
    comment: "",
    setsDone: [],
  };
}

// Change le type d'un exercice (muscu <-> course). Les valeurs de l'autre type sont
// gardées (cachées) : un clic par erreur se rattrape en recliquant, sans rien perdre.
// Les cases cochées repartent à zéro. Renvoie un NOUVEL exercice.
export function switchExerciseKind(exercise, kind) {
  if (kind === "run") {
    return { ...createEmptyRun(), ...exercise, kind: "run", setsDone: [] };
  }
  const strength = { ...exercise }; // copie : l'exercice d'origine ne change pas
  delete strength.kind;
  return {
    sets: "",
    reps: "",
    actualReps: "",
    load: "",
    actualLoad: "",
    ...strength,
    setsDone: [],
  };
}

// Ancien format (ou import Google Sheets) : une course écrite « 5 km » dans la case
// Reps devient un exercice de course. Les autres exercices restent tels quels.
export function convertLegacyRun(exercise) {
  if (exercise.kind || readDistance(exercise.reps ?? "") <= 0) {
    return exercise;
  }
  // Une série cochée = course faite
  const done = (exercise.setsDone || []).some(Boolean);
  return {
    kind: "run",
    name: exercise.name ?? "",
    distance: readDistance(exercise.reps),
    actualDistance: "",
    pace: "",
    actualPace: "",
    rpe: exercise.rpe ?? "",
    actualRpe: exercise.actualRpe ?? "",
    comment: exercise.comment ?? "",
    setsDone: [done],
  };
}
