import { useState } from "react";
import Modal from "./Modal.jsx";
import { checkAdminCode } from "../utils/admin.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Petite modale « Code secret », ouverte par les 7 touches sur l'emblème de la licence.
// Le bon code active le statut « Président de l'Association » (onSuccess).
export default function AdminCodeModal({ onClose, onSuccess }) {
  const { t } = useTranslation();
  const [code, setCode] = useState("");
  // Code d'erreur de checkAdminCode ("wrong", "notSet", "unavailable"), traduit ici
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setChecking(true);
    const result = await checkAdminCode(code);
    setChecking(false);
    if (result === "ok") {
      onSuccess();
    } else {
      setError(result);
      setCode("");
    }
  }

  return (
    <Modal
      open
      onClose={onClose}
      titleId="admin-modal-title"
      title={t("adminCode.title")}
    >
      <form className="admin-code-form" onSubmit={handleSubmit}>
        <label htmlFor="admin-code">{t("adminCode.label")}</label>
        <input
          id="admin-code"
          type="password"
          autoComplete="off"
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            setError("");
          }}
          aria-invalid={error ? "true" : undefined}
          aria-describedby="admin-code-error"
          required
        />
        <p id="admin-code-error" className="form-error" role="alert">
          {error && t("adminCode.errors." + error)}
        </p>
        <button type="submit" className="btn-secondary" disabled={checking}>
          {t("adminCode.submit")}
        </button>
      </form>
    </Modal>
  );
}
