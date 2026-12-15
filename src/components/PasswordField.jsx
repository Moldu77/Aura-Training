import { useState } from "react";
import { useTranslation } from "../hooks/useTranslation.js";

// Champ mot de passe avec un bouton « œil » pour l'afficher : sur téléphone,
// c'est plus simple que de taper deux fois à l'aveugle.
// autoComplete : "current-password" (connexion) ou "new-password" (nouveau),
// pour que le gestionnaire de mots de passe du téléphone propose le bon.
export default function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
  describedBy,
  invalid,
  hint,
}) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const hintId = hint ? id + "-hint" : null;

  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="password-input">
        <input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={invalid ? "true" : undefined}
          aria-describedby={
            [hintId, describedBy].filter(Boolean).join(" ") || undefined
          }
          // Pas de majuscule ni de correction automatiques sur un mot de passe
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
        />
        <button
          type="button"
          className="password-toggle"
          aria-pressed={visible}
          aria-controls={id}
          aria-label={t(visible ? "account.hide" : "account.show")}
          onClick={() => setVisible((shown) => !shown)}
        >
          <span aria-hidden="true">{visible ? "🙈" : "👁"}</span>
        </button>
      </div>
      {hint && (
        <p id={hintId} className="auth-hint">
          {hint}
        </p>
      )}
    </div>
  );
}
