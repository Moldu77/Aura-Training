/* Données du profil et du planning : valeurs par défaut et calculs */

import {
  ALL_EMBLEMS,
  DAYS_IN_WEEK,
  HUNTER_EMBLEMS,
  HUNTER_TITLES,
  BIO_MAX_LENGTH,
  MAX_SET_BOXES,
} from "../config.js";
import { toNumber } from "./format.js";
import { convertLegacyRun, getRunDistance, isRun } from "./run.js";

// Profil de démonstration (fictif), utilisé au tout premier chargement.
// Toute personne qui ouvre le lien le voit : aucune vraie donnée personnelle ici.
export function createDefaultProfile() {
  return {
    pseudo: "Gon", // pseudo affiché sur la licence (plus de nom ni de prénom)
    bio: "Je cherche mon père… et mon premier muscle-up lesté.", // texte libre
    age: 22,
    height: 175,
    weight: 75,
    sex: "male", // "male" ou "female" : choisit les références mondiales des PR
    discipline: "streetlifting",
    photo: "",
    records: { muscleUp: 15, pullUp: 40, dip: 70, squat: 150 },
    goals: {}, // vide = on utilise les objectifs par défaut de DISCIPLINES
    sessionsGoal: 5, // objectif de séances par semaine (Régularité)
  };
}

// Profil vierge : point de départ du formulaire du guide de bienvenue (1re visite),
// pour que chacun crée sa propre carte au lieu de modifier le profil de démo
export function createBlankProfile() {
  return {
    ...createDefaultProfile(),
    pseudo: "",
    bio: "",
    age: "",
    height: "",
    weight: "",
    sex: "",
    discipline: "",
    records: {},
  };
}

// Progression du Hunter : défis réussis (gardés pour toujours), titre et emblème choisis
// (unlockedTitles / unlockedEmblems : anciennes listes, plus utilisées : titres et
// emblèmes sont recalculés avec les stats du moment) par l'utilisateur (null = automatique : ceux du moment)
export function createDefaultHunterProgress() {
  return {
    unlockedChallenges: [],
    unlockedTitles: [HUNTER_TITLES[0]],
    selectedTitle: null,
    unlockedEmblems: [HUNTER_EMBLEMS[0]],
    selectedEmblem: null,
  };
}

export function repairHunterProgress(progress) {
  const strings = (list) =>
    Array.isArray(list) ? list.filter((id) => typeof id === "string") : [];
  // Le premier titre (Candidat) est toujours débloqué
  const titles = strings(progress?.unlockedTitles);
  // Pareil pour l'emblème de rang E
  const emblems = strings(progress?.unlockedEmblems);
  return {
    ...progress,
    unlockedChallenges: strings(progress?.unlockedChallenges),
    unlockedTitles: HUNTER_TITLES.filter(
      (id, index) => index === 0 || titles.includes(id),
    ),
    selectedTitle: HUNTER_TITLES.includes(progress?.selectedTitle)
      ? progress.selectedTitle
      : null,
    unlockedEmblems: ALL_EMBLEMS.filter(
      (id, index) => index === 0 || emblems.includes(id),
    ),
    selectedEmblem: ALL_EMBLEMS.includes(progress?.selectedEmblem)
      ? progress.selectedEmblem
      : null,
  };
}

export function createEmptyWeek() {
  return {
    days: Array.from({ length: DAYS_IN_WEEK }, () => ({
      title: "",
      exercises: [],
    })),
  };
}

export function createEmptyExercise() {
  return {
    name: "",
    sets: "",
    reps: "",
    actualReps: "", // reps vraiment faites
    load: "",
    actualLoad: "", // charge vraiment soulevée
    rpe: "",
    actualRpe: "", // RPE vraiment ressenti
    comment: "",
    setsDone: [],
  };
}

// Exercice terminé = il a des séries et elles sont toutes cochées
export function isExerciseDone(exercise) {
  const count = getSetCount(exercise);
  return count > 0 && countSetsDone(exercise) === count;
}

/* ===== Séries cochées =====
   setsDone est une liste de vrai/faux, une case par série : [true, true, false, false]
   = séries 1 et 2 faites sur 4. Elle peut être plus courte ou plus longue que le nombre
   de séries (si on le change) : on ne regarde que les premières cases. */

// Nombre de cases à afficher : le nombre de séries (entier, entre 0 et MAX_SET_BOXES).
// Une course n'a qu'une case : faite ou pas.
export function getSetCount(exercise) {
  if (isRun(exercise)) {
    return 1;
  }
  return Math.min(
    MAX_SET_BOXES,
    Math.max(0, Math.floor(toNumber(exercise.sets))),
  );
}

// Nombre de séries cochées parmi les séries prévues
export function countSetsDone(exercise) {
  const count = getSetCount(exercise);
  return (exercise.setsDone || []).slice(0, count).filter(Boolean).length;
}

// Coche ou décoche une série. Renvoie une NOUVELLE liste (état React immuable).
export function toggleSet(exercise, setIndex) {
  const done = Array.from({ length: getSetCount(exercise) }, (_, index) =>
    Boolean(exercise.setsDone?.[index]),
  );
  done[setIndex] = !done[setIndex];
  return done;
}

// Planning de démonstration : une semaine d'exemple
export function createDefaultPlanning() {
  const week = createEmptyWeek();
  week.days[0] = {
    title: "Pull day",
    exercises: [
      {
        name: "Weighted pull-up",
        sets: 4,
        reps: 5,
        load: 35,
        rpe: 8,
        comment: "Full ROM",
      },
      { name: "Muscle-up", sets: 5, reps: 2, load: 5, rpe: 7, comment: "" },
      {
        name: "Barbell row",
        sets: 3,
        reps: 10,
        load: 70,
        rpe: 7.5,
        comment: "",
      },
    ],
  };
  week.days[2] = {
    title: "Push day",
    exercises: [
      { name: "Weighted dip", sets: 4, reps: 5, load: 60, rpe: 8, comment: "" },
      {
        name: "Overhead press",
        sets: 3,
        reps: 8,
        load: 45,
        rpe: 8.5,
        comment: "",
      },
    ],
  };
  week.days[4] = {
    title: "Legs",
    exercises: [
      {
        name: "Back squat",
        sets: 5,
        reps: 5,
        load: 130,
        rpe: 8,
        comment: "Belt on top sets",
      },
      {
        name: "Romanian deadlift",
        sets: 3,
        reps: 8,
        load: 100,
        rpe: 7,
        comment: "",
      },
    ],
  };
  return { currentWeek: 0, weeks: [week] };
}

// Sécurité : si les données sauvegardées sont incomplètes, on les répare
export function repairProfile(profile) {
  // Ancien profil avec nom et prénom : « Prénom Nom » devient le pseudo,
  // puis les deux anciens champs disparaissent
  const { lastname, firstname, ...rest } = profile;
  const pseudo =
    typeof profile.pseudo === "string"
      ? profile.pseudo
      : [firstname, lastname]
          .map((part) => String(part ?? "").trim())
          .filter(Boolean)
          .join(" ");
  return {
    ...createDefaultProfile(),
    ...rest,
    pseudo,
    // Ancien profil sans bio : vide (et pas celle du profil de démo)
    bio:
      typeof profile.bio === "string"
        ? profile.bio.slice(0, BIO_MAX_LENGTH)
        : "",
    // Un ancien profil sans sexe n'en reçoit pas un au hasard : vide = objectifs perso
    sex: profile.sex ?? "",
    records: profile.records || {},
    goals: profile.goals || {},
  };
}

export function repairPlanning(planning) {
  if (
    !planning ||
    !Array.isArray(planning.weeks) ||
    planning.weeks.length === 0
  ) {
    return createDefaultPlanning();
  }
  const currentWeek =
    planning.currentWeek >= 0 && planning.currentWeek < planning.weeks.length
      ? planning.currentWeek
      : 0;
  return { ...convertLegacyRuns(planning), currentWeek };
}

// Les courses écrites « 5 km » dans la case Reps (ancien format) deviennent
// des exercices de course. Renvoie un NOUVEAU planning.
function convertLegacyRuns(planning) {
  return {
    ...planning,
    weeks: planning.weeks.map((week) => ({
      ...week,
      days: week.days.map((day) => ({
        ...day,
        exercises: (day.exercises || []).map(convertLegacyRun),
      })),
    })),
  };
}

// Nombre de répétitions d'une case « Reps » :
// "8-10" -> 8 (bas de la fourchette), "5 km" ou "30-45 s" -> 0 (distance ou durée)
export function countReps(value) {
  const text = String(value).toLowerCase();
  if (/\d\s*(km|m|min|s|sec|h)\b/.test(text)) {
    return 0;
  }
  return toNumber(text);
}

// Résumé chiffré d'une semaine
export function getWeekTotals(week) {
  let sessions = 0;
  let sets = 0;
  let reps = 0;
  let tonnage = 0;
  let distance = 0; // km de course prévus (ou faits, si la distance réelle est écrite)

  week.days.forEach((day) => {
    if (day.exercises.length > 0) {
      sessions++;
    }
    day.exercises.forEach((exercise) => {
      if (isRun(exercise)) {
        distance += getRunDistance(exercise);
        return;
      }
      const exerciseSets = toNumber(exercise.sets);
      const exerciseReps = exerciseSets * countReps(exercise.reps);
      sets += exerciseSets;
      reps += exerciseReps;
      // Charge négative (élastique) : compte comme 0, elle ne retire pas de volume
      tonnage += exerciseReps * Math.max(0, toNumber(exercise.load));
    });
  });

  return { sessions, sets, reps, tonnage, distance };
}

// Jours d'entraînement (avec au moins un exercice) déjà cochés « terminés »
export function countDoneDays(week) {
  return week.days.filter((day) => day.done && day.exercises.length > 0).length;
}

// Jour choisi dans les onglets : un numéro de 0 (lundi) à 6 (dimanche).
// Une valeur abîmée (ou l'ancien "all" = toute la semaine) revient à lundi.
export function repairChosenDay(value) {
  return Number.isInteger(value) && value >= 0 && value <= 6 ? value : 0;
}

// Copie d'une semaine avec toutes les cases « terminé » et toutes les séries décochées
// (et sans les reps, charges et RPE réels : ils seront à remplir de nouveau)
export function resetDoneDays(week) {
  return {
    ...week,
    days: week.days.map((day) => ({
      ...day,
      done: false,
      exercises: day.exercises.map((exercise) => ({
        ...exercise,
        ...(isRun(exercise)
          ? { actualDistance: "", actualPace: "" }
          : { actualReps: "", actualLoad: "" }),
        actualRpe: "",
        setsDone: [],
      })),
    })),
  };
}

// Même exercice ? (même nom, sans tenir compte des majuscules et des espaces)
function sameExercise(a, b) {
  return (
    String(a?.name ?? "")
      .trim()
      .toLowerCase() ===
    String(b?.name ?? "")
      .trim()
      .toLowerCase()
  );
}

// Même séance ? (mêmes exercices, dans le même ordre). Sert à garder la case
// « Fait » d'un jour après un import : si une semaine a été supprimée, les
// suivantes ont remonté d'un cran et le jour à cette place n'est plus le même.
function sameDay(a, b) {
  const before = a?.exercises ?? [];
  const after = b?.exercises ?? [];
  return (
    before.length === after.length &&
    before.every((exercise, row) => sameExercise(exercise, after[row]))
  );
}

export function weekHasData(week) {
  return week.days.some((day) => day.exercises.length > 0 || day.title);
}

// Remplace des semaines du planning par celles du tableur. Renvoie un NOUVEAU planning
// (en React, on ne modifie jamais l'état directement).
export function mergeWeeks(planning, sheetWeeks) {
  const numbers = Object.keys(sheetWeeks).map(Number);
  const weeks = [...planning.weeks];
  while (weeks.length < Math.max(...numbers)) {
    weeks.push(createEmptyWeek());
  }
  numbers.forEach((number) => {
    const oldWeek = planning.weeks[number - 1];
    // Les jours déjà cochés « terminés » le restent après l'import, si c'est la même
    // séance (mêmes exercices). Les séries cochées et les valeurs réelles aussi, si
    // l'exercice à la même place a le même nom
    weeks[number - 1] = {
      ...sheetWeeks[number],
      days: sheetWeeks[number].days.map((day, index) => {
        const oldDay = oldWeek?.days[index];
        return {
          ...day,
          done: Boolean(oldDay?.done) && sameDay(oldDay, day),
          exercises: day.exercises.map((exercise, row) => {
            const oldExercise = oldDay?.exercises[row];
            if (!sameExercise(exercise, oldExercise)) {
              return exercise;
            }
            // Une valeur réelle écrite dans le tableur passe avant celle de l'app
            const keep = (field) => exercise[field] || oldExercise[field] || "";
            return {
              ...exercise,
              setsDone: oldExercise.setsDone || [],
              ...(isRun(exercise)
                ? {
                    actualDistance: keep("actualDistance"),
                    actualPace: keep("actualPace"),
                  }
                : {
                    actualReps: keep("actualReps"),
                    actualLoad: keep("actualLoad"),
                  }),
              actualRpe: keep("actualRpe"),
            };
          }),
        };
      }),
    };
  });
  // On garde la semaine que l'utilisateur regardait : c'est lui qui change de semaine
  return { ...planning, weeks, currentWeek: planning.currentWeek };
}

// Import d'un PDF ou d'une photo : range les séances lues dans une semaine.
// days : [{ day (0 = lundi), title, exercises }]. weekIndex = null : nouvelle semaine,
// ajoutée à la fin et affichée. Les jours importés remplacent ceux de la semaine
// (case « terminé » décochée) ; un jour sans nom lu garde son nom actuel.
// Les autres jours ne changent pas. Renvoie un NOUVEAU planning.
export function importDays(planning, weekIndex, days) {
  const isNew = weekIndex === null;
  const index = isNew ? planning.weeks.length : weekIndex;
  const oldWeek = isNew ? createEmptyWeek() : planning.weeks[index];
  const week = {
    ...oldWeek,
    days: oldWeek.days.map((day, dayIndex) => {
      const imported = days.filter((item) => item.day === dayIndex);
      if (imported.length === 0) {
        return day;
      }
      return {
        ...day,
        title: imported.find((item) => item.title)?.title || day.title,
        done: false,
        exercises: imported.flatMap((item) => item.exercises),
      };
    }),
  };
  const weeks = [...planning.weeks];
  weeks[index] = week;
  return { ...planning, weeks, currentWeek: index };
}

// Copie la semaine n° index (0 = semaine 1) dans une nouvelle semaine, ajoutée à la fin,
// et l'affiche. structuredClone crée une copie complète et indépendante ; les cases
// « terminé » repartent à zéro. Aucune semaine existante n'est remplacée.
export function duplicateWeek(planning, index) {
  if (index < 0 || index >= planning.weeks.length) {
    return planning;
  }
  const copy = resetDoneDays(structuredClone(planning.weeks[index]));
  return {
    ...planning,
    weeks: [...planning.weeks, copy],
    currentWeek: planning.weeks.length,
  };
}

// Supprime la semaine n° index (0 = semaine 1). Les semaines suivantes avancent d'un
// rang (la semaine 4 devient la 3). On reste sur la même place dans la liste : la
// semaine qui suit s'affiche, ou la précédente si on a supprimé la dernière.
// La dernière semaine restante ne se supprime pas.
export function removeWeek(planning, index) {
  if (
    planning.weeks.length <= 1 ||
    index < 0 ||
    index >= planning.weeks.length
  ) {
    return planning;
  }
  const weeks = planning.weeks.filter((week, position) => position !== index);
  return {
    ...planning,
    weeks,
    currentWeek: Math.min(index, weeks.length - 1),
  };
}
