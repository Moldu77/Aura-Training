/* Résumé d'une séance pour le partage en Story (fonctions pures).
   Mêmes règles que le calcul du Nen : on compte les séries cochées, et une charge
   ou un RPE réel laissé vide vaut la valeur prévue. */

import { getDaySets } from "./nenCalculator.js";
import { getDiscipline, toNumber } from "./format.js";

const MAX_EXERCISES = 5; // exercices listés sur le sticker « Licence »

// PR battu : mouvement principal de la discipline, charge réelle >= record du profil
function beatsRecord(set, profile) {
  if (!set.movementId || set.actualLoad <= 0) {
    return false;
  }
  const isMainLift = getDiscipline(profile).movements.some(
    (movement) => movement.id === set.movementId,
  );
  const record = toNumber(profile.records?.[set.movementId]);
  return isMainLift && record > 0 && set.actualLoad >= record;
}

// Résumé d'une journée :
// { volume, sets, avgRpe, hasPr, exercises: [{ name, sets, load, reps, hasPr }] }
// avgRpe = null si aucun RPE n'est écrit
export function summarizeSession(day, profile) {
  let volume = 0;
  let sets = 0;
  const rpes = [];
  const exercises = [];

  day.exercises.forEach((exercise) => {
    const done = getDaySets({ ...day, exercises: [exercise] });
    if (done.length === 0) {
      return;
    }
    done.forEach((set) => {
      volume += set.reps * set.actualLoad;
      sets += 1;
      if (set.actualRpe !== null) rpes.push(set.actualRpe);
    });
    // Toutes les séries d'un exercice ont les mêmes valeurs : la première suffit
    const best = done[0];
    exercises.push({
      name: String(exercise.name ?? "").trim(),
      sets: done.length,
      load: best.actualLoad,
      reps: best.reps,
      hasPr: beatsRecord(best, profile),
    });
  });

  const avgRpe = rpes.length
    ? Math.round((rpes.reduce((sum, rpe) => sum + rpe, 0) / rpes.length) * 10) /
      10
    : null;

  return {
    volume: Math.round(volume),
    sets,
    avgRpe,
    hasPr: exercises.some((exercise) => exercise.hasPr),
    exercises: exercises.slice(0, MAX_EXERCISES),
    moreExercises: Math.max(0, exercises.length - MAX_EXERCISES),
  };
}
