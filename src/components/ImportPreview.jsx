import { useState } from "react";
import { describeExercise } from "./DaySection.jsx";
import { useTranslation } from "../hooks/useTranslation.js";

// Écran de vérification d'un import PDF ou photo : ce qui a été reconnu, jour par jour,
// avant de l'ajouter au planning. On choisit la semaine (en cours ou nouvelle) et,
// si le fichier ne nomme pas les jours, le jour de ces exercices.
// result = { groups, exercises, ignored, text } (voir utils/sessionText.js)
// onImport(weekIndex ou null, [{ day, title, exercises }])
export default function ImportPreview({
  result,
  currentWeek,
  defaultDay,
  onImport,
  onCancel,
}) {
  const { t } = useTranslation();
  const days = t("days");
  const [target, setTarget] = useState("current");
  const [undatedDay, setUndatedDay] = useState(defaultDay);

  function handleSubmit(event) {
    event.preventDefault();
    const groups = result.groups.map((group) =>
      group.day === -1 ? { ...group, day: Number(undatedDay) } : group,
    );
    onImport(target === "new" ? null : currentWeek, groups);
  }

  return (
    <form className="import-preview" onSubmit={handleSubmit}>
      <p>
        {t("import.previewIntro", {
          exercises: t("units.exercise", { n: result.exercises }),
        })}
      </p>

      <label htmlFor="import-week">{t("import.weekLabel")}</label>
      <select
        id="import-week"
        value={target}
        onChange={(event) => setTarget(event.target.value)}
      >
        <option value="current">
          {t("import.currentWeek", { n: currentWeek + 1 })}
        </option>
        <option value="new">{t("import.newWeek")}</option>
      </select>

      {result.groups.map((group) => (
        <section key={group.day} className="import-day">
          {group.day === -1 ? (
            <>
              <label htmlFor="import-day">{t("import.dayLabel")}</label>
              <select
                id="import-day"
                value={undatedDay}
                onChange={(event) => setUndatedDay(event.target.value)}
              >
                {days.map((name, index) => (
                  <option key={name} value={index}>
                    {name}
                  </option>
                ))}
              </select>
            </>
          ) : (
            <h3>{days[group.day]}</h3>
          )}
          {group.title && <p className="import-day-title">{group.title}</p>}
          <ul>
            {group.exercises.map((exercise, index) => (
              <li key={index}>
                <span className="recap-name">{exercise.name}</span>
                <span className="recap-detail">
                  {describeExercise(exercise, t)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {result.ignored.length > 0 && (
        <details className="import-details">
          <summary>{t("import.ignored", { n: result.ignored.length })}</summary>
          <ul>
            {result.ignored.map((line, index) => (
              <li key={index}>{line}</li>
            ))}
          </ul>
        </details>
      )}

      <p className="import-hint">{t("import.editLater")}</p>

      <div className="import-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          {t("import.cancel")}
        </button>
        <button type="submit">{t("import.submit")}</button>
      </div>
    </form>
  );
}
