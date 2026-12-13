import { useState } from "react";
import DaySection from "./DaySection.jsx";
import DayTabs from "./DayTabs.jsx";
import SheetsBar from "./SheetsBar.jsx";
import { STORAGE_KEYS } from "../config.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { useTranslation } from "../hooks/useTranslation.js";
import {
  countDoneDays,
  createEmptyExercise,
  createEmptyWeek,
  getWeekTotals,
  removeWeek,
  repairChosenDay,
  resetDoneDays,
  weekHasData,
} from "../utils/planning.js";
import { createEmptyRun, switchExerciseKind } from "../utils/run.js";

// Tableau des séances : navigation entre les semaines, import Google Sheets, 7 jours
// onShare(jour, numéroDuJour) : partage en Story d'un jour terminé
export default function SessionsPanel({ planning, setPlanning, onShare }) {
  const { t, language } = useTranslation();
  const [newExercise, setNewExercise] = useState(null); // { day, row } du dernier ajout
  // Jour choisi dans les onglets : 0 (lundi) à 6 (dimanche), lundi au premier lancement.
  // C'est l'utilisateur qui le change ; il est mémorisé et retrouvé à la prochaine ouverture.
  const [shownDay, setShownDay] = useLocalStorage(
    STORAGE_KEYS.day,
    () => 0,
    repairChosenDay,
  );

  const { weeks, currentWeek } = planning;
  const week = weeks[currentWeek];
  const totals = getWeekTotals(week);
  const doneDays = countDoneDays(week);
  const day = week.days[shownDay];

  function toggleDone(dayIndex, done) {
    updateDay(dayIndex, (current) => ({ ...current, done }));
  }

  // Changer de semaine garde le même onglet de jour
  function goToWeek(index) {
    setNewExercise(null);
    setPlanning((current) => ({ ...current, currentWeek: index }));
  }

  // Modifie un jour de la semaine affichée, sans toucher à l'état d'origine
  function updateDay(dayIndex, changeDay) {
    setPlanning((current) => {
      const updatedWeeks = [...current.weeks];
      const updatedWeek = { days: [...updatedWeeks[current.currentWeek].days] };
      updatedWeek.days[dayIndex] = changeDay(updatedWeek.days[dayIndex]);
      updatedWeeks[current.currentWeek] = updatedWeek;
      return { ...current, weeks: updatedWeeks };
    });
  }

  function addWeek() {
    setPlanning((current) => ({
      weeks: [...current.weeks, createEmptyWeek()],
      currentWeek: current.weeks.length,
    }));
  }

  function copyPreviousWeek() {
    if (
      weekHasData(week) &&
      !window.confirm(
        t("sessions.confirmCopy", {
          week: currentWeek + 1,
          previous: currentWeek,
        }),
      )
    ) {
      return;
    }
    setPlanning((current) => {
      const updatedWeeks = [...current.weeks];
      // structuredClone crée une copie complète et indépendante de la semaine précédente
      // (les cases « terminé » repartent à zéro)
      updatedWeeks[current.currentWeek] = resetDoneDays(
        structuredClone(updatedWeeks[current.currentWeek - 1]),
      );
      return { ...current, weeks: updatedWeeks };
    });
  }

  // Supprime la semaine choisie dans le menu déroulant (après confirmation)
  function removeShownWeek() {
    const isLast = currentWeek === weeks.length - 1;
    const message = isLast
      ? t("sessions.confirmDelete", { week: currentWeek + 1 })
      : t("sessions.confirmDeleteRenumber", {
          week: currentWeek + 1,
          next: currentWeek + 2,
        });
    if (!window.confirm(message)) {
      return;
    }
    setPlanning((current) => removeWeek(current, current.currentWeek));
  }

  return (
    // Colonne : petit bouton d'import discret au-dessus du cadre, puis le tableau
    <div className="sessions-column">
      <SheetsBar planning={planning} setPlanning={setPlanning} />

      <section
        id="sessions"
        className="panel sessions"
        aria-labelledby="sessions-title"
      >
        <div className="panel-header">
          <h2 id="sessions-title">{t("sessions.title")}</h2>

          <div className="week-nav">
            <button
              type="button"
              className="btn-icon"
              aria-label={t("sessions.previousWeek")}
              disabled={currentWeek === 0}
              onClick={() => goToWeek(currentWeek - 1)}
            >
              &#8249;
            </button>
            <label htmlFor="week-select" className="visually-hidden">
              {t("sessions.chooseWeek")}
            </label>
            <select
              id="week-select"
              value={currentWeek}
              onChange={(event) => goToWeek(Number(event.target.value))}
            >
              {weeks.map((item, index) => (
                <option key={index} value={index}>
                  {t("sessions.weekOption", {
                    n: index + 1,
                    total: weeks.length,
                  })}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn-icon"
              aria-label={t("sessions.nextWeek")}
              disabled={currentWeek === weeks.length - 1}
              onClick={() => goToWeek(currentWeek + 1)}
            >
              &#8250;
            </button>
          </div>
        </div>

        <div className="week-actions">
          <button type="button" className="btn-secondary" onClick={addWeek}>
            {t("sessions.addWeek")}
          </button>
          <button
            type="button"
            className="btn-secondary"
            disabled={currentWeek === 0}
            onClick={copyPreviousWeek}
          >
            {t("sessions.copyWeek")}
          </button>
          <button
            type="button"
            className="btn-danger"
            disabled={weeks.length === 1}
            onClick={removeShownWeek}
          >
            {t("sessions.deleteWeek", { week: currentWeek + 1 })}
          </button>
        </div>

        <p className="week-summary" aria-live="polite">
          {t("units.session", { n: totals.sessions })} ·{" "}
          {t("units.set", { n: totals.sets })} ·{" "}
          {t("units.rep", { n: totals.reps })} ·{" "}
          {/* 12,345 en anglais, 12 345 en français */}
          {t("sessions.lifted", {
            kg: Math.round(totals.tonnage).toLocaleString(language),
          })}
          {totals.distance > 0 && (
            <>
              {" "}
              ·{" "}
              {t("sessions.km", {
                km: (Math.round(totals.distance * 10) / 10).toLocaleString(
                  language,
                ),
              })}
            </>
          )}
          {totals.sessions > 0 && (
            <>
              {" "}
              ·{" "}
              <strong>
                {t("sessions.doneCount", {
                  done: doneDays,
                  total: totals.sessions,
                })}
              </strong>
            </>
          )}
        </p>

        <DayTabs week={week} shownDay={shownDay} onChoose={setShownDay} />

        {totals.sessions > 0 && doneDays === totals.sessions && (
          <p className="week-complete">{t("sessions.weekComplete")}</p>
        )}

        {/* Un seul jour affiché : celui de l'onglet choisi */}
        <DaySection
          // la clé change avec la semaine et le jour : React recrée le jour proprement
          key={currentWeek + "-" + shownDay}
          day={day}
          dayIndex={shownDay}
          focusRow={newExercise?.day === shownDay ? newExercise.row : null}
          onToggleDone={(done) => toggleDone(shownDay, done)}
          onShare={() => onShare(day, shownDay)}
          onChangeTitle={(title) =>
            updateDay(shownDay, (current) => ({ ...current, title }))
          }
          onChangeExercise={(row, field, value) =>
            updateDay(shownDay, (current) => ({
              ...current,
              exercises: current.exercises.map((exercise, index) =>
                index === row ? { ...exercise, [field]: value } : exercise,
              ),
            }))
          }
          onAddExercise={(kind) => {
            setNewExercise({ day: shownDay, row: day.exercises.length });
            updateDay(shownDay, (current) => ({
              ...current,
              exercises: [
                ...current.exercises,
                kind === "run" ? createEmptyRun() : createEmptyExercise(),
              ],
            }));
          }}
          onSwitchKind={(row, kind) => {
            setNewExercise(null);
            updateDay(shownDay, (current) => ({
              ...current,
              exercises: current.exercises.map((exercise, index) =>
                index === row ? switchExerciseKind(exercise, kind) : exercise,
              ),
            }));
          }}
          onDeleteExercise={(row) => {
            setNewExercise(null);
            updateDay(shownDay, (current) => ({
              ...current,
              exercises: current.exercises.filter(
                (exercise, index) => index !== row,
              ),
            }));
          }}
        />
      </section>
    </div>
  );
}
