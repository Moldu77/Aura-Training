import InfoTip from "./InfoTip.jsx";
import Modal from "./Modal.jsx";
import HunterEmblem from "./HunterEmblem.jsx";
import {
  CHALLENGES,
  HUNTER_EMBLEMS,
  HUNTER_TITLES,
  LEGEND_EMBLEM,
} from "../config.js";
import { useTranslation } from "../hooks/useTranslation.js";
import { getTitleKey } from "../utils/nenCalculator.js";

// Modale « Titres et défis » (ouverte depuis la licence) :
// - les titres de Hunter : débloqués ou non, avec leur condition. L'utilisateur choisit
//   celui affiché sur sa licence, ou « Automatique » (son meilleur titre du moment).
// - les emblèmes de rang (E à S) : même principe (« Automatique » = rang actuel).
//   Celui du Président n'apparaît que si le statut secret est activé. La Couronne des
//   Douze se débloque en réussissant les 12 défis. Une bulle « i » explique tout ça.
// - les 12 défis de l'Association : débloqués (✓) ou verrouillés (🔒)
export default function HunterTitlesModal({
  open,
  onClose,
  currentTitle,
  unlockedTitles,
  selectedTitle,
  onSelectTitle,
  currentRank,
  unlockedEmblems,
  selectedEmblem,
  onSelectEmblem,
  isAdmin,
  unlockedChallenges,
  sex, // sexe du profil : noms des titres au féminin pour "female"
}) {
  const { t } = useTranslation();
  // Un choix reverrouillé (condition plus remplie) revient sur « Automatique »
  // (le choix reste enregistré et revient si la condition est de nouveau remplie)
  const choice = unlockedTitles.includes(selectedTitle)
    ? selectedTitle
    : "auto";
  const emblemChoice = unlockedEmblems.includes(selectedEmblem)
    ? selectedEmblem
    : "auto";
  // « Automatique » montre la Couronne des Douze dès qu'elle est débloquée
  const hasLegend = unlockedEmblems.includes(LEGEND_EMBLEM);
  const autoEmblem = hasLegend ? LEGEND_EMBLEM : currentRank;
  // Du plus prestigieux au plus simple : Couronne des Douze, puis S à E
  const emblemOptions = [LEGEND_EMBLEM, ...[...HUNTER_EMBLEMS].reverse()];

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
                  title: t(getTitleKey(currentTitle, sex)),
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
                    {t(getTitleKey(id, sex))}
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

        {/* ----- Emblèmes ----- */}
        <fieldset className="emblem-choice">
          <legend>
            {t("titlesModal.emblemsLegend")}
            <InfoTip
              id="emblems-info"
              name="emblems"
              label={t("emblemsInfo.button")}
            >
              <span className="info-tip-title">{t("emblemsInfo.title")}</span>
              <span className="info-tip-text">{t("emblemsInfo.ranks")}</span>
              <span className="info-tip-text">{t("emblemsInfo.forever")}</span>
              <span className="info-tip-text">{t("emblemsInfo.legend")}</span>
              <span className="info-tip-text">{t("emblemsInfo.auto")}</span>
            </InfoTip>
          </legend>
          <p className="title-choice-hint">{t("titlesModal.emblemsHint")}</p>

          {/* Président actif : son emblème remplace les autres sur la licence */}
          {isAdmin && (
            <div className="emblem-admin-note">
              <HunterEmblem id="admin" className="emblem-preview" />
              <span className="title-option-text">
                <strong>{t("emblems.names.admin")}</strong>
                <span className="title-option-desc">
                  {t("titlesModal.adminEmblem")}
                </span>
              </span>
            </div>
          )}

          <div className="emblem-grid">
            <label className="emblem-option">
              <input
                type="radio"
                name="hunter-emblem"
                value="auto"
                checked={emblemChoice === "auto"}
                onChange={() => onSelectEmblem(null)}
              />
              <HunterEmblem id={autoEmblem} className="emblem-preview" />
              <strong>{t("titlesModal.auto")}</strong>
              <span className="title-option-desc">
                {hasLegend
                  ? t("titlesModal.autoLegendDesc")
                  : t("titlesModal.autoEmblemDesc", { rank: currentRank })}
              </span>
            </label>

            {/* Du plus haut au plus bas : le plus prestigieux en premier */}
            {emblemOptions.map((id) => {
              const unlocked = unlockedEmblems.includes(id);
              return (
                <label
                  key={id}
                  className={"emblem-option" + (unlocked ? "" : " is-locked")}
                >
                  <input
                    type="radio"
                    name="hunter-emblem"
                    value={id}
                    checked={emblemChoice === id}
                    disabled={!unlocked}
                    onChange={() => onSelectEmblem(id)}
                  />
                  <HunterEmblem id={id} className="emblem-preview" />
                  <strong>
                    {!unlocked && <span aria-hidden="true">🔒 </span>}
                    {t("emblems.names." + id)}
                    {!unlocked && (
                      <span className="visually-hidden">
                        {" "}
                        ({t("challengesPanel.locked")})
                      </span>
                    )}
                  </strong>
                  <span className="title-option-desc">
                    {id === LEGEND_EMBLEM
                      ? t("emblems.legendCondition", { n: CHALLENGES.length })
                      : id === "E"
                        ? t("emblems.start")
                        : t("emblems.condition", { rank: id })}
                  </span>
                </label>
              );
            })}
          </div>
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
