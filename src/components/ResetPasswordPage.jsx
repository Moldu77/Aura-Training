import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import AuthStatus from "./AuthStatus.jsx";
import PasswordField from "./PasswordField.jsx";
import { ACCOUNT_PATHS, PASSWORD_MIN_LENGTH } from "../config.js";
import { useApiAction } from "../hooks/useApiAction.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { useTranslation } from "../hooks/useTranslation.js";
import { resetPassword } from "../utils/api.js";

// Lit le secret du lien reçu par email : …/reinitialiser-mot-de-passe#token=…
function readResetToken(hash) {
  return new URLSearchParams(hash.replace(/^#/, "")).get("token") ?? "";
}

// Page « Nouveau mot de passe », ouverte depuis le lien de l'email.
// onLogin(session) : le serveur connecte directement avec le nouveau mot de passe.
export default function ResetPasswordPage({ onLogin }) {
  const { t } = useTranslation();
  const heading = usePageTitle(t("account.reset.title"));
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  // Le secret est lu une seule fois, au chargement de la page
  const [resetToken] = useState(() => readResetToken(hash));
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const { busy, slow, error, setError, run } = useApiAction();

  // Retire le secret de l'adresse : il ne reste ni dans l'historique, ni dans
  // un lien copié ou une capture d'écran
  useEffect(() => {
    if (hash) navigate({ pathname, hash: "" }, { replace: true });
  }, [hash, pathname, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (password.length < PASSWORD_MIN_LENGTH) {
      setError("passwordTooShort");
      return;
    }
    if (password !== confirm) {
      setError("passwordsDiffer");
      return;
    }
    const session = await run((options) =>
      resetPassword(resetToken, password, options),
    );
    if (session) {
      onLogin(session);
      navigate(ACCOUNT_PATHS.account, { state: { passwordChanged: true } });
    }
  }

  // Lien abîmé ou ouvert sans le secret, ou lien expiré / déjà utilisé
  const linkBroken = !resetToken || error === "invalidResetLink";

  return (
    <article
      className="panel legal-page account-page"
      aria-labelledby="reset-title"
    >
      <Link to={ACCOUNT_PATHS.account} className="legal-back">
        <span aria-hidden="true">← </span>
        {t("account.backToLogin")}
      </Link>
      <h2 id="reset-title" tabIndex={-1} ref={heading}>
        {t("account.reset.title")}
      </h2>

      {linkBroken ? (
        <>
          <p className="form-error" role="alert">
            {t(
              resetToken
                ? "account.errors.invalidResetLink"
                : "account.reset.missing",
            )}
          </p>
          <Link to={ACCOUNT_PATHS.forgot} className="btn-secondary auth-cta">
            {t("account.reset.newLink")}
          </Link>
        </>
      ) : (
        <>
          <p className="account-intro">{t("account.reset.intro")}</p>
          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <PasswordField
              id="reset-password"
              label={t("account.reset.newPassword")}
              value={password}
              onChange={setPassword}
              autoComplete="new-password"
              describedBy="reset-error"
              invalid={["passwordTooShort", "passwordTooLong"].includes(error)}
              hint={t("account.passwordHint")}
            />
            <PasswordField
              id="reset-confirm"
              label={t("account.confirmPassword")}
              value={confirm}
              onChange={setConfirm}
              autoComplete="new-password"
              describedBy="reset-error"
              invalid={error === "passwordsDiffer"}
            />
            <AuthStatus id="reset-error" slow={slow} error={error} />
            <button type="submit" className="btn-auth-submit" disabled={busy}>
              {busy ? t("account.sending") : t("account.reset.submit")}
            </button>
          </form>
        </>
      )}
    </article>
  );
}
