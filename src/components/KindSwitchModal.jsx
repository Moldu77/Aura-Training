import { useState } from "react";
import Modal from "./Modal.jsx";
import { useTranslation } from "../hooks/useTranslation.js";

// Explication du bouton 🏋️ ⇄ / 🏃 ⇄ (type d'un exercice), affichée avant de
// changer le type tant que « Ne plus afficher ce message » n'a pas été coché.
// - pending : { to: "run" | "strength", name } ; null = fenêtre fermée
// - onConfirm(hideNextTime) : change le type (hideNextTime = case cochée)
// - onCancel() : ferme sans rien changer
export default function KindSwitchModal({ pending, onConfirm, onCancel }) {
  const { t } = useTranslation();
  const [hideNextTime, setHideNextTime] = useState(false);
  const toRun = pending?.to === "run";

  function handleSubmit(event) {
    event.preventDefault();
    onConfirm(hideNextTime);
    setHideNextTime(false);
  }

  return (
    <Modal
      open={Boolean(pending)}
      onClose={onCancel}
      titleId="kind-help-title"
      title={t("day.kindHelp.title")}
    >
      {pending && (
        <form className="kind-help" onSubmit={handleSubmit}>
          <p>{t("day.kindHelp.button")}</p>
          <p>
            <strong>
              {t(toRun ? "day.kindHelp.toRun" : "day.kindHelp.toStrength", {
                name: pending.name,
              })}
            </strong>
          </p>
          <p>{t("day.kindHelp.kept")}</p>

          <label className="kind-help-hide">
            <input
              type="checkbox"
              checked={hideNextTime}
              onChange={(event) => setHideNextTime(event.target.checked)}
            />
            {t("day.kindHelp.hide")}
          </label>

          <div className="import-actions">
            <button type="button" className="btn-secondary" onClick={onCancel}>
              {t("day.kindHelp.cancel")}
            </button>
            {/* data-autofocus : le focus arrive sur l'action principale */}
            <button type="submit" data-autofocus>
              {t(
                toRun
                  ? "day.kindHelp.confirmRun"
                  : "day.kindHelp.confirmStrength",
              )}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
