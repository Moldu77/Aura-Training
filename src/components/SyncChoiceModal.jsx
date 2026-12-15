import Modal from "./Modal.jsx";
import { useTranslation } from "../hooks/useTranslation.js";
import { countDoneDays } from "../utils/planning.js";

// Résumé d'un jeu de données pour aider à choisir : pseudo, semaines, séances faites
function summarize(profile, planning) {
  const weeks = Array.isArray(planning?.weeks) ? planning.weeks : [];
  return {
    pseudo: String(profile?.pseudo ?? "").trim() || "—",
    weeks: weeks.length,
    sessions: weeks.reduce(
      (total, week) =>
        total + (Array.isArray(week?.days) ? countDoneDays(week) : 0),
      0,
    ),
  };
}

// Première connexion à un compte sur un appareil qui a déjà ses propres données :
// on garde celles du compte OU celles de l'appareil (la progression, elle, est
// toujours additionnée). Fermer la fenêtre remet le choix à plus tard.
// - remote : réponse du serveur (sections du compte)
// - local : { profile, planning } de cet appareil
export default function SyncChoiceModal({
  open,
  remote,
  local,
  onKeepRemote,
  onKeepLocal,
  onClose,
}) {
  const { t } = useTranslation();
  if (!open) return null;

  const options = [
    {
      id: "remote",
      title: t("sync.choice.remoteTitle"),
      summary: summarize(
        remote?.sections?.profile?.data,
        remote?.sections?.planning?.data,
      ),
      button: t("sync.choice.keepRemote"),
      onChoose: onKeepRemote,
    },
    {
      id: "local",
      title: t("sync.choice.localTitle"),
      summary: summarize(local.profile, local.planning),
      button: t("sync.choice.keepLocal"),
      onChoose: onKeepLocal,
    },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      titleId="sync-choice-title"
      title={t("sync.choice.title")}
    >
      <div className="sync-choice">
        <p>{t("sync.choice.intro")}</p>
        <div className="sync-choice-options">
          {options.map((option) => (
            <section key={option.id} className="sync-choice-option">
              <h3>{option.title}</h3>
              <ul>
                <li>
                  {t("sync.choice.pseudo", { pseudo: option.summary.pseudo })}
                </li>
                <li>{t("sync.choice.weeks", { n: option.summary.weeks })}</li>
                <li>
                  {t("sync.choice.sessions", { n: option.summary.sessions })}
                </li>
              </ul>
              <button
                type="button"
                className={
                  option.id === "remote" ? "btn-sync-main" : "btn-secondary"
                }
                onClick={option.onChoose}
              >
                {option.button}
              </button>
            </section>
          ))}
        </div>
        <p className="sync-choice-note">{t("sync.choice.note")}</p>
      </div>
    </Modal>
  );
}
