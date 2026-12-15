/* Calcul des stats, du rang, des titres, des étoiles et des défis.
   Fonctions pures (aucun accès au localStorage ni à React) : faciles à tester.

   Trois stats :
   - Force : moyenne des jauges des mouvements principaux (PR comparés aux
     classements mondiaux de la catégorie). Elle seule donne le RANG (E à S) :
     il ne baisse pas quand on rate une semaine, et il est comparable entre
     utilisateurs (futur classement).
   - Régularité : séances « Fait » ÷ objectif de séances, en moyenne sur les
     4 dernières semaines actives (une course faite compte comme une séance).
   - Maîtrise : exercices réussis ÷ exercices des séances « Fait », sur les mêmes
     4 semaines. Réussi = toutes les séries cochées, charge prévue atteinte et
     RPE réel pas au-dessus du RPE prévu. Les courses n'y comptent pas.

   Modèle de données :
   - une « série » = une case cochée d'un exercice (setsDone). Chaque série reprend les
     valeurs de son exercice : reps prévues (reps) et réelles (actualReps), charge prévue
     (load) et réelle (actualLoad), RPE prévu (rpe) et réel (actualRpe).
     Une valeur réelle vide = la valeur prévue.
   - séance « clôturée » = jour avec des exercices et la case « Fait » cochée.
   - mouvements principaux : ceux de la discipline, PR = records. Leur jauge compare le
     PR aux références mondiales (src/utils/references.js) selon le sexe et le poids ;
     sans référence (sexe ou poids pas indiqué, développé militaire), PR ÷ objectif fixe
     de DISCIPLINES. */

import {
  ALL_EMBLEMS,
  CHALLENGES,
  LEGEND_EMBLEM,
  DISCIPLINES,
  HUNTER_EMBLEMS,
  HUNTER_TITLES,
} from "../config.js";
import {
  getDiscipline,
  getRank,
  normalize,
  toNumber,
  toPercent,
} from "./format.js";
import { findMovement, readDistance, readRpe, readRpeRange } from "./nen.js";
import { countReps, countSetsDone, getSetCount } from "./planning.js";
import { getReference, getReferenceScore } from "./references.js";
import { getRunDistance, getRunPace, isRun } from "./run.js";

// Régularité et Maîtrise : calculées sur les 4 dernières semaines actives
// (au moins une séance prévue), semaine affichée comprise
export const STATS_WEEKS = 4;
const DEFAULT_SESSIONS_GOAL = 5;

/* ===== Petits outils ===== */

function average(values) {
  return values.length
    ? values.reduce((sum, value) => sum + value, 0) / values.length
    : 0;
}

function isFilled(value) {
  return value !== "" && value !== null && value !== undefined;
}

// Séance clôturée : un jour avec des exercices, coché « Fait »
function isClosedSession(day) {
  return day.exercises.length > 0 && Boolean(day.done);
}

// Les séries cochées d'un exercice, avec leurs valeurs prévues et réelles
function getCheckedSets(exercise, dayDone) {
  // Une course compte aussi quand le jour est coché « Fait » sans cocher sa case
  const count = isRun(exercise)
    ? Math.max(countSetsDone(exercise), dayDone ? 1 : 0)
    : getSetCount(exercise) > 0
      ? countSetsDone(exercise)
      : dayDone
        ? 1
        : 0;
  const plannedLoad = toNumber(exercise.load);
  const plannedRpe = readRpe(exercise.rpe ?? "");
  const actualRpe = readRpe(exercise.actualRpe ?? "");
  const run = isRun(exercise);
  const set = {
    name: normalize(String(exercise.name ?? "").replace("★", "")),
    // Une course n'est jamais un mouvement principal (pas de charge ni de PR)
    movementId: run ? "" : findMovement(exercise.name ?? ""),
    // Reps réelles si elles sont écrites, sinon les reps prévues
    reps: run
      ? 0
      : countReps(
          isFilled(exercise.actualReps)
            ? exercise.actualReps
            : (exercise.reps ?? ""),
        ),
    distance: run
      ? getRunDistance(exercise)
      : readDistance(exercise.reps ?? ""),
    pace: run ? getRunPace(exercise) : null, // secondes par km
    plannedLoad,
    actualLoad: isFilled(exercise.actualLoad)
      ? toNumber(exercise.actualLoad)
      : plannedLoad,
    plannedRpe,
    // RPE réel vide -> RPE prévu (null si aucun des deux n'est écrit)
    actualRpe: actualRpe ?? plannedRpe,
  };
  return Array.from({ length: count }, () => set);
}

// Toutes les séries cochées d'un jour (aussi utilisé par le résumé de séance à partager)
export function getDaySets(day) {
  return day.exercises.flatMap((exercise) =>
    getCheckedSets(exercise, Boolean(day.done)),
  );
}

// RPE pas dépassé : RPE réel au plus égal au haut de la fourchette prévue
// ("8" -> 8,5 ; "6-7" -> 7). RPE réel vide, ou pas de RPE prévu = pas dépassé.
function rpeNotExceeded(exercise) {
  const range = readRpeRange(exercise.rpe ?? "");
  const actual = readRpe(exercise.actualRpe ?? "");
  return !range || actual === null || actual <= range.max;
}

// Exercice réussi (Maîtrise) : toutes les séries cochées, charge prévue atteinte
// (charge réelle vide = charge prévue) et RPE prévu pas dépassé
export function isExerciseSucceeded(exercise) {
  const count = getSetCount(exercise);
  return (
    count > 0 &&
    countSetsDone(exercise) === count &&
    (!isFilled(exercise.actualLoad) ||
      toNumber(exercise.actualLoad) >= toNumber(exercise.load)) &&
    rpeNotExceeded(exercise)
  );
}

/* ===== Analyse d'une semaine ===== */

// Tout ce qu'il faut savoir sur une semaine, en un seul passage
export function analyzeWeek(week, profile) {
  const sets = week.days.flatMap(getDaySets);
  const plannedSessions = week.days.filter(
    (day) => day.exercises.length > 0,
  ).length;
  const closedDays = week.days.filter(isClosedSession);
  const doneSessions = closedDays.length;

  // Maîtrise : exercices de musculation des séances « Fait » (pas les courses)
  const attempted = closedDays.flatMap((day) =>
    day.exercises.filter(
      (exercise) => !isRun(exercise) && getSetCount(exercise) > 0,
    ),
  );
  const succeeded = attempted.filter(isExerciseSucceeded).length;

  return {
    sets,
    plannedSessions,
    doneSessions,
    isComplete: plannedSessions > 0 && doneSessions === plannedSessions,
    regularity: toPercent(
      doneSessions,
      toNumber(profile.sessionsGoal) || DEFAULT_SESSIONS_GOAL,
    ),
    attempted: attempted.length,
    succeeded,
    // null = aucun exercice dans une séance « Fait » cette semaine
    mastery: attempted.length ? toPercent(succeeded, attempted.length) : null,
  };
}

// Jauges des mouvements principaux. Avec une référence : score d'après les seuils
// mondiaux, et l'« objectif » affiché est le seuil du rang S. Sinon : PR ÷ objectif fixe.
export function getLifts(profile) {
  return getDiscipline(profile).movements.map((movement) => {
    const record = toNumber(profile.records?.[movement.id]);
    const reference = getReference(profile, movement.id);
    if (reference) {
      return {
        movement,
        record,
        goal: reference.levels[0],
        percent: getReferenceScore(record, reference.levels),
        reference,
      };
    }
    const goal = movement.goal;
    return {
      movement,
      record,
      goal,
      percent: toPercent(record, goal),
      reference: null,
    };
  });
}

/* ===== Titres et étoiles ===== */

// Un mouvement principal au niveau S de sa référence (ou à son objectif fixe)
const reachesTop = (lift) => lift.goal > 0 && lift.record >= lift.goal;

// Condition de chaque titre, testée avec les stats du moment
const TITLE_CONDITIONS = {
  candidate: () => true,
  provisional: ({ completeWeeks }) => completeWeeks >= 2,
  licensed: ({ regularity, mastery }) => regularity >= 50 && mastery >= 50,
  nenMaster: ({ rank, regularity, mastery }) =>
    ["B", "A", "S"].includes(rank) && regularity >= 70 && mastery >= 70,
  floorMaster: ({ rank, lifts }) =>
    (rank === "A" || rank === "S") && lifts.some(reachesTop),
};

// Titres disponibles : ceux dont la condition est remplie MAINTENANT (dans l'ordre
// de HUNTER_TITLES). Un titre dont la condition n'est plus remplie se reverrouille.
export function getQualifiedTitles(values) {
  return HUNTER_TITLES.filter((id) => TITLE_CONDITIONS[id](values));
}

// Titre actuel : le plus haut des titres disponibles
export function getMainTitle(values) {
  return getQualifiedTitles(values).at(-1);
}

export function getStars({ lifts, rank, regularity, completeWeeks, unlocked }) {
  const reached = lifts.filter(reachesTop);
  const one = reached.length >= 1 && ["C", "B", "A", "S"].includes(rank);
  const two =
    one && regularity >= 80 && completeWeeks >= 8 && unlocked.length >= 3;
  const three =
    two && lifts.length > 0 && reached.length === lifts.length && rank === "S";
  return three ? 3 : two ? 2 : one ? 1 : 0;
}

/* ===== Calcul principal ===== */

// Stats de la semaine affichée (currentWeek) : Force et rang d'après les PR,
// Régularité et Maîtrise sur les 4 dernières semaines actives jusqu'à celle-ci.
// Sans currentWeek : la dernière semaine.
export function calculateNenStats(
  weeks,
  profile,
  unlockedChallenges = [],
  currentWeek = weeks.length - 1,
) {
  const lifts = getLifts(profile);
  const analyses = weeks.map((week) => analyzeWeek(week, profile));

  // --- Force et rang : les PR seulement
  const force = lifts.length
    ? Math.round(average(lifts.map((lift) => lift.percent)))
    : 0;
  const rank = getRank(force);
  const best = lifts.reduce(
    (top, lift) => (!top || lift.percent > top.percent ? lift : top),
    null,
  );

  // --- Régularité et Maîtrise : les 4 dernières semaines actives
  const recent = analyses
    .slice(0, currentWeek + 1)
    .filter((analysis) => analysis.plannedSessions > 0)
    .slice(-STATS_WEEKS);
  const sum = (field) =>
    recent.reduce((total, analysis) => total + analysis[field], 0);
  const sessionsGoal = toNumber(profile.sessionsGoal) || DEFAULT_SESSIONS_GOAL;
  const regularity = recent.length
    ? Math.round(average(recent.map((analysis) => analysis.regularity)))
    : 0;
  const attempted = sum("attempted");
  const succeeded = sum("succeeded");
  const mastery = toPercent(succeeded, attempted);

  // --- Titre, étoiles, spécialité
  const completeWeeks = analyses.filter((week) => week.isComplete).length;
  const qualified = getQualifiedTitles({
    rank,
    regularity,
    mastery,
    completeWeeks,
    lifts,
  });
  const title = {
    main: qualified.at(-1),
    // Titres disponibles maintenant (choix dans « Titres, emblèmes et défis »)
    qualified,
    stars: getStars({
      lifts,
      rank,
      regularity,
      completeWeeks,
      unlocked: unlockedChallenges,
    }),
    // Discipline (pour l'emblème de la photo), même discipline de secours que getDiscipline
    specialty:
      profile.discipline in DISCIPLINES ? profile.discipline : "streetlifting",
  };

  return {
    lifts,
    force,
    rank,
    regularity,
    mastery,
    title,
    unlockedChallenges,
    details: {
      weeks: recent.length,
      sessions: sum("doneSessions"),
      sessionsTarget: sessionsGoal * recent.length,
      attempted,
      succeeded,
      completeWeeks,
      best,
    },
  };
}

/* ===== Titre choisi ===== */

// Clé de traduction du nom d'un titre, accordé au sexe du profil :
// « Traqueuse Certifiée » pour une femme, « Traqueur Certifié » sinon
export function getTitleKey(titleId, sex) {
  return (sex === "female" ? "titles.mainFemale." : "titles.main.") + titleId;
}

// Clé d'un texte du statut secret (title, specialty, rank), accordé au sexe
export function getAdminKey(field, sex) {
  return "titles.admin." + field + (sex === "female" ? "Female" : "");
}

// Titre affiché sur la licence : celui choisi s'il est disponible maintenant,
// sinon (choix « automatique » ou titre reverrouillé) le titre actuel
export function getDisplayedTitle(currentTitle, unlockedTitles, selectedTitle) {
  return selectedTitle && unlockedTitles.includes(selectedTitle)
    ? selectedTitle
    : currentTitle;
}

/* ===== Emblèmes débloqués et emblème choisi ===== */

// Les 12 défis sont-ils tous réussis ?
export function hasAllChallenges(unlockedChallenges = []) {
  return CHALLENGES.every((id) => unlockedChallenges.includes(id));
}

// Emblèmes disponibles MAINTENANT : celui du rang actuel et tous ceux d'en dessous,
// + la Couronne des Douze si les 12 défis sont réussis. Si le rang baisse, les
// emblèmes au-dessus se reverrouillent. Liste dans l'ordre de ALL_EMBLEMS.
export function getUnlockedEmblems(currentRank, unlockedChallenges = []) {
  const reached = HUNTER_EMBLEMS.indexOf(currentRank);
  return ALL_EMBLEMS.filter((id) => {
    if (id === LEGEND_EMBLEM) return hasAllChallenges(unlockedChallenges);
    return HUNTER_EMBLEMS.indexOf(id) <= reached;
  });
}

// Emblème affiché sur la licence : celui choisi s'il est disponible maintenant.
// Sinon (choix « automatique » ou emblème reverrouillé) : la Couronne des Douze si elle est débloquée (la plus haute
// distinction), ou celui du rang actuel.
export function getDisplayedEmblem(
  currentRank,
  unlockedEmblems,
  selectedEmblem,
) {
  if (selectedEmblem && unlockedEmblems.includes(selectedEmblem)) {
    return selectedEmblem;
  }
  return unlockedEmblems.includes(LEGEND_EMBLEM) ? LEGEND_EMBLEM : currentRank;
}

/* ===== Défis ===== */

// Tonnage d'une liste de séries : reps × charge réelle
function tonnage(sets) {
  // Charge négative (élastique) : compte comme 0
  return sets.reduce(
    (total, set) => total + set.reps * Math.max(0, set.actualLoad),
    0,
  );
}

// Séance « précise » : chaque exercice de musculation est réussi (même règle que la
// Maîtrise : toutes les séries cochées, charge prévue atteinte, RPE prévu pas dépassé)
function isPreciseSession(day) {
  const lifts = day.exercises.filter(
    (exercise) => !isRun(exercise) && getSetCount(exercise) > 0,
  );
  return lifts.length > 0 && lifts.every(isExerciseSucceeded);
}

// Fenêtres de 4 semaines actives consécutives (au moins une séance prévue)
function fourWeekWindows(analyses) {
  const active = analyses.filter((analysis) => analysis.plannedSessions > 0);
  return active
    .slice(STATS_WEEKS - 1)
    .map((_, index) => active.slice(index, index + STATS_WEEKS));
}

// Charge réelle max de chaque exercice (par nom) sur les séances clôturées d'une semaine
function heaviestByName(week) {
  const result = {};
  week.days.filter(isClosedSession).forEach((day) => {
    getDaySets(day).forEach((set) => {
      // Charge vide ou 0 ignorée ; une charge négative (élastique) compte :
      // passer de -15 à -10 kg, c'est moins d'aide, donc une progression
      if (set.name && set.actualLoad !== 0) {
        result[set.name] = Math.max(
          result[set.name] ?? -Infinity,
          set.actualLoad,
        );
      }
    });
  });
  return result;
}

// Les défis remplis par les données actuelles (sans tenir compte de ceux déjà débloqués).
// previousProfile (optionnel) : profil avant modification, pour détecter un nouveau PR.
export function findCompletedChallenges(
  weeks,
  profile,
  previousProfile = null,
) {
  const lifts = getLifts(profile);
  const analyses = weeks.map((week) => analyzeWeek(week, profile));
  const closedDays = weeks.flatMap((week) => week.days.filter(isClosedSession));
  const done = new Set();

  // 1. Une semaine où toutes les séances prévues sont « Fait »
  if (analyses.some((week) => week.isComplete)) done.add("week_perfect");

  // 2. 4 semaines d'affilée avec au moins 3 séances « Fait »
  let streak = 0;
  analyses.forEach((week) => {
    streak = week.doneSessions >= 3 ? streak + 1 : 0;
    if (streak >= 4) done.add("streak_4w");
  });

  // 3. et 6. Sur 4 semaines actives d'affilée : Régularité moyenne >= 90 %,
  // Maîtrise >= 80 % (exercices réussis ÷ exercices des séances « Fait »)
  fourWeekWindows(analyses).forEach((window) => {
    if (average(window.map((week) => week.regularity)) >= 90) {
      done.add("iron_will");
    }
    const attempted = window.reduce((sum, week) => sum + week.attempted, 0);
    const succeeded = window.reduce((sum, week) => sum + week.succeeded, 0);
    if (attempted > 0 && toPercent(succeeded, attempted) >= 80) {
      done.add("absolute_control");
    }
  });

  // 4. Maîtrise >= 90 % sur une semaine d'au moins 3 séances « Fait »
  if (analyses.some((week) => week.doneSessions >= 3 && week.mastery >= 90)) {
    done.add("zetsu_master");
  }

  // 5. Une séance « Fait » où tous les exercices de musculation sont réussis
  if (closedDays.some(isPreciseSession)) done.add("precision_100");

  closedDays.forEach((day) => {
    // 11. Une séance de 10 000 kg ou plus
    if (tonnage(getDaySets(day)) >= 10000) done.add("chimera_force");
    // 12. Une course de 10 km ou plus (distance réelle, sinon prévue)
    if (
      day.exercises.some(
        (exercise) => isRun(exercise) && getRunDistance(exercise) >= 10,
      )
    ) {
      done.add("runner_10k");
    }
  });

  // 8. Charge réelle en hausse sur 3 exercices par rapport à la semaine précédente
  for (let index = 1; index < weeks.length; index++) {
    const before = heaviestByName(weeks[index - 1]);
    const now = heaviestByName(weeks[index]);
    const increased = Object.keys(now).filter(
      (name) => name in before && now[name] > before[name],
    );
    if (increased.length >= 3) {
      done.add("progressive_overload");
      break;
    }
  }

  // 7. Un PR battu (comparaison avec le profil avant modification)
  if (
    previousProfile &&
    previousProfile.discipline === profile.discipline &&
    getDiscipline(profile).movements.some((movement) => {
      const before = previousProfile.records?.[movement.id];
      return (
        isFilled(before) &&
        toNumber(profile.records?.[movement.id]) > toNumber(before)
      );
    })
  ) {
    done.add("new_pr");
  }

  // 9. Au moins 3 mouvements principaux au rang A (75 %)
  if (lifts.filter((lift) => lift.percent >= 75).length >= 3) {
    done.add("nen_versatility");
  }

  // 10. Un mouvement principal au niveau S de la référence (ou à son objectif)
  if (lifts.some((lift) => lift.goal > 0 && lift.record >= lift.goal)) {
    done.add("hatsu_awakening");
  }

  return done;
}

// Défis débloqués : ceux déjà débloqués (on ne les perd jamais) + les nouveaux.
// Renvoie une NOUVELLE liste, dans l'ordre de CHALLENGES.
export function checkUnlockedChallenges(
  weeks,
  profile,
  currentUnlocked = [],
  previousProfile = null,
) {
  const completed = findCompletedChallenges(weeks, profile, previousProfile);
  return CHALLENGES.filter(
    (id) => currentUnlocked.includes(id) || completed.has(id),
  );
}
