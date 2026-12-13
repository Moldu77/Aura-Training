/* Résumé d'une séance pour le partage en Story (fonctions pures).
   Mêmes règles que le calcul du Nen : on compte les séries cochées, et une charge
   ou un RPE réel laissé vide vaut la valeur prévue. */

import { getDaySets } from "./nenCalculator.js";
import { getDiscipline, toNumber } from "./format.js";
import { isRun } from "./run.js";

const MAX_EXERCISES = 5; // exercices listés sur le sticker « Licence »
const MAX_RUNS = 2; // séance hybride : courses toujours visibles (au plus 2)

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
// { volume, sets, distance, pace, runTime, avgRpe, hasPr, isHybrid,
//   lifts, runs, exercises, moreExercises }
// - sets = séries de musculation cochées ; distance = km de course faits
// - pace = allure moyenne des courses (secondes par km), null si aucune
// - runTime = temps de course estimé (secondes), null si aucune allure
// - isHybrid = musculation ET course dans la même séance
// - lifts : [{ name, sets, load, reps, hasPr }] ; runs : [{ kind: "run", name, distance, pace }]
//   (listes raccourcies pour le sticker « Licence » : les courses y restent toujours)
// - exercises = lifts puis runs ; moreExercises = exercices qui n'y tiennent pas
// avgRpe = null si aucun RPE n'est écrit
export function summarizeSession(day, profile) {
  let volume = 0;
  let sets = 0;
  let distance = 0;
  let runSeconds = 0; // temps de course (distance × allure), pour l'allure moyenne
  let pacedDistance = 0; // km de course dont l'allure est connue
  const rpes = [];
  const lifts = [];
  const runs = [];

  day.exercises.forEach((exercise) => {
    const done = getDaySets({ ...day, exercises: [exercise] });
    if (done.length === 0) {
      return;
    }
    if (isRun(exercise)) {
      const run = done[0];
      distance += run.distance;
      if (run.pace && run.distance > 0) {
        runSeconds += run.distance * run.pace;
        pacedDistance += run.distance;
      }
      if (run.actualRpe !== null) rpes.push(run.actualRpe);
      runs.push({
        kind: "run",
        name: String(exercise.name ?? "").trim(),
        distance: run.distance,
        pace: run.pace,
      });
      return;
    }
    done.forEach((set) => {
      volume += set.reps * Math.max(0, set.actualLoad); // élastique = 0
      sets += 1;
      if (set.actualRpe !== null) rpes.push(set.actualRpe);
    });
    // Toutes les séries d'un exercice ont les mêmes valeurs : la première suffit
    const best = done[0];
    lifts.push({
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

  // Place sur le sticker : les courses d'abord réservées, la musculation remplit le reste
  const shownRuns = runs.slice(0, MAX_RUNS);
  const shownLifts = lifts.slice(0, MAX_EXERCISES - shownRuns.length);
  const moreRuns = runs.slice(MAX_RUNS);
  // Plus de 2 courses mais peu d'exercices : les courses en trop prennent la place libre
  const freeSlots = MAX_EXERCISES - shownRuns.length - shownLifts.length;
  shownRuns.push(...moreRuns.slice(0, freeSlots));
  const shown = shownLifts.length + shownRuns.length;

  return {
    volume: Math.round(volume),
    sets,
    distance: Math.round(distance * 100) / 100,
    pace: pacedDistance > 0 ? runSeconds / pacedDistance : null,
    runTime: runSeconds > 0 ? runSeconds : null,
    avgRpe,
    hasPr: lifts.some((exercise) => exercise.hasPr),
    isHybrid: sets > 0 && distance > 0,
    lifts: shownLifts,
    runs: shownRuns,
    exercises: [...shownLifts, ...shownRuns],
    moreExercises: lifts.length + runs.length - shown,
  };
}
