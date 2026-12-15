/* Import d'une séance depuis un PDF ou une photo : le texte lu dans le fichier
   devient des exercices. Calcul pur, sans affichage.

   Deux façons d'écrire une séance sont reconnues :
   A) en texte libre, un exercice par ligne :
        Lundi — Upper tirage
        Tractions lestées 4x6 +20kg RPE 8
        Squat : 5 séries de 5 à 100 kg @7, repos 3 min
        Footing 5 km 5:30/km
   B) en tableau, avec une ligne de titres (Exercice | Séries | Reps | Charge | RPE) :
      les valeurs de chaque ligne sont rangées dans l'ordre des titres. */

import { COLUMN_ALIASES } from "../config.js";
import { normalize } from "./format.js";
import { createExerciseFromSheet, parseDay } from "./sheets.js";

// Séparateur de cases : « | » (ajouté par la lecture des PDF) ou tabulation
const CELL_SEPARATOR = / *[|\t] */;

// Une valeur de tableau : 8, 8-10, 7,5, +20kg, 5:30, @8, 2'30…
const VALUE_TOKEN =
  /^[@+-]?\d+(?:[.,:'’]\d+)?(?:\s*[-–à]\s*\d+(?:[.,]\d+)?)?\s*(?:kg|km|s|sec|min|'|")?$/i;

// Cases d'une ligne de tableau. Les cases vides du milieu sont gardées (sinon les
// valeurs suivantes changeraient de colonne) ; un « | » au début ou à la fin est ignoré.
function splitCells(line) {
  if (!/[|\t]/.test(line)) {
    return [line];
  }
  return line
    .replace(/^\s*\|/, "")
    .replace(/\|\s*$/, "")
    .split(CELL_SEPARATOR);
}

// Petits nettoyages du texte lu (surtout la reconnaissance des photos)
function cleanLine(line) {
  return line
    .replace(/\u00a0/g, " ") // espace insécable
    .replace(/[×✕]/g, "x")
    .replace(/[’`´]/g, "'")
    .replace(/ +/g, " ") // espaces multiples (les tabulations séparent des cases)
    .trim();
}

// Retire la puce ou le numéro au début d'une ligne : « 1. », « 2) », « - », « • »
function stripBullet(text) {
  return text.replace(/^(?:\d{1,2}\s*[.)]|[-•*–·>])\s+/, "");
}

// Nom de l'exercice nettoyé de ses séparateurs en fin de nom : « Squat : » -> « Squat »
function cleanName(text) {
  return text.replace(/[\s:;,.=|–—-]+$/, "").replace(/^[\s:;,.|–—-]+/, "");
}

// « Lundi », « LUNDI — Push », « Monday: Pull », « Jour 2 - Jambes »
// Renvoie { day, title } ou null si la ligne n'est pas un jour
export function readDayLine(line) {
  const text = stripBullet(line);
  const match = normalize(text).match(
    /^(?:(jour|day|seance|session)\s*(\d)|([a-z]+))\.?(?:\s*[—–:\-|]+\s*(.*)|\s+(.*)|$)/,
  );
  if (!match) {
    return null;
  }
  const day = match[2] ? parseDay(match[2]) : parseDay(match[3]);
  if (day === -1) {
    return null;
  }
  // Une ligne « Lun 4x8 … » est un exercice mal écrit, pas un jour
  const rest = match[4] ?? match[5] ?? "";
  if (/\d+\s*x\s*\d+|\d+\s*(?:kg|km)/.test(rest)) {
    return null;
  }
  // Le titre garde les majuscules et accents d'origine : on retire le jour du début
  const title = cleanName(text.replace(/^\S+(?:\s*\d)?\.?\s*[—–:\-|]*\s*/, ""));
  return { day, title };
}

// Ligne de titres d'un tableau : renvoie la liste ordonnée des champs, ou null.
// Les titres en deux mots (« Charge réelle », « RPE réel ») sont essayés en premier.
export function readHeaderLine(line) {
  const cells = splitCells(line);
  const words =
    cells.length > 1
      ? cells
      : line.split(" ").filter((word) => !/^\(.*\)$/.test(word));
  const fields = [];
  for (let i = 0; i < words.length; i++) {
    const two = i + 1 < words.length && fieldOf(words[i] + " " + words[i + 1]);
    if (cells.length <= 1 && two) {
      fields.push(two);
      i++;
      continue;
    }
    fields.push(fieldOf(words[i]));
  }
  const known = fields.filter(Boolean);
  if (!known.includes("name") || known.length < 3) {
    return null;
  }
  return fields;
}

function fieldOf(header) {
  const key = normalize(header).replace(/\s*\(.*\)$/, "");
  for (const field in COLUMN_ALIASES) {
    if (COLUMN_ALIASES[field].includes(key)) {
      return field;
    }
  }
  return null;
}

// Tableau : la ligne « Squat | 4 | 8 | 100 | 8 » (ou « Squat 4 8 100 8 » lu sur une
// photo) est rangée dans l'ordre des titres. Renvoie un objet { champ: valeur } ou null.
function readTableRow(line, fields) {
  const cells = splitCells(line);
  if (cells.length > 1) {
    const values = {};
    fields.forEach((field, index) => {
      if (field && cells[index] !== undefined) {
        values[field] = cells[index];
      }
    });
    return values.name ? values : null;
  }

  // Une seule case : le nom est le début de la ligne, jusqu'au premier chiffre
  const firstDigit = line.search(/[@+-]?\d/);
  if (firstDigit <= 0) {
    return null;
  }
  const values = { name: cleanName(line.slice(0, firstDigit)) };
  const tokens = line
    .slice(firstDigit)
    .split(" ")
    .filter((token) => VALUE_TOKEN.test(token));
  const valueFields = fields.filter((field) => field && field !== "name");
  tokens.forEach((token, index) => {
    if (valueFields[index]) {
      values[valueFields[index]] = token.replace(/^@/, "");
    }
  });
  return values.name ? values : null;
}

// Texte libre : « Squat 4x8 100kg RPE 8, repos 2 min ». Renvoie { champ: valeur } ou
// null si la ligne ne ressemble pas à un exercice (ni séries, ni reps, ni distance).
export function readFreeLine(line) {
  const text = stripBullet(line);
  const firstDigit = text.search(/\d/);
  if (firstDigit <= 0) {
    return null;
  }
  const name = cleanName(text.slice(0, firstDigit).replace(/[@+]$/, ""));
  if (!/[a-zà-ÿ]{2}/i.test(name)) {
    return null;
  }
  const rest = text.slice(firstDigit);
  const values = { name };

  // Repos : « repos 2 min », « rest 90s », « récup 2'30 » (lu en premier pour ne pas
  // confondre ses chiffres avec ceux des séries)
  let body = rest;
  const rest_ = body.match(
    /(?:repos|rest|r[ée]cup(?:[ée]ration)?)\s*:?\s*(\d+\s*(?:min|mn|s|sec|'|")?\s*(?:\d+\s*(?:s|")?)?)/i,
  );
  if (rest_) {
    values.rest = rest_[1].trim();
    body = body.replace(rest_[0], " ");
  }

  // Course : « 5 km », « 10,5km », allure « 5:30/km » ou « 5'30 min/km »
  const distance = body.match(/(\d+(?:[.,]\d+)?)\s*km\b(?!\s*\/)/i);
  if (distance) {
    values.distance = distance[1];
    const pace = body.match(/(\d{1,2})\s*[:']\s*(\d{2})/);
    if (pace) {
      values.pace = pace[1] + ":" + pace[2];
    }
  }

  // RPE : « RPE 8 », « RPE 7-8 », « @8 »
  const rpe =
    body.match(/rpe\s*:?\s*(\d+(?:[.,]\d+)?(?:\s*[-–]\s*\d+(?:[.,]\d+)?)?)/i) ||
    body.match(/@\s*(\d+(?:[.,]\d+)?)(?!\s*(?:kg|%|\d))/i);
  if (rpe && parseFloat(rpe[1].replace(",", ".")) <= 10) {
    values.rpe = rpe[1].replace(/\s+/g, "");
    body = body.replace(rpe[0], " ");
  }

  // Charge : « 100kg », « +20 kg », « -10kg » (élastique), « @ 100 kg »
  const load = body.match(/([+-]?\s?\d+(?:[.,]\d+)?)\s*kg/i);
  if (load) {
    values.load = load[1].replace(/\s+/g, "");
  }

  // Séries x reps : « 4x8 », « 4 x 8-10 », « 5 séries de 5 », « 3 sets of 10 »
  const setsReps =
    body.match(/(\d+)\s*x\s*(\d+(?:\s*[-–à]\s*\d+(?![\d.,]*\s*kg))?)/i) ||
    body.match(
      /(\d+)\s*(?:s[ée]ries?|sets?)\s*(?:de|of|x|:)?\s*(\d+(?:\s*[-–à]\s*\d+(?![\d.,]*\s*kg))?)/i,
    );
  if (setsReps) {
    values.sets = setsReps[1];
    values.reps = setsReps[2].replace(/\s*[–à]\s*/, "-").replace(/\s+/g, "");
  } else {
    const reps = body.match(
      /(\d+(?:\s*[-–]\s*\d+)?)\s*(?:reps?|r[ée]p[ée]titions?|r[ée]ps?)\b/i,
    );
    if (reps) {
      values.reps = reps[1].replace(/\s+/g, "");
    }
  }

  if (!values.sets && !values.reps && !values.distance) {
    return null;
  }
  return values;
}

// Texte lu -> { groups, exercises, ignored }
//   groups : [{ day (0 = lundi, -1 = jour non précisé), title, exercises }]
//   ignored : lignes qui ne sont ni un jour, ni un titre, ni un exercice
export function parseSessionText(text) {
  const groups = [];
  const ignored = [];
  let current = null;
  let headerFields = null;
  let exercises = 0;

  function groupFor(day, title) {
    let group = groups.find((item) => item.day === day);
    if (!group) {
      group = { day, title: "", exercises: [] };
      groups.push(group);
    }
    if (title && !group.title) {
      group.title = title;
    }
    return group;
  }

  String(text)
    .split(/\r?\n/)
    .map(cleanLine)
    .filter(Boolean)
    .forEach((line) => {
      const dayLine = readDayLine(line);
      if (dayLine) {
        current = groupFor(dayLine.day, dayLine.title);
        return;
      }
      const header = readHeaderLine(line);
      if (header) {
        headerFields = header;
        return;
      }
      const values =
        (headerFields && readTableRow(line, headerFields)) ||
        readFreeLine(line);
      if (!values) {
        ignored.push(line);
        return;
      }
      if (!current) {
        current = groupFor(-1, "");
      }
      const read = (field) => String(values[field] ?? "").trim();
      current.exercises.push({
        setsDone: [],
        ...createExerciseFromSheet(read),
      });
      exercises++;
    });

  return {
    groups: groups.filter((group) => group.exercises.length > 0 || group.title),
    exercises,
    ignored,
  };
}
