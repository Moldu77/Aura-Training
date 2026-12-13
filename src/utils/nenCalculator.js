/* Calcul du Nen, du rang, des titres de Hunter, des étoiles et des défis.
   Fonctions pures (aucun accès au localStorage ni à React) : faciles à tester.

   Adaptation de la spec au modèle de données de l'app :
   - une « série » = une case cochée d'un exercice (setsDone). Chaque série reprend les
     valeurs de son exercice : reps prévues (reps) et réelles (actualReps), charge prévue
     (load) et réelle (actualLoad),
     RPE prévu (rpe) et réel (actualRpe). Une valeur réelle vide = la valeur prévue.
   - un exercice sans nombre de séries (ex. footing « 5 km ») compte pour 1 série cochée
     quand le jour est coché « Fait ».
   - séance « clôturée » = jour avec des exercices et la case « Fait » cochée.
   - objectifs du profil : sessionsGoal (séances / semaine), distanceGoal (km / semaine,
     0 = pas de course), repsGoal (reps / semaine, utilisé si distanceGoal = 0).
   - mouvements principaux : ceux de la discipline, PR = records. Leur jauge compare le
     PR aux références mondiales (src/utils/references.js) selon le sexe et le poids ;
     sans référence (sexe ou poids pas indiqué, développé militaire), PR ÷ objectif fixe
     de DISCIPLINES. L'utilisateur ne saisit plus d'objectif (profile.goals est ignoré). */

import {
  ALL_EMBLEMS,
  CHALLENGES,
  LEGEND_EMBLEM,
  DISCIPLINES,
  HUNTER_EMBLEMS,
  HUNTER_TITLES,
  NEN_TYPES,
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

const SPECIALIZATION = NEN_TYPES.findIndex(
  (type) => type.id === "specialization",
);
const DEFAULT_RPE = 8; // RPE prévu utilisé quand la case est vide (Zetsu)
// Contrôle : nombre d'écarts de RPE tolérés par semaine avant que le score baisse
export const RPE_FREE_MISSES = 3;
const DEFAULT_REPS_GOAL = 150;
const SMOOTHING_WEEKS = 4; // semaine actuelle + 3 précédentes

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

// RPE respecté : le RPE réel est dans la fourchette du RPE prévu
// ("8" -> 7,5 à 8,5 ; "6-7" -> 6 à 7). Un RPE réel vide = le RPE prévu, donc respecté.
function respectsRpe(exercise) {
  const range = readRpeRange(exercise.rpe ?? "");
  const actual = readRpe(exercise.actualRpe ?? "");
  return (
    !range || actual === null || (actual >= range.min && actual <= range.max)
  );
}

// Score de Contrôle (0 à 100) selon le nombre d'exercices où le RPE n'a pas été respecté :
// jusqu'à 3 écarts dans la semaine, rien ne change (100 %). À partir du 4e, la baisse
// double à chaque écart : -5, -10, -20, -40, -80… (95, 90, 80, 60, 20, puis 0 %).
// Aucun exercice fait avec un RPE prévu = rien à contrôler = 0.
export function getControlScore(checkedExercises, misses) {
  if (!checkedExercises) {
    return 0;
  }
  if (misses <= RPE_FREE_MISSES) {
    return 100;
  }
  return Math.max(0, 100 - 5 * 2 ** (misses - RPE_FREE_MISSES - 1));
}

// Toutes les séries cochées d'un jour (aussi utilisé par le résumé de séance à partager)
export function getDaySets(day) {
  return day.exercises.flatMap((exercise) =>
    getCheckedSets(exercise, Boolean(day.done)),
  );
}

// Série « maîtrisée » (Zetsu) : RPE réel <= RPE prévu + 0,5
function isMastered(set) {
  const planned = set.plannedRpe ?? DEFAULT_RPE;
  const actual = set.actualRpe ?? planned;
  return actual <= planned + 0.5;
}

/* ===== Analyse d'une semaine ===== */

// Tout ce qu'il faut savoir sur une semaine, en un seul passage
export function analyzeWeek(week, profile, lifts) {
  const sets = week.days.flatMap(getDaySets);
  const plannedSessions = week.days.filter(
    (day) => day.exercises.length > 0,
  ).length;
  const doneSessions = week.days.filter(isClosedSession).length;

  // Zetsu : séries maîtrisées ÷ séries cochées (null = aucune série cochée)
  const mastered = sets.filter(isMastered).length;

  // Ren : charge réelle max ÷ PR pour chaque mouvement principal fait dans la semaine,
  // et RPE réel moyen ÷ 10. On garde le plus haut des deux.
  const heaviest = {};
  sets.forEach((set) => {
    if (set.movementId) {
      heaviest[set.movementId] = Math.max(
        heaviest[set.movementId] ?? 0,
        set.actualLoad,
      );
    }
  });
  const loadRatios = lifts
    .filter((lift) => lift.record > 0 && lift.movement.id in heaviest)
    .map((lift) => heaviest[lift.movement.id] / lift.record);
  const rpes = sets.map((set) => set.actualRpe).filter((rpe) => rpe !== null);
  const loadRatio = average(loadRatios);
  const rpeRatio = average(rpes) / 10;

  // Matérialisation : exercices dont toutes les séries prévues sont cochées,
  // avec une charge réelle au moins égale à la charge prévue
  const plannedExercises = week.days.flatMap((day) =>
    day.exercises.filter((exercise) => getSetCount(exercise) > 0),
  );
  const fulfilled = plannedExercises.filter(
    (exercise) =>
      countSetsDone(exercise) === getSetCount(exercise) &&
      (!isFilled(exercise.actualLoad) ||
        toNumber(exercise.actualLoad) >= toNumber(exercise.load)),
  ).length;

  // Manipulation (Contrôle) : exercices faits (au moins une série cochée) qui ont un
  // RPE prévu, et combien d'entre eux n'ont pas respecté ce RPE
  const rpeExercises = week.days.flatMap((day) =>
    day.exercises.filter(
      (exercise) =>
        readRpeRange(exercise.rpe ?? "") !== null &&
        getCheckedSets(exercise, Boolean(day.done)).length > 0,
    ),
  );
  const rpeMisses = rpeExercises.filter(
    (exercise) => !respectsRpe(exercise),
  ).length;

  return {
    sets,
    plannedSessions,
    doneSessions,
    isComplete: plannedSessions > 0 && doneSessions === plannedSessions,
    ten: toPercent(doneSessions, toNumber(profile.sessionsGoal) || 5),
    zetsu: sets.length ? toPercent(mastered, sets.length) : null,
    mastered,
    ren: Math.min(100, Math.round(Math.max(loadRatio, rpeRatio) * 100)),
    loadRatio,
    rpeRatio,
    distance: sets.reduce((total, set) => total + set.distance, 0),
    reps: sets.reduce((total, set) => total + set.reps, 0),
    names: new Set(sets.map((set) => set.name).filter(Boolean)),
    plannedExercises: plannedExercises.length,
    fulfilled,
    rpeExercises: rpeExercises.length,
    rpeMisses,
  };
}

// Lissage : semaine actuelle × 0,4 + moyenne des semaines précédentes × 0,6.
// Les valeurs null (pas de donnée) sont ignorées. Sans semaine précédente : la semaine actuelle.
export function smooth(current, previous) {
  const known = previous.filter((value) => value !== null);
  if (current === null) {
    return known.length ? Math.round(average(known)) : 0;
  }
  if (known.length === 0) {
    return current;
  }
  return Math.round(current * 0.4 + average(known) * 0.6);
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

export function getMainTitle({ rank, aura, principles, completeWeeks }) {
  if ((rank === "A" || rank === "S") && principles.hatsu >= 90) {
    return "floorMaster";
  }
  if (aura >= 75 && principles.ren >= 70 && principles.hatsu >= 70) {
    return "nenMaster";
  }
  if (principles.ten >= 50 && principles.zetsu >= 50) {
    return "licensed";
  }
  if (completeWeeks >= 2) {
    return "provisional";
  }
  return "candidate";
}

export function getStars({ lifts, rank, principles, completeWeeks, unlocked }) {
  const reached = lifts.filter(
    (lift) => lift.goal > 0 && lift.record >= lift.goal,
  );
  const one = reached.length >= 1 && ["C", "B", "A", "S"].includes(rank);
  const two =
    one && principles.ten >= 80 && completeWeeks >= 8 && unlocked.length >= 3;
  const three =
    two && lifts.length > 0 && reached.length === lifts.length && rank === "S";
  return three ? 3 : two ? 2 : one ? 1 : 0;
}

/* ===== Calcul principal ===== */

// Stats Nen de la semaine affichée (currentWeek), lissées sur les semaines précédentes.
// Sans currentWeek : la dernière semaine.
export function calculateNenStats(
  weeks,
  profile,
  unlockedChallenges = [],
  currentWeek = weeks.length - 1,
) {
  const lifts = getLifts(profile);
  const analyses = weeks.map((week) => analyzeWeek(week, profile, lifts));
  const current = analyses[currentWeek];

  // Les 3 dernières semaines « actives » (au moins une séance prévue) avant celle-ci
  const previous = analyses
    .slice(0, currentWeek)
    .filter((analysis) => analysis.plannedSessions > 0)
    .slice(-(SMOOTHING_WEEKS - 1));

  // --- Les 4 principes
  const best = lifts.reduce(
    (top, lift) => (!top || lift.percent > top.percent ? lift : top),
    null,
  );
  const principles = {
    ten: smooth(
      current.ten,
      previous.map((week) => week.ten),
    ),
    zetsu: smooth(
      current.zetsu,
      previous.map((week) => week.zetsu),
    ),
    ren: smooth(
      current.ren,
      previous.map((week) => week.ren),
    ),
    hatsu: best ? best.percent : 0,
  };
  const aura = Math.round(
    (principles.ten + principles.zetsu + principles.ren + principles.hatsu) / 4,
  );
  const rank = getRank(aura);

  // --- Les 6 types d'aura
  const distanceGoal = toNumber(profile.distanceGoal);
  const repsGoal = toNumber(profile.repsGoal) || DEFAULT_REPS_GOAL;
  // Transformation : exercices différents cochés sur les 2 dernières semaines
  const lastTwo = analyses.slice(Math.max(0, currentWeek - 1), currentWeek + 1);
  const names = new Set(lastTwo.flatMap((week) => [...week.names]));
  const scores = {
    enhancement: lifts.length
      ? Math.round(average(lifts.map((lift) => lift.percent)))
      : 0,
    transmutation: toPercent(names.size, 20),
    conjuration: toPercent(current.fulfilled, current.plannedExercises),
    manipulation: getControlScore(current.rpeExercises, current.rpeMisses),
    emission:
      distanceGoal > 0
        ? toPercent(current.distance, distanceGoal)
        : toPercent(current.reps, repsGoal),
  };
  scores.specialization = Math.min(...Object.values(scores));

  // Type dominant : Spécialisation si les 5 autres sont à 80 % ou plus,
  // sinon le meilleur score (en cas d'égalité, l'ordre de l'hexagone décide)
  let typeIndex = 0;
  if (scores.specialization >= 80) {
    typeIndex = SPECIALIZATION;
  } else {
    NEN_TYPES.forEach((type, index) => {
      if (
        index !== SPECIALIZATION &&
        scores[type.id] > scores[NEN_TYPES[typeIndex].id]
      ) {
        typeIndex = index;
      }
    });
  }

  // --- Titre, étoiles, spécialité
  const completeWeeks = analyses.filter((week) => week.isComplete).length;
  const title = {
    main: getMainTitle({ rank, aura, principles, completeWeeks }),
    stars: getStars({
      lifts,
      rank,
      principles,
      completeWeeks,
      unlocked: unlockedChallenges,
    }),
    // Discipline (pour l'emblème de la photo), même discipline de secours que getDiscipline
    specialty:
      profile.discipline in DISCIPLINES ? profile.discipline : "streetlifting",
  };

  return {
    lifts,
    scores,
    typeIndex,
    principles,
    aura,
    rank,
    title,
    unlockedChallenges,
    details: {
      sessions: current.doneSessions,
      sessionsGoal: toNumber(profile.sessionsGoal) || 5,
      mastered: current.mastered,
      checkedSets: current.sets.length,
      loadPercent: Math.round(current.loadRatio * 100),
      rpePercent: Math.round(current.rpeRatio * 100),
      smoothedWeeks: previous.length + 1,
      completeWeeks,
      best,
    },
  };
}

/* ===== Titres débloqués et titre choisi ===== */

// Titres débloqués : ceux déjà débloqués + le titre atteint maintenant.
// Renvoie une NOUVELLE liste, dans l'ordre de HUNTER_TITLES.
export function checkUnlockedTitles(currentTitle, unlockedTitles = []) {
  return HUNTER_TITLES.filter(
    (id, index) =>
      index === 0 || id === currentTitle || unlockedTitles.includes(id),
  );
}

// Titre affiché sur la licence : celui choisi par l'utilisateur s'il est débloqué,
// sinon (choix « automatique ») le titre atteint maintenant
// Clé de traduction du nom d'un titre, accordé au sexe du profil :
// « Traqueuse Certifiée » pour une femme, « Traqueur Certifié » sinon
export function getTitleKey(titleId, sex) {
  return (sex === "female" ? "titles.mainFemale." : "titles.main.") + titleId;
}

// Clé d'un texte du statut secret (title, specialty, rank), accordé au sexe
export function getAdminKey(field, sex) {
  return "titles.admin." + field + (sex === "female" ? "Female" : "");
}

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

// Emblèmes débloqués : ceux déjà débloqués + celui du rang actuel et tous ceux
// d'en dessous + la Couronne des Douze si les 12 défis sont réussis.
// Renvoie une NOUVELLE liste, dans l'ordre de ALL_EMBLEMS.
export function checkUnlockedEmblems(
  currentRank,
  unlockedEmblems = [],
  unlockedChallenges = [],
) {
  const reached = HUNTER_EMBLEMS.indexOf(currentRank);
  return ALL_EMBLEMS.filter((id) => {
    if (unlockedEmblems.includes(id)) return true;
    if (id === LEGEND_EMBLEM) return hasAllChallenges(unlockedChallenges);
    return HUNTER_EMBLEMS.indexOf(id) <= reached;
  });
}

// Emblème affiché sur la licence : celui choisi s'il est débloqué. Sinon (choix
// « automatique ») : la Couronne des Douze si elle est débloquée (la plus haute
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

// Séance « précise » : chaque exercice a toutes ses séries cochées, une charge réelle
// égale à la charge prévue et un RPE réel au plus égal au RPE prévu (valeurs réelles écrites)
function isPreciseSession(day) {
  const planned = day.exercises.filter((exercise) => getSetCount(exercise) > 0);
  return (
    planned.length > 0 &&
    planned.every((exercise) => {
      const plannedRpe = readRpe(exercise.rpe ?? "");
      const actualRpe = readRpe(exercise.actualRpe ?? "");
      return (
        countSetsDone(exercise) === getSetCount(exercise) &&
        isFilled(exercise.actualLoad) &&
        toNumber(exercise.actualLoad) === toNumber(exercise.load) &&
        (plannedRpe === null || (actualRpe !== null && actualRpe <= plannedRpe))
      );
    })
  );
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
  const analyses = weeks.map((week) => analyzeWeek(week, profile, lifts));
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

  // 3. Zetsu >= 90 % sur une semaine d'au moins 3 séances « Fait »
  if (analyses.some((week) => week.doneSessions >= 3 && week.zetsu >= 90)) {
    done.add("zetsu_master");
  }

  // 4. Une séance clôturée parfaitement précise
  if (closedDays.some(isPreciseSession)) done.add("precision_100");

  closedDays.forEach((day) => {
    const sets = getDaySets(day);
    const rpes = sets.map((set) => set.actualRpe).filter((rpe) => rpe !== null);
    // 5. Une série à RPE 9,5 ou plus
    if (rpes.some((rpe) => rpe >= 9.5)) done.add("limit_breaker");
    // 7. Une séance d'au moins 20 séries cochées
    if (sets.length >= 20) done.add("greed_island");
    // 8. Une séance clôturée avec un RPE moyen >= 8,5
    if (rpes.length && average(rpes) >= 8.5) done.add("vow_condition");
    // 12. Une séance de 10 000 kg ou plus
    if (tonnage(sets) >= 10000) done.add("chimera_force");
  });

  // 6. Charge réelle en hausse sur 3 exercices par rapport à la semaine précédente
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

  // 9. Un PR battu (comparaison avec le profil avant modification)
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

  // 10. Au moins 3 mouvements principaux au rang A (75 %)
  if (lifts.filter((lift) => lift.percent >= 75).length >= 3) {
    done.add("nen_versatility");
  }

  // 11. Un mouvement principal au niveau S de la référence (ou à son objectif)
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
