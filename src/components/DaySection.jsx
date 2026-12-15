import { useState } from "react";
import InfoTip from "./InfoTip.jsx";
import KindSwitchModal from "./KindSwitchModal.jsx";
import { track } from "../utils/analytics.js";
import { EXERCISE_FIELDS, RUN_FIELDS, STORAGE_KEYS } from "../config.js";
import {
  countSetsDone,
  getSetCount,
  isExerciseDone,
  toggleSet,
} from "../utils/planning.js";
import { isAssistable, toggleLoadSign } from "../utils/nen.js";
import { estimateRunTime, formatDuration, isRun } from "../utils/run.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Cases à cocher d'un exercice : une case numérotée par série, puis « 2/4 ».
// Une course n'a qu'une case : « Course faite ».
function SetChecks({ exercise, label, onToggle }) {
  const { t } = useTranslation();
  if (isRun(exercise)) {
    return (
      <label className="run-check">
        <input
          type="checkbox"
          checked={Boolean(exercise.setsDone?.[0])}
          aria-label={label}
          onChange={(event) => onToggle(0, event.target.closest("tr"))}
        />
        <span>{t("day.runDone")}</span>
      </label>
    );
  }
  const count = getSetCount(exercise);
  if (count === 0) {
    return <span className="set-checks-empty">{t("day.enterSets")}</span>;
  }
  const doneCount = countSetsDone(exercise);
  return (
    <div className="set-checks" role="group" aria-label={label}>
      {Array.from({ length: count }, (_, setIndex) => (
        <label key={setIndex} className="set-check">
          <input
            type="checkbox"
            checked={Boolean(exercise.setsDone?.[setIndex])}
            aria-label={t("day.setOf", { i: setIndex + 1, count })}
            // On transmet aussi la ligne du tableau (sa hauteur sert à l'animation)
            onChange={(event) => onToggle(setIndex, event.target.closest("tr"))}
          />
          <span aria-hidden="true">{setIndex + 1}</span>
        </label>
      ))}
      <span
        className={"set-count" + (doneCount === count ? " is-complete" : "")}
      >
        {doneCount}/{count}
      </span>
    </div>
  );
}

// "35" -> "35 kg" ; un texte (« élastique rouge ») reste tel quel
// « Ne plus afficher » l'explication du bouton musculation / course.
// Lu au moment du clic (et non gardé dans un état React) : les 7 jours de la
// semaine sont affichés en même temps, et une case cochée dans l'un doit valoir
// tout de suite pour les autres.
function isKindHelpHidden() {
  try {
    return localStorage.getItem(STORAGE_KEYS.kindHelpHidden) === "true";
  } catch {
    return false;
  }
}

function hideKindHelp() {
  try {
    localStorage.setItem(STORAGE_KEYS.kindHelpHidden, "true");
  } catch {
    // Stockage plein ou bloqué : la fenêtre s'affichera encore, sans gravité
  }
}

function withKg(value) {
  return /^[\d.,+-]+$/.test(String(value).trim()) ? value + " kg" : value;
}

// "5" -> "5 km"
function withKm(value) {
  return /^[\d.,]+$/.test(String(value).trim()) ? value + " km" : value;
}

// "5:30" -> "5:30 /km"
function withPace(value) {
  return value + " /km";
}

// Valeur prévue + valeur réelle : "35 kg (actual 37.5 kg)"
function plannedAndActual(planned, actual, format, t) {
  const text = planned !== "" && planned != null ? format(planned) : "";
  if (actual === "" || actual == null) {
    return text;
  }
  const real = t("day.actual", { value: format(actual) });
  return text ? text + " (" + real + ")" : real;
}

// Résumé court d'un exercice pour un jour terminé :
// "4 × 5 · 35 kg (actual 37.5 kg) · RPE 8 (actual 8.5) · 4/4 sets done"
// Course : "5 km (actual 5.2 km) · 5:30 /km · ≈ 28:36 · RPE 7"
// (t = fonction de traduction, passée en paramètre)
export function describeExercise(exercise, t) {
  const parts = [];
  if (isRun(exercise)) {
    const distance = plannedAndActual(
      exercise.distance,
      exercise.actualDistance,
      withKm,
      t,
    );
    if (distance) parts.push(distance);
    const pace = plannedAndActual(
      exercise.pace,
      exercise.actualPace,
      withPace,
      t,
    );
    if (pace) parts.push(pace);
    const time = estimateRunTime(exercise);
    if (time) parts.push("≈ " + formatDuration(time));
  } else {
    if (exercise.sets || exercise.reps || exercise.actualReps) {
      const reps = plannedAndActual(
        exercise.reps,
        exercise.actualReps,
        (value) => value,
        t,
      );
      parts.push([exercise.sets, reps].filter(Boolean).join(" × "));
    }
    const load = plannedAndActual(
      exercise.load,
      exercise.actualLoad,
      withKg,
      t,
    );
    if (load) parts.push(load);
  }
  const rpe = plannedAndActual(
    exercise.rpe,
    exercise.actualRpe,
    (value) => value,
    t,
  );
  if (rpe) {
    parts.push("RPE " + rpe);
  }
  if (!isRun(exercise) && countSetsDone(exercise) > 0) {
    parts.push(
      t("day.recapSets", {
        done: countSetsDone(exercise),
        count: getSetCount(exercise),
      }),
    );
  }
  return parts.join(" · ");
}

// Un jour de la semaine : nom de séance + exercices modifiables.
// Musculation et course sont dans deux tableaux : leurs colonnes ne sont pas les mêmes.
// - onChangeTitle(texte), onChangeExercise(ligne, champ, valeur)
// - onAddExercise(type) : type = "strength" ou "run"
// - onSwitchKind(ligne, type) : change un exercice en course, ou l'inverse
// - onDeleteExercise(ligne), onToggleDone(coché)
// - onShare() : ouvre le partage en Story (jour terminé)
// - focusRow : ligne qui doit recevoir le curseur (nouvel exercice), sinon null
export default function DaySection({
  day,
  dayIndex,
  focusRow,
  onChangeTitle,
  onChangeExercise,
  onAddExercise,
  onSwitchKind,
  onDeleteExercise,
  onToggleDone,
  onShare,
}) {
  const { t } = useTranslation();
  // Un exercice terminé (toutes les séries cochées) s'aplatit en une barre.
  // - openRows : exercices terminés que l'utilisateur a rouverts en cliquant sur la barre
  // - collapsingRows : exercices en train de s'aplatir (le temps de l'animation)
  const [openRows, setOpenRows] = useState([]);
  const [collapsingRows, setCollapsingRows] = useState([]);
  // Changement musculation <-> course en attente de confirmation :
  // { rowIndex, to: "run" | "strength", name } (null = fenêtre fermée)
  const [pendingSwitch, setPendingSwitch] = useState(null);
  const dayName = t("days")[dayIndex];

  function switchKind(rowIndex, to) {
    resetRows();
    onSwitchKind(rowIndex, to);
  }

  // Bouton du type : la 1re fois (tant que « Ne plus afficher » n'est pas coché),
  // une fenêtre explique ce qu'il fait avant de changer quoi que ce soit
  function askSwitchKind(rowIndex, to, name) {
    if (isKindHelpHidden()) {
      switchKind(rowIndex, to);
    } else {
      setPendingSwitch({ rowIndex, to, name });
    }
  }
  const isRest = day.exercises.length === 0;
  const isDone = Boolean(day.done) && !isRest;

  // Numéros de ligne (dans day.exercises) de chaque type
  const strengthRows = [];
  const runRows = [];
  day.exercises.forEach((exercise, rowIndex) =>
    (isRun(exercise) ? runRows : strengthRows).push(rowIndex),
  );

  function isCollapsed(exercise, rowIndex) {
    return (
      isExerciseDone(exercise) &&
      !openRows.includes(rowIndex) &&
      !collapsingRows.includes(rowIndex)
    );
  }

  // Coche ou décoche une série. Si c'était la dernière, la carte s'aplatit.
  function toggleExerciseSet(exercise, rowIndex, setIndex, row) {
    const setsDone = toggleSet(exercise, setIndex);
    onChangeExercise(rowIndex, "setsDone", setsDone);
    // Statistique : une série de plus cochée (on ne compte pas les décochages)
    if (
      setsDone.filter(Boolean).length >
      (exercise.setsDone ?? []).filter(Boolean).length
    ) {
      track("set_checked");
    }
    if (isExerciseDone({ ...exercise, setsDone })) {
      // Hauteur de départ de l'animation : la hauteur actuelle de la carte
      row?.style.setProperty("--full-height", row.offsetHeight + "px");
      setOpenRows((current) => current.filter((index) => index !== rowIndex));
      setCollapsingRows((current) => [...current, rowIndex]);
    }
  }

  // Fin de l'animation : la carte est remplacée par la barre
  function finishCollapse(rowIndex) {
    setCollapsingRows((current) =>
      current.filter((index) => index !== rowIndex),
    );
  }

  // Les numéros de ligne vont changer (suppression, changement de type) : on repart à zéro
  function resetRows() {
    setOpenRows([]);
    setCollapsingRows([]);
  }

  // Case « terminé » : seulement pour les jours avec des exercices
  const doneCheckbox = !isRest && (
    <label className="day-done">
      <input
        type="checkbox"
        checked={isDone}
        onChange={(event) => {
          onToggleDone(event.target.checked);
          // Statistique : séance cochée « Fait »
          if (event.target.checked) track("day_done");
        }}
      />
      <span>{t("day.done")}</span>
    </label>
  );

  // Jour terminé : en-tête + résumé en lecture seule, sans champs à remplir
  if (isDone) {
    return (
      <section
        className="day is-done"
        aria-label={t("day.doneAria", { day: dayName })}
      >
        <div className="day-header">
          <h3>
            <span aria-hidden="true">✓ </span>
            {dayName}
          </h3>
          <p className="day-title-text">{day.title || t("day.session")}</p>
          {doneCheckbox}
        </div>
        <ul className="day-recap">
          {day.exercises.map((exercise, rowIndex) => (
            <li key={rowIndex}>
              <span className="recap-name">
                {isRun(exercise) && <span aria-hidden="true">🏃 </span>}
                {exercise.name || t("day.exercise", { n: rowIndex + 1 })}
              </span>
              <span className="recap-detail">
                {describeExercise(exercise, t)}
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn-story-share"
          aria-haspopup="dialog"
          onClick={onShare}
        >
          <span aria-hidden="true">✦ </span>
          {t("day.share")}
        </button>
      </section>
    );
  }

  // Une ligne d'exercice (carte sur téléphone)
  function renderRow(exercise, rowIndex, fields, run) {
    const exerciseName =
      exercise.name || t("day.exerciseLower", { n: rowIndex + 1 });
    if (isCollapsed(exercise, rowIndex)) {
      // Exercice terminé : une barre, cliquer dessus rouvre la carte
      return (
        <tr key={rowIndex} className="exercise-collapsed">
          <td colSpan={fields.length + (run ? 3 : 2)}>
            <button
              type="button"
              className="exercise-collapsed-btn"
              aria-expanded="false"
              aria-label={t("day.openExercise", { name: exerciseName })}
              onClick={() => setOpenRows((current) => [...current, rowIndex])}
            >
              <span className="collapsed-check" aria-hidden="true">
                ✓
              </span>
              <span className="collapsed-name">
                {exercise.name || t("day.exercise", { n: rowIndex + 1 })}
              </span>
              <span className="collapsed-detail">
                {describeExercise(exercise, t)}
              </span>
              <span className="collapsed-arrow" aria-hidden="true">
                ▾
              </span>
            </button>
          </td>
        </tr>
      );
    }
    const time = run ? estimateRunTime(exercise) : null;
    return (
      <tr
        key={rowIndex}
        className={
          (run ? "is-run " : "") +
          (collapsingRows.includes(rowIndex)
            ? "is-collapsing"
            : openRows.includes(rowIndex)
              ? "is-reopened"
              : "")
        }
        onAnimationEnd={(event) => {
          if (
            event.target === event.currentTarget &&
            collapsingRows.includes(rowIndex)
          ) {
            finishCollapse(rowIndex);
          }
        }}
      >
        {fields.map((field) => {
          const label = t("fields." + field.key);
          // Dips, tractions, muscle-ups : bouton ± (devant la case, comme un signe)
          // pour une charge négative (élastique).
          // Utile surtout sur iPhone, dont le clavier numérique n'a pas de touche « − ».
          const signable =
            !run &&
            (field.key === "load" || field.key === "actualLoad") &&
            isAssistable(exercise.name);
          const value = exercise[field.key] ?? "";
          const isNegative = String(value).trim().startsWith("-");
          const input = (
            <input
              type={field.type}
              min={field.min}
              step={field.step}
              inputMode={
                field.inputMode ??
                (field.type === "number" ? "decimal" : undefined)
              }
              // Grisé : la valeur prévue pour les cases « réel »,
              // sinon un exemple (seulement pour les colonnes qui en ont un)
              // Dips, tractions, muscle-ups : l'exemple montre qu'une charge négative est possible
              placeholder={
                field.actualOf
                  ? String(exercise[field.actualOf] ?? "")
                  : signable
                    ? t("day.loadAssist.placeholder")
                    : t(run ? "runPlaceholders" : "placeholders")[field.key]
              }
              autoFocus={field.key === "name" && rowIndex === focusRow}
              aria-label={t("day.fieldAria", {
                field: label,
                n: rowIndex + 1,
                day: dayName,
              })}
              value={value}
              onChange={(event) =>
                onChangeExercise(rowIndex, field.key, event.target.value)
              }
            />
          );
          return (
            <td
              key={field.key}
              className={
                "col-" + field.key + (field.actualOf ? " is-actual" : "")
              }
              data-label={label}
            >
              {signable ? (
                <span className="load-field">
                  <button
                    type="button"
                    className="load-sign"
                    aria-pressed={isNegative}
                    aria-label={t("day.loadSign", { field: label })}
                    title={t("day.loadSignHint")}
                    onClick={() =>
                      onChangeExercise(
                        rowIndex,
                        field.key,
                        toggleLoadSign(value),
                      )
                    }
                  >
                    ±
                  </button>
                  {input}
                  {/* Bulle ⓘ (charge prévue seulement) : pourquoi une charge négative */}
                  {field.key === "load" && (
                    <InfoTip
                      floating
                      name="negativeLoad"
                      label={t("day.loadAssist.button")}
                    >
                      <span className="info-tip-title">
                        {t("day.loadAssist.title")}
                      </span>
                      <span className="info-tip-text">
                        {t("day.loadAssist.what")}
                      </span>
                      <span className="info-tip-text">
                        {t("day.loadAssist.how")}
                      </span>
                      <span className="info-tip-text">
                        {t("day.loadAssist.stats")}
                      </span>
                    </InfoTip>
                  )}
                </span>
              ) : (
                input
              )}
            </td>
          );
        })}
        {run && (
          // Temps estimé = distance × allure (calculé, pas un champ à remplir)
          <td className="col-time" data-label={t("fields.time")}>
            <output className="run-time">
              {time ? "≈ " + formatDuration(time) : "—"}
            </output>
          </td>
        )}
        <td
          className="col-checks"
          data-label={run ? t("day.runStatus") : t("day.setsDone")}
        >
          <SetChecks
            exercise={exercise}
            label={t(run ? "day.runDoneAria" : "day.setsGroup", {
              name: exerciseName,
              day: dayName,
            })}
            onToggle={(setIndex, row) =>
              toggleExerciseSet(exercise, rowIndex, setIndex, row)
            }
          />
        </td>
        <td className="col-action">
          <button
            type="button"
            className="btn-icon btn-delete"
            aria-label={t("day.deleteExercise", {
              n: rowIndex + 1,
              day: dayName,
            })}
            onClick={() => {
              resetRows();
              onDeleteExercise(rowIndex);
            }}
          >
            &times;
          </button>
          {/* Type de l'exercice : l'emoji montre le type ACTUEL (🏋️ musculation,
              🏃 course) et ⇄ indique qu'on peut changer */}
          <button
            type="button"
            className="btn-icon btn-kind"
            aria-label={t(run ? "day.toStrength" : "day.toRun", {
              name: exerciseName,
            })}
            title={t(run ? "day.toStrength" : "day.toRun", {
              name: exerciseName,
            })}
            onClick={() =>
              askSwitchKind(rowIndex, run ? "strength" : "run", exerciseName)
            }
          >
            <span aria-hidden="true">{run ? "🏃" : "🏋️"}</span>
            <span aria-hidden="true" className="btn-kind-arrow">
              ⇄
            </span>
          </button>
        </td>
      </tr>
    );
  }

  // Un tableau : musculation ou course
  function renderTable(rows, fields, run) {
    return (
      <div className={"table-wrapper" + (run ? " is-run-table" : "")}>
        <table className={"exercise-table" + (run ? " run-table" : "")}>
          <caption className={run ? "run-caption" : "visually-hidden"}>
            {run ? (
              <>
                <span aria-hidden="true">🏃 </span>
                {t("day.runCaption", { day: dayName })}
              </>
            ) : (
              t("day.caption", { day: dayName })
            )}
          </caption>
          <thead>
            <tr>
              {fields.map((field) => (
                <th
                  key={field.key}
                  scope="col"
                  className={
                    "col-" + field.key + (field.actualOf ? " is-actual" : "")
                  }
                >
                  {t("fields." + field.key)}
                </th>
              ))}
              {run && (
                <th scope="col" className="col-time">
                  {t("fields.time")}
                </th>
              )}
              <th scope="col" className="col-checks">
                {run ? t("day.runStatus") : t("day.setsDone")}
              </th>
              <th scope="col">
                <span className="visually-hidden">{t("day.actions")}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((rowIndex) =>
              renderRow(day.exercises[rowIndex], rowIndex, fields, run),
            )}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <section className={"day" + (isRest ? " is-rest" : "")}>
      <div className="day-header">
        <h3>{dayName}</h3>
        <input
          type="text"
          className="day-title"
          placeholder={t(isRest ? "day.restDay" : "day.sessionName")}
          aria-label={t("day.sessionNameAria", { day: dayName })}
          value={day.title}
          onChange={(event) => onChangeTitle(event.target.value)}
        />
        {doneCheckbox}
      </div>

      {strengthRows.length > 0 &&
        renderTable(strengthRows, EXERCISE_FIELDS, false)}
      {runRows.length > 0 && renderTable(runRows, RUN_FIELDS, true)}

      <div className="add-exercise-actions">
        <button
          type="button"
          className="btn-secondary btn-small btn-add-exercise"
          aria-label={t("day.addExerciseAria", { day: dayName })}
          onClick={() => onAddExercise("strength")}
        >
          {t("day.addExercise")}
        </button>
        <button
          type="button"
          className="btn-secondary btn-small btn-add-exercise btn-add-run"
          aria-label={t("day.addRunAria", { day: dayName })}
          onClick={() => onAddExercise("run")}
        >
          {t("day.addRun")}
        </button>
      </div>

      <KindSwitchModal
        pending={pendingSwitch}
        onCancel={() => setPendingSwitch(null)}
        onConfirm={(hideNextTime) => {
          if (hideNextTime) hideKindHelp();
          switchKind(pendingSwitch.rowIndex, pendingSwitch.to);
          setPendingSwitch(null);
        }}
      />
    </section>
  );
}
