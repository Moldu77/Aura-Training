import { useState } from "react";
import Gauge from "./Gauge.jsx";
import { HunterEmblem } from "./HunterRankAndTitle.jsx";
import NenHexagon from "./NenHexagon.jsx";
import NenHelpModal from "./NenHelpModal.jsx";
import { CHALLENGES, NEN_TYPES } from "../config.js";
import { formatRecord } from "../utils/format.js";
import { getAffinity } from "../utils/nen.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Bloc « Hunter stats » : type d'aura, 4 principes, jauges des mouvements.
// inModal = affiché dans une modale (téléphone) : la modale porte déjà le titre et le cadre.
export default function GaugesPanel({ stats, inModal = false }) {
  const { t } = useTranslation();
  const userType = NEN_TYPES[stats.typeIndex];
  const { details, principles } = stats;
  const best = details.best;
  // Modale « How is the Nen calculated? » ouverte ou fermée
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <section
      id={inModal ? undefined : "gauges"}
      className={inModal ? "gauges gauges-in-modal" : "panel gauges"}
      aria-labelledby={inModal ? "stats-modal-title" : "gauges-title"}
    >
      {!inModal && <h2 id="gauges-title">{t("stats.title")}</h2>}

      <div className="nen-type">
        <p className="nen-type-label">{t("stats.auraType")}</p>
        <p className="nen-type-name">
          {t("nenTypes." + userType.id + ".name")} ·{" "}
          {t("nenTypes." + userType.id + ".alt")}
        </p>
        <p className="nen-type-hint">
          {t("nenTypes." + userType.id + ".divination")}
        </p>
        <p className="nen-aura">
          <HunterEmblem
            rank={stats.rank}
            className="hunter-rank-emblem-small"
          />
          {t("stats.auraLevel", { n: stats.aura, rank: stats.rank })}
        </p>

        <NenHexagon scores={stats.scores} typeIndex={stats.typeIndex} />

        {/* Même données que l'hexagone, en liste (lisible sans le graphique) */}
        <ul className="nen-type-list">
          {NEN_TYPES.map((type, index) => (
            <li
              key={type.id}
              className={index === stats.typeIndex ? "is-user-type" : undefined}
            >
              <span className="nen-list-name">
                {t("nenTypes." + type.id + ".name")}
              </span>
              <span className="nen-list-score">{stats.scores[type.id]}%</span>
              <span className="nen-list-affinity">
                {t("stats.efficiency", {
                  n: getAffinity(index, stats.typeIndex),
                })}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <h3>{t("stats.principles")}</h3>
      <p className="gauge-note">
        {t("stats.smoothed", { n: details.smoothedWeeks })}
      </p>
      <ul className="gauge-list">
        <Gauge
          label="Ten"
          percent={principles.ten}
          detail={t("stats.tenDetail", {
            done: details.sessions,
            goal: details.sessionsGoal,
          })}
        />
        <Gauge
          label="Zetsu"
          percent={principles.zetsu}
          detail={t("stats.zetsuDetail", {
            mastered: details.mastered,
            total: details.checkedSets,
          })}
        />
        <Gauge
          label="Ren"
          percent={principles.ren}
          detail={t("stats.renDetail", {
            load: details.loadPercent,
            rpe: details.rpePercent,
          })}
        />
        <Gauge
          label="Hatsu"
          percent={principles.hatsu}
          detail={
            best
              ? t("movements." + best.movement.id) + " · " + best.percent + "%"
              : "—"
          }
        />
      </ul>

      <h3>
        {t("stats.mainLifts")}{" "}
        <span className="gauge-hint">{t("stats.prGoal")}</span>
      </h3>
      <ul className="gauge-list">
        {stats.lifts.map((lift) => (
          <Gauge
            key={lift.movement.id}
            label={t("movements." + lift.movement.id)}
            percent={lift.percent}
            detail={
              formatRecord(lift.movement, lift.record) +
              " / " +
              formatRecord(lift.movement, lift.goal)
            }
          />
        ))}
      </ul>

      {/* Défis de l'Association : débloqués (✓) ou encore verrouillés (🔒) */}
      <h3>
        {t("challengesPanel.title")}{" "}
        <span className="gauge-hint">
          {t("challengesPanel.count", {
            n: stats.unlockedChallenges.length,
            total: CHALLENGES.length,
          })}
        </span>
      </h3>
      <ul className="challenge-list">
        {CHALLENGES.map((id) => {
          const unlocked = stats.unlockedChallenges.includes(id);
          return (
            <li
              key={id}
              className={"challenge" + (unlocked ? " is-unlocked" : "")}
            >
              <span className="challenge-icon" aria-hidden="true">
                {unlocked ? "✓" : "🔒"}
              </span>
              <span className="challenge-text">
                <strong>{t("challenges." + id + ".name")}</strong>
                <span className="visually-hidden">
                  {" "}
                  (
                  {t(
                    unlocked
                      ? "challengesPanel.unlocked"
                      : "challengesPanel.locked",
                  )}
                  )
                </span>
                <span className="challenge-desc">
                  {t("challenges." + id + ".text")}
                </span>
              </span>
            </li>
          );
        })}
      </ul>

      {/* Le bouton est le seul moyen d'ouvrir la modale d'explication */}
      <div className="gauge-help">
        <button
          type="button"
          className="btn-secondary"
          aria-haspopup="dialog"
          onClick={() => setHelpOpen(true)}
        >
          {t("stats.help")}
        </button>
      </div>

      <NenHelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </section>
  );
}
