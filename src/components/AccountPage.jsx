import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import AuthStatus from "./AuthStatus.jsx";
import EmailField from "./EmailField.jsx";
import LanguageSwitch from "./LanguageSwitch.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import PasskeySection from "./PasskeySection.jsx";
import PasswordField from "./PasswordField.jsx";
import SyncStatus from "./SyncStatus.jsx";
import { ACCOUNT_PATHS, PASSWORD_MIN_LENGTH, STORAGE_KEYS } from "../config.js";
import { useApiAction } from "../hooks/useApiAction.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { usePasskeySupport } from "../hooks/usePasskeySupport.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { useTranslation } from "../hooks/useTranslation.js";
import {
  deleteAccount,
  errorCode,
  fetchAccount,
  login,
  signup,
} from "../utils/api.js";
import { loginWithPasskey, registerPasskey } from "../utils/passkey.js";

// Ce que le compte apporte (soon = encore en préparation : badge « Bientôt »).
// Quand une fonction est prête, passer soon à false.
const BENEFITS = [
  { id: "sync", icon: "📱", soon: false },
  { id: "ranking", icon: "🏆", soon: true },
  { id: "monthlyChallenge", icon: "🎯", soon: true },
  { id: "monthlyRanking", icon: "📈", soon: true },
  { id: "faceId", icon: "🔐", soon: false },
];

// Liste des comptes avec Face ID actif sur cet appareil : que des textes (ids)
const repairIdList = (saved) =>
  Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];

// Page « Compte » : connexion ou inscription si personne n'est connecté,
// sinon l'email du compte, la déconnexion et la suppression du compte.
// account : { token, user } ou null ; onLogin(session) ; onLogout()
// sync : état de la synchro (hooks/useSync.js) ; onOpenChoice rouvre la fenêtre
// « Ce compte a déjà des données » si elle a été fermée sans choisir
export default function AccountPage({
  theme,
  onThemeChange,
  account,
  onLogin,
  onLogout,
  sync,
  onOpenChoice,
  onEditProfile,
}) {
  const { t } = useTranslation();
  const heading = usePageTitle(t("account.title"));
  // Face ID / empreinte : possible sur cet appareil ? activé pour quels comptes ?
  const passkeySupported = usePasskeySupport();
  const [passkeyIds, setPasskeyIds] = useLocalStorage(
    STORAGE_KEYS.passkeys,
    () => [],
    repairIdList,
  );
  const passkeys = {
    supported: passkeySupported,
    isActive: (userId) => passkeyIds.includes(userId),
    markActive: (userId) =>
      setPasskeyIds((ids) => (ids.includes(userId) ? ids : [...ids, userId])),
    markInactive: (userId) =>
      setPasskeyIds((ids) => ids.filter((id) => id !== userId)),
  };

  return (
    <article
      className="panel legal-page account-page"
      aria-labelledby="account-title"
    >
      <Link to="/" className="legal-back">
        <span aria-hidden="true">← </span>
        {t("legalPages.back")}
      </Link>
      <h2 id="account-title" tabIndex={-1} ref={heading}>
        {t("account.title")}
      </h2>

      {/* Ma licence : modifier la carte du dashboard (photo, bio, infos, PR) */}
      <section className="account-license" aria-labelledby="license-title">
        <h3 id="license-title">{t("account.license.title")}</h3>
        <p>{t("account.license.text")}</p>
        <button
          type="button"
          className="btn-edit-profile"
          aria-haspopup="dialog"
          onClick={onEditProfile}
        >
          {t("profileCard.edit")}
        </button>
      </section>

      {/* Affichage : langue et thème, que l'on soit connecté ou non */}
      <section className="account-display" aria-labelledby="display-title">
        <h3 id="display-title">{t("account.display.title")}</h3>
        <div className="account-display-row">
          <span>{t("account.display.language")}</span>
          <LanguageSwitch />
        </div>
        <div className="account-display-row">
          <span>{t("account.display.theme")}</span>
          <ThemeToggle theme={theme} onChange={onThemeChange} />
        </div>
      </section>

      {account ? (
        <SignedIn
          account={account}
          onLogin={onLogin}
          onLogout={onLogout}
          passkeys={passkeys}
          sync={sync}
          onOpenChoice={onOpenChoice}
        />
      ) : (
        <SignInForm onLogin={onLogin} passkeys={passkeys} />
      )}
    </article>
  );
}

// Compte connecté : email, Face ID, déconnexion et suppression du compte
function SignedIn({
  account,
  onLogin,
  onLogout,
  passkeys,
  sync,
  onOpenChoice,
}) {
  const { t } = useTranslation();
  const { state } = useLocation();
  const { token } = account;

  // Met le compte à jour à l'ouverture. Jeton refusé (mot de passe changé
  // ailleurs, compte supprimé…) : on déconnecte cet appareil.
  useEffect(() => {
    let active = true;
    fetchAccount(token)
      .then(({ user }) => active && onLogin({ token, user }))
      .catch((error) => {
        if (active && error.code === "unauthorized") onLogout();
        // Hors ligne ou serveur endormi : on garde le compte enregistré
      });
    return () => {
      active = false;
    };
  }, [token, onLogin, onLogout]);

  return (
    <div className="account-signed-in">
      {/* Arrivée depuis « Nouveau mot de passe » : confirmation */}
      {state?.passwordChanged && (
        <p className="auth-success" role="status">
          {t("account.passwordChanged")}
        </p>
      )}
      <p className="account-email">
        {t("account.signedInAs")} <strong>{account.user.email}</strong>
      </p>
      <SyncStatus sync={sync} onOpenChoice={onOpenChoice} />
      {/* Juste après la connexion : résultat de l'activation de Face ID */}
      {state?.passkey === "activated" && (
        <p className="auth-success" role="status">
          {t("account.passkey.activated")}
        </p>
      )}
      {state?.passkey && state.passkey !== "activated" && (
        <p className="auth-warning" role="status">
          {t("account.passkey.notActivated")}{" "}
          {t("account.errors." + state.passkey)}
        </p>
      )}
      <p className="auth-hint">{t("account.localNote")}</p>
      <button type="button" className="btn-secondary" onClick={onLogout}>
        {t("account.logout")}
      </button>
      <PasskeySection
        account={account}
        activeHere={passkeys.isActive(account.user.id)}
        onRemoved={(user) => {
          // On ne sait pas quel appareil a été retiré : on ne l'affiche plus
          // « activé » ici. L'interrupteur sera reproposé à la prochaine
          // connexion par mot de passe (une clé encore présente est reconnue).
          passkeys.markInactive(user.id);
          onLogin({ token, user });
        }}
      />
      <DeleteAccount
        token={token}
        onLogout={() => {
          passkeys.markInactive(account.user.id);
          onLogout();
        }}
      />
    </div>
  );
}

// Suppression du compte (droit à l'effacement du RGPD), repliée par défaut.
// Le mot de passe est redemandé : un téléphone prêté ne suffit pas.
function DeleteAccount({ token, onLogout }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const { busy, slow, error, run } = useApiAction();
  // Ici, « email ou mot de passe incorrect » = le mot de passe seul
  const shownError = error === "invalidCredentials" ? "wrongPassword" : error;

  async function handleSubmit(event) {
    event.preventDefault();
    if (!window.confirm(t("account.delete.confirm"))) return;
    const deleted = await run((options) =>
      deleteAccount(token, password, options),
    );
    if (deleted) {
      onLogout();
      navigate(ACCOUNT_PATHS.account, {
        replace: true,
        state: { accountDeleted: true },
      });
    }
  }

  return (
    <details className="account-delete">
      <summary>{t("account.delete.title")}</summary>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <p className="auth-hint">{t("account.delete.intro")}</p>
        <PasswordField
          id="delete-password"
          label={t("account.password")}
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          describedBy="delete-error"
          invalid={shownError === "wrongPassword"}
        />
        <AuthStatus id="delete-error" slow={slow} error={shownError} />
        <button
          type="submit"
          className="btn-danger"
          disabled={busy || !password}
        >
          {busy ? t("account.sending") : t("account.delete.submit")}
        </button>
      </form>
    </details>
  );
}

// Formulaire de connexion / d'inscription (deux onglets, mêmes champs).
// Si l'appareil le permet : bouton « Se connecter avec Face ID », et interrupteur
// pour activer Face ID juste après l'inscription ou une connexion par mot de passe.
function SignInForm({ onLogin, passkeys }) {
  const { t } = useTranslation();
  const { state } = useLocation();
  const navigate = useNavigate();
  // Interrupteur « Activer Face ID » (éteint par défaut : c'est l'utilisateur qui choisit)
  const [withPasskey, setWithPasskey] = useState(false);
  // Étape en cours, pour le texte du bouton : "account" (envoi), puis
  // "activate" (activation de Face ID juste après)
  const [step, setStep] = useState("account");
  const [mode, setMode] = useState("login"); // "login" ou "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const { busy, slow, error, setError, run } = useApiAction();
  const isSignup = mode === "signup";

  function changeMode(newMode) {
    setMode(newMode);
    setError("");
    setConfirm("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    // Vérifications rapides avant d'appeler le serveur (qui revérifie tout)
    if (isSignup && password.length < PASSWORD_MIN_LENGTH) {
      setError("passwordTooShort");
      return;
    }
    if (isSignup && password !== confirm) {
      setError("passwordsDiffer");
      return;
    }
    setStep("account");
    const session = await run(async (options) => {
      const result = isSignup
        ? await signup(email, password, options)
        : await login(email, password, options);
      if (!withPasskey || !passkeys.supported) return result;

      // Compte créé ou connecté : on active Face ID dans la foulée.
      // Si ça échoue, l'utilisateur reste connecté (et peut réessayer).
      setStep("activate");
      try {
        const registered = await registerPasskey(result.token, options);
        return { ...result, user: registered.user, passkey: "activated" };
      } catch (caught) {
        // Déjà enregistré sur cet appareil : c'est donc bien actif
        if (caught.code === "passkeyExists") {
          return { ...result, passkey: "activated" };
        }
        return { ...result, passkey: errorCode(caught) };
      }
    });
    if (!session) return;

    onLogin({ token: session.token, user: session.user });
    if (session.passkey === "activated") passkeys.markActive(session.user.id);
    // Le résultat de Face ID s'affiche sur la page du compte connecté
    navigate(ACCOUNT_PATHS.account, {
      replace: true,
      state: session.passkey ? { passkey: session.passkey } : null,
    });
  }

  // Connexion avec Face ID, sans email ni mot de passe
  async function handlePasskeyLogin() {
    setStep("account");
    const session = await run((options) => loginWithPasskey(options));
    if (!session) return;
    passkeys.markActive(session.user.id);
    onLogin(session);
  }

  return (
    <>
      {/* Arrivée juste après « Supprimer mon compte » : confirmation */}
      {state?.accountDeleted && (
        <p className="auth-success" role="status">
          {t("account.deleted")}
        </p>
      )}
      <p className="account-intro">{t("account.intro")}</p>

      {/* Pourquoi créer un compte : avantages, prêts ou à venir */}
      <section className="account-benefits" aria-labelledby="benefits-title">
        <h3 id="benefits-title">{t("account.benefits.title")}</h3>
        <ul>
          {BENEFITS.map((benefit) => (
            <li key={benefit.id}>
              <span className="benefit-icon" aria-hidden="true">
                {benefit.icon}
              </span>
              <span>
                {t("account.benefits." + benefit.id)}
                {benefit.soon && (
                  <span className="badge-soon">
                    {t("account.benefits.soon")}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div
        className="auth-tabs"
        role="group"
        aria-label={t("account.modeLabel")}
      >
        {["login", "signup"].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={mode === item}
            onClick={() => changeMode(item)}
          >
            {t("account." + item + "Tab")}
          </button>
        ))}
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <EmailField
          id="account-email"
          label={t("account.email")}
          value={email}
          onChange={setEmail}
          invalid={error === "invalidEmail"}
          describedBy="account-error"
        />

        <PasswordField
          id="account-password"
          label={t("account.password")}
          value={password}
          onChange={setPassword}
          autoComplete={isSignup ? "new-password" : "current-password"}
          describedBy="account-error"
          invalid={["passwordTooShort", "passwordTooLong"].includes(error)}
          hint={isSignup ? t("account.passwordHint") : null}
        />

        {isSignup && (
          <PasswordField
            id="account-confirm"
            label={t("account.confirmPassword")}
            value={confirm}
            onChange={setConfirm}
            autoComplete="new-password"
            describedBy="account-error"
            invalid={error === "passwordsDiffer"}
          />
        )}

        {/* Interrupteur Face ID, discret : à l'inscription, et à chaque
            connexion par mot de passe */}
        {passkeys.supported && (
          <label className="switch-field">
            <input
              type="checkbox"
              role="switch"
              checked={withPasskey}
              onChange={(event) => setWithPasskey(event.target.checked)}
              aria-describedby="passkey-toggle-hint"
            />
            <span className="switch-track" aria-hidden="true" />
            <span className="switch-text">
              {t("account.passkey.toggle")}
              {/* Explication lue par les lecteurs d'écran seulement */}
              <span id="passkey-toggle-hint" className="visually-hidden">
                {t("account.passkey.toggleHint")}
              </span>
            </span>
          </label>
        )}

        <AuthStatus id="account-error" slow={slow} error={error} />

        <button type="submit" className="btn-auth-submit" disabled={busy}>
          {busy
            ? t(
                step === "activate"
                  ? "account.passkey.activating"
                  : "account.sending",
              )
            : t(isSignup ? "account.signupSubmit" : "account.loginSubmit")}
        </button>
      </form>

      {/* Liens discrets sous le formulaire : mot de passe oublié, et connexion
          par Face ID si l'appareil le permet */}
      {!isSignup && (
        <div className="auth-links">
          <Link
            to={ACCOUNT_PATHS.forgot}
            state={{ email }}
            className="auth-link"
          >
            {t("account.forgotLink")}
          </Link>
          {passkeys.supported && (
            <button
              type="button"
              className="btn-passkey"
              onClick={handlePasskeyLogin}
              disabled={busy}
            >
              <span aria-hidden="true">🔐 </span>
              {t("account.passkey.loginButton")}
            </button>
          )}
        </div>
      )}
    </>
  );
}
