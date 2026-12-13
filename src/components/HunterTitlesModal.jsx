import Modal from "./Modal.jsx";
import { CHALLENGES, HUNTER_TITLES } from "../config.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Modale « Titres et défis » (ouverte depuis la licence) :
// - les titres de Hunter : débloqués ou non, avec leur condition. L'utilisateur choisit
//   celui affiché sur sa licence, ou « Automatique » (son meilleur titre du moment).
// - les 12 défis de l'Association : débloqués (✓) ou verrouillés (🔒)
export default function HunterTitlesModal({
  open,
  onClose,
  currentTitle,
  unlockedTitles,
  selectedTitle,
  onSelectTitle,
  unlockedChallenges,
}) {
  const { t } = useTranslation();
  const choice = selectedTitle ?? "auto";

  return (
    <Modal
      open={open}
      onClose={onClose}
      titleId="titles-modal-title"
      title={t("titlesModal.title")}
    >
      <div className="titles-modal">
        {/* ----- Titres ----- */}
        <fieldset className="title-choice">
          <legend>{t("titlesModal.titlesLegend")}</legend>
          <p className="title-choice-hint">{t("titlesModal.titlesHint")}</p>

          <label className="title-option">
            <input
              type="radio"
              name="hunter-title"
              value="auto"
              checked={choice === "auto"}
              onChange={() => onSelectTitle(null)}
            />
            <span className="title-option-text">
              <strong>{t("titlesModal.auto")}</strong>
              <span className="title-option-desc">
                {t("titlesModal.autoDesc", {
                  title: t("titles.main." + currentTitle),
                })}
              </span>
            </span>
          </label>

          {/* Du plus haut au plus bas : le plus prestigieux en premier */}
          {[...HUNTER_TITLES].reverse().map((id) => {
            const unlocked = unlockedTitles.includes(id);
            return (
              <label
                key={id}
                className={"title-option" + (unlocked ? "" : " is-locked")}
              >
                <input
                  type="radio"
                  name="hunter-title"
                  value={id}
                  checked={choice === id}
                  disabled={!unlocked}
                  onChange={() => onSelectTitle(id)}
                />
                <span className="title-option-text">
                  <strong>
                    {!unlocked && <span aria-hidden="true">🔒 </span>}
                    {t("titles.main." + id)}
                    {id === currentTitle && (
                      <span className="title-badge">
                        {t("titlesModal.current")}
                      </span>
                    )}
                    {!unlocked && (
                      <span className="visually-hidden">
                        {" "}
                        ({t("challengesPanel.locked")})
                      </span>
                    )}
                  </strong>
                  <span className="title-option-desc">
                    {t("titles.conditions." + id)}
                  </span>
                </span>
              </label>
            );
          })}
        </fieldset>

        {/* ----- Défis de l'Association ----- */}
        <h3>
          {t("challengesPanel.title")}{" "}
          <span className="gauge-hint">
            {t("challengesPanel.count", {
              n: unlockedChallenges.length,
              total: CHALLENGES.length,
            })}
          </span>
        </h3>
        <ul className="challenge-list">
          {CHALLENGES.map((id) => {
            const unlocked = unlockedChallenges.includes(id);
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
      </div>
    </Modal>
  );
}
