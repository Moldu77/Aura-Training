import { useState } from "react";
import Gauge from "./Gauge.jsx";
import HunterEmblem from "./HunterEmblem.jsx";
import NenHexagon from "./NenHexagon.jsx";
import NenHelpModal from "./NenHelpModal.jsx";
import { NEN_TYPES } from "../config.js";
import { formatRecord } from "../utils/format.js";
import { getAffinity } from "../utils/nen.js";
import { useMediaQuery } from "../hooks/useMediaQuery.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Parties du bloc, une par onglet sur téléphone
const SECTIONS = ["aura", "pillars", "lifts"];

// Bloc « Hunter stats » : type d'aura, 4 principes, jauges des mouvements.
// Téléphone (moins de 720 px) : une partie à la fois, choisie avec des onglets,
// et le tableau des 6 types replié, pour ne pas faire défiler 3 écrans.
// Ordinateur : tout est affiché.
// inModal = affiché dans une modale (téléphone) : la modale porte déjà le titre et le cadre.
export default function GaugesPanel({ stats, inModal = false }) {
  const { t } = useTranslation();
  const userType = NEN_TYPES[stats.typeIndex];
  const { details, principles } = stats;
  const best = details.best;
  // Modale « How is the Nen calculated? » ouverte ou fermée
  const [helpOpen, setHelpOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 720px)");
  // Onglet choisi sur téléphone (pas mémorisé : on repart de « Aura »)
  const [section, setSection] = useState("aura");
  const isShown = (id) => isDesktop || section === id;

  // Les 6 types en liste : mêmes données que l'hexagone, lisibles sans le graphique
  const typeList = (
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
  );

  return (
    <section
      id={inModal ? undefined : "gauges"}
      className={inModal ? "gauges gauges-in-modal" : "panel gauges"}
      aria-labelledby={inModal ? "stats-modal-title" : "gauges-title"}
    >
      {!inModal && <h2 id="gauges-title">{t("stats.title")}</h2>}

      {!isDesktop && (
        <div
          className="stats-tabs"
          role="group"
          aria-label={t("stats.tabs.label")}
        >
          {SECTIONS.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={section === id}
              onClick={() => setSection(id)}
            >
              {t("stats.tabs." + id)}
            </button>
          ))}
        </div>
      )}

      {isShown("aura") && (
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
              id={stats.rank}
              className="hunter-rank-emblem-small"
            />
            {t("stats.auraLevel", { n: stats.aura, rank: stats.rank })}
          </p>

          <NenHexagon scores={stats.scores} typeIndex={stats.typeIndex} />

          {/* Téléphone : le tableau est replié (l'hexagone suffit pour l'idée) */}
          {isDesktop ? (
            typeList
          ) : (
            <details className="nen-details">
              <summary>{t("stats.typesDetail")}</summary>
              {typeList}
            </details>
          )}
        </div>
      )}

      {isShown("pillars") && (
        <>
          <h3>{t("stats.principles")}</h3>
          <p className="gauge-note">
            {t("stats.smoothed", { n: details.smoothedWeeks })}
          </p>
          <ul className="gauge-list">
            <Gauge
              label={t("stats.principleNames.ten")}
              percent={principles.ten}
              detail={t("stats.tenDetail", {
                done: details.sessions,
                goal: details.sessionsGoal,
              })}
            />
            <Gauge
              label={t("stats.principleNames.zetsu")}
              percent={principles.zetsu}
              detail={t("stats.zetsuDetail", {
                mastered: details.mastered,
                total: details.checkedSets,
              })}
            />
            <Gauge
              label={t("stats.principleNames.ren")}
              percent={principles.ren}
              detail={t("stats.renDetail", {
                load: details.loadPercent,
                rpe: details.rpePercent,
              })}
            />
            <Gauge
              label={t("stats.principleNames.hatsu")}
              percent={principles.hatsu}
              detail={
                best
                  ? t("movements." + best.movement.id) +
                    " · " +
                    best.percent +
                    "%"
                  : "—"
              }
            />
          </ul>
        </>
      )}

      {isShown("lifts") && (
        <>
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
                  formatRecord(lift.movement, lift.goal) +
                  // Avec une référence : on rappelle la catégorie de poids utilisée
                  (lift.reference
                    ? " · " +
                      t("stats.refClass", {
                        weightClass: lift.reference.weightClass,
                      })
                    : "")
                }
              />
            ))}
          </ul>
        </>
      )}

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
