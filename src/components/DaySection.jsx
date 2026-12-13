import { useState } from "react";
import { EXERCISE_FIELDS } from "../config.js";
import {
  countSetsDone,
  getSetCount,
  isExerciseDone,
  toggleSet,
} from "../utils/planning.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Cases à cocher d'un exercice : une case numérotée par série, puis « 2/4 »
function SetChecks({ exercise, label, onToggle }) {
  const { t } = useTranslation();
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
function withKg(value) {
  return /^[\d.,+-]+$/.test(String(value).trim()) ? value + " kg" : value;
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
// (t = fonction de traduction, passée en paramètre)
function describeExercise(exercise, t) {
  const parts = [];
  if (exercise.sets || exercise.reps) {
    parts.push([exercise.sets, exercise.reps].filter(Boolean).join(" × "));
  }
  const load = plannedAndActual(exercise.load, exercise.actualLoad, withKg, t);
  if (load) {
    parts.push(load);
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
  if (countSetsDone(exercise) > 0) {
    parts.push(
      t("day.recapSets", {
        done: countSetsDone(exercise),
        count: getSetCount(exercise),
      }),
    );
  }
  return parts.join(" · ");
}

// Un jour de la semaine : nom de séance + tableau d'exercices modifiable
// - onChangeTitle(texte), onChangeExercise(ligne, champ, valeur)
// - onAddExercise(), onDeleteExercise(ligne), onToggleDone(coché)
// - onShare() : ouvre le partage en Story (jour terminé)
// - focusRow : ligne qui doit recevoir le curseur (nouvel exercice), sinon null
export default function DaySection({
  day,
  dayIndex,
  focusRow,
  onChangeTitle,
  onChangeExercise,
  onAddExercise,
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
  const dayName = t("days")[dayIndex];
  const isRest = day.exercises.length === 0;
  const isDone = Boolean(day.done) && !isRest;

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

  // Case « terminé » : seulement pour les jours avec des exercices
  const doneCheckbox = !isRest && (
    <label className="day-done">
      <input
        type="checkbox"
        checked={isDone}
        onChange={(event) => onToggleDone(event.target.checked)}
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

      {!isRest && (
        <div className="table-wrapper">
          <table className="exercise-table">
            <caption className="visually-hidden">
              {t("day.caption", { day: dayName })}
            </caption>
            <thead>
              <tr>
                {EXERCISE_FIELDS.map((field) => (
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
                <th scope="col" className="col-checks">
                  {t("day.setsDone")}
                </th>
                <th scope="col">
                  <span className="visually-hidden">{t("day.actions")}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {day.exercises.map((exercise, rowIndex) =>
                isCollapsed(exercise, rowIndex) ? (
                  // Exercice terminé : une barre, cliquer dessus rouvre la carte
                  <tr key={rowIndex} className="exercise-collapsed">
                    <td colSpan={EXERCISE_FIELDS.length + 2}>
                      <button
                        type="button"
                        className="exercise-collapsed-btn"
                        aria-expanded="false"
                        aria-label={t("day.openExercise", {
                          name:
                            exercise.name ||
                            t("day.exerciseLower", { n: rowIndex + 1 }),
                        })}
                        onClick={() =>
                          setOpenRows((current) => [...current, rowIndex])
                        }
                      >
                        <span className="collapsed-check" aria-hidden="true">
                          ✓
                        </span>
                        <span className="collapsed-name">
                          {exercise.name ||
                            t("day.exercise", { n: rowIndex + 1 })}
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
                ) : (
                  <tr
                    key={rowIndex}
                    className={
                      collapsingRows.includes(rowIndex)
                        ? "is-collapsing"
                        : openRows.includes(rowIndex)
                          ? "is-reopened"
                          : ""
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
                    {EXERCISE_FIELDS.map((field) => {
                      const label = t("fields." + field.key);
                      return (
                        <td
                          key={field.key}
                          className={
                            "col-" +
                            field.key +
                            (field.actualOf ? " is-actual" : "")
                          }
                          data-label={label}
                        >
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
                            placeholder={
                              field.actualOf
                                ? String(exercise[field.actualOf] ?? "")
                                : t("placeholders")[field.key]
                            }
                            autoFocus={
                              field.key === "name" && rowIndex === focusRow
                            }
                            aria-label={t("day.fieldAria", {
                              field: label,
                              n: rowIndex + 1,
                              day: dayName,
                            })}
                            value={exercise[field.key] ?? ""}
                            onChange={(event) =>
                              onChangeExercise(
                                rowIndex,
                                field.key,
                                event.target.value,
                              )
                            }
                          />
                        </td>
                      );
                    })}
                    <td className="col-checks" data-label={t("day.setsDone")}>
                      <SetChecks
                        exercise={exercise}
                        label={t("day.setsGroup", {
                          name:
                            exercise.name ||
                            t("day.exerciseLower", { n: rowIndex + 1 }),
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
                          // Les numéros de ligne vont changer : on repart à zéro
                          setOpenRows([]);
                          setCollapsingRows([]);
                          onDeleteExercise(rowIndex);
                        }}
                      >
                        &times;
                      </button>
                    </td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>
      )}

      <button
        type="button"
        className="btn-secondary btn-small btn-add-exercise"
        aria-label={t("day.addExerciseAria", { day: dayName })}
        onClick={onAddExercise}
      >
        {t("day.addExercise")}
      </button>
    </section>
  );
}
