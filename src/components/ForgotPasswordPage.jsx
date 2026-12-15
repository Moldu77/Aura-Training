import { useState } from "react";
import { Link, useLocation } from "react-router";
import AuthStatus from "./AuthStatus.jsx";
import { ACCOUNT_PATHS } from "../config.js";
import { useApiAction } from "../hooks/useApiAction.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { useTranslation } from "../hooks/useTranslation.js";
import { requestPasswordReset } from "../utils/api.js";

// Page « Mot de passe oublié » : l'utilisateur donne son email, le serveur lui
// envoie un lien (valable 1 heure) vers la page « Nouveau mot de passe ».
export default function ForgotPasswordPage() {
  const { t, language } = useTranslation();
  const heading = usePageTitle(t("account.forgot.title"));
  // Email déjà tapé sur la page de connexion : repris ici
  const { state } = useLocation();
  const [email, setEmail] = useState(state?.email ?? "");
  // Email pour lequel la demande est partie (affiché dans la confirmation)
  const [sentTo, setSentTo] = useState("");
  const { busy, slow, error, run } = useApiAction();

  async function handleSubmit(event) {
    event.preventDefault();
    const result = await run((options) =>
      requestPasswordReset(email.trim(), language, options),
    );
    if (result) setSentTo(email.trim());
  }

  return (
    <article
      className="panel legal-page account-page"
      aria-labelledby="forgot-title"
    >
      <Link to={ACCOUNT_PATHS.account} className="legal-back">
        <span aria-hidden="true">← </span>
        {t("account.backToLogin")}
      </Link>
      <h2 id="forgot-title" tabIndex={-1} ref={heading}>
        {t("account.forgot.title")}
      </h2>

      {sentTo ? (
        // Même message que l'email ait un compte ou non (sécurité)
        <p className="auth-success" role="status">
          {t("account.forgot.sent", { email: sentTo })}
        </p>
      ) : (
        <>
          <p className="account-intro">{t("account.forgot.intro")}</p>
          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="forgot-email">{t("account.email")}</label>
              <input
                id="forgot-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={error === "invalidEmail" ? "true" : undefined}
                aria-describedby="forgot-error"
                required
              />
            </div>
            <AuthStatus id="forgot-error" slow={slow} error={error} />
            <button type="submit" className="btn-auth-submit" disabled={busy}>
              {busy ? t("account.sending") : t("account.forgot.submit")}
            </button>
          </form>
        </>
      )}
    </article>
  );
}
