import AuthStatus from "./AuthStatus.jsx";
import { useApiAction } from "../hooks/useApiAction.js";
import { useTranslation } from "../hooks/useTranslation.js";
import { removePasskey } from "../utils/passkey.js";

// Partie « Face ID / empreinte » de la page Compte (connecté) :
// - « Activé sur cet appareil » si c'est le cas ;
// - liste des appareils enregistrés, avec « Retirer » (téléphone perdu…).
// L'activation se fait seulement avec l'interrupteur, à l'inscription ou à la
// connexion par mot de passe : pas de bouton ici.
// activeHere : Face ID activé sur cet appareil pour ce compte.
// onRemoved(user) : compte mis à jour par le serveur après un retrait.
export default function PasskeySection({ account, activeHere, onRemoved }) {
  const { t, language } = useTranslation();
  const { busy, slow, error, run } = useApiAction();
  const { token, user } = account;
  const passkeys = user.passkeys ?? [];
  const formatDate = (value) =>
    new Intl.DateTimeFormat(language, { dateStyle: "medium" }).format(
      new Date(value),
    );

  async function remove(passkey) {
    if (!window.confirm(t("account.passkey.confirmRemove"))) return;
    const result = await run((options) =>
      removePasskey(token, passkey.id, options),
    );
    if (result) onRemoved(result.user);
  }

  // Rien à montrer : Face ID jamais activé pour ce compte
  if (!activeHere && passkeys.length === 0) return null;

  return (
    <section className="passkey-section" aria-labelledby="passkey-title">
      <h3 id="passkey-title">{t("account.passkey.sectionTitle")}</h3>

      {activeHere && (
        <p className="passkey-active">
          <span aria-hidden="true">✓ </span>
          {t("account.passkey.activeHere")}
        </p>
      )}

      {passkeys.length > 0 && (
        <>
          <h4>{t("account.passkey.devices")}</h4>
          <ul className="passkey-list">
            {passkeys.map((passkey) => (
              <li key={passkey.id}>
                <span>
                  <strong>
                    {passkey.deviceName || t("account.passkey.unnamedDevice")}
                  </strong>{" "}
                  <span className="auth-hint">
                    {t("account.passkey.addedOn", {
                      date: formatDate(passkey.createdAt),
                    })}
                  </span>
                </span>
                <button
                  type="button"
                  className="btn-link"
                  onClick={() => remove(passkey)}
                  disabled={busy}
                >
                  {t("account.passkey.remove")}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <AuthStatus id="passkey-error" slow={slow} error={error} />
    </section>
  );
}
