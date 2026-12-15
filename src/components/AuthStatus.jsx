import { useTranslation } from "../hooks/useTranslation.js";

// Messages sous un formulaire de compte : le réveil du serveur (lu poliment par
// les lecteurs d'écran) et l'erreur éventuelle (lue tout de suite).
export default function AuthStatus({ id, slow, error }) {
  const { t } = useTranslation();
  return (
    <>
      <p className="auth-status" role="status">
        {slow && t("account.waking")}
      </p>
      <p id={id} className="form-error" role="alert">
        {error && t("account.errors." + error)}
      </p>
    </>
  );
}
