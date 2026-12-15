import Modal from "./Modal.jsx";
import { useTranslation } from "../hooks/useTranslation.js";

// Une liste « terme en gras + explication », lue dans le dictionnaire de la langue
function TermList({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.term}>
          <strong>{item.term}</strong>
          {item.text}
        </li>
      ))}
    </ul>
  );
}

// Modale « Comment les stats sont-elles calculées ? » : explique le calcul des
// 3 stats (Force, Régularité, Maîtrise), du rang, des titres, des étoiles, des emblèmes et des défis
// (ouverte depuis le bas des stats).
// Les textes sont dans src/i18n (clé nenHelp).
export default function NenHelpModal({ open, onClose }) {
  const { t } = useTranslation();
  return (
    <Modal
      open={open}
      onClose={onClose}
      titleId="nen-help-title"
      title={t("nenHelp.title")}
    >
      <div className="nen-help">
        <p>{t("nenHelp.dataText")}</p>

        <h3>{t("nenHelp.statsTitle")}</h3>
        <TermList items={t("nenHelp.stats")} />
        <p>{t("nenHelp.statsText")}</p>

        <h3>{t("nenHelp.rankTitle")}</h3>
        <p>{t("nenHelp.rankText")}</p>

        <h3>{t("nenHelp.titlesTitle")}</h3>
        <p>{t("nenHelp.titlesText")}</p>
        <TermList items={t("nenHelp.titles")} />

        <h3>{t("nenHelp.starsTitle")}</h3>
        <TermList items={t("nenHelp.stars")} />

        <h3>{t("nenHelp.emblemsTitle")}</h3>
        <p>{t("nenHelp.emblemsText")}</p>
        <TermList items={t("nenHelp.emblems")} />

        <h3>{t("challengesPanel.title")}</h3>
        <p>{t("nenHelp.challengesText")}</p>
      </div>
    </Modal>
  );
}
