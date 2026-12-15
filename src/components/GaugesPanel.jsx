import { useState } from "react";
import Gauge from "./Gauge.jsx";
import HunterEmblem from "./HunterEmblem.jsx";
import NenHelpModal from "./NenHelpModal.jsx";
import { formatRecord } from "../utils/format.js";
import { useMediaQuery } from "../hooks/useMediaQuery.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Parties du bloc, une par onglet sur téléphone
const SECTIONS = ["stats", "lifts"];

// Bloc « Hunter stats » : rang, 3 stats (Force, Régularité, Maîtrise), jauges des mouvements.
// Téléphone (moins de 720 px) : une partie à la fois, choisie avec des onglets.
// Ordinateur : tout est affiché.
// inModal = affiché dans une modale (téléphone) : la modale porte déjà le titre et le cadre.
export default function GaugesPanel({ stats, inModal = false }) {
  const { t } = useTranslation();
  const { details } = stats;
  // Modale « Comment les stats sont-elles calculées ? » ouverte ou fermée
  const [helpOpen, setHelpOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 720px)");
  // Onglet choisi sur téléphone (pas mémorisé : on repart de « Stats »)
  const [section, setSection] = useState("stats");
  const isShown = (id) => isDesktop || section === id;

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

      {isShown("stats") && (
        <>
          <p className="nen-aura">
            <HunterEmblem
              id={stats.rank}
              className="hunter-rank-emblem-small"
            />
            {t("stats.rankLine", { n: stats.force, rank: stats.rank })}
          </p>
          <ul className="gauge-list">
            <Gauge
              label={t("stats.names.force")}
              percent={stats.force}
              detail={t("stats.forceDetail")}
            />
            <Gauge
              label={t("stats.names.regularity")}
              percent={stats.regularity}
              detail={t("stats.regularityDetail", {
                done: details.sessions,
                goal: details.sessionsTarget,
              })}
            />
            <Gauge
              label={t("stats.names.mastery")}
              percent={stats.mastery}
              detail={t("stats.masteryDetail", {
                succeeded: details.succeeded,
                attempted: details.attempted,
              })}
            />
          </ul>
          <p className="gauge-note">
            {details.weeks > 0
              ? t("stats.window", { n: details.weeks })
              : t("stats.noWindow")}
          </p>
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
