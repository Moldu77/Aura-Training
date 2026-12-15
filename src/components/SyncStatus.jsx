import { useTranslation } from "../hooks/useTranslation.js";

// Icône de chaque état de la synchro (hooks/useSync.js)
const ICONS = {
  idle: "☁️",
  syncing: "🔄",
  synced: "✅",
  offline: "📴",
  error: "⚠️",
  choice: "❓",
};

// État de la synchro sur la page Compte : « Données à jour », « En attente du
// réseau »… avec un bouton pour relancer (ou pour choisir quelles données garder)
export default function SyncStatus({ sync, onOpenChoice }) {
  const { t, language } = useTranslation();
  if (!sync) return null;
  const { status, lastSyncedAt, syncNow } = sync;
  const isChoice = status === "choice";

  // Heure de la dernière synchro réussie, sur sa propre ligne. Elle reste
  // affichée pendant une nouvelle synchro : le cadre ne change pas de hauteur.
  const time =
    lastSyncedAt && !isChoice
      ? new Date(lastSyncedAt).toLocaleTimeString(language, {
          hour: "2-digit",
          minute: "2-digit",
        })
      : null;

  return (
    <div className={"sync-status is-" + status}>
      <p role="status">
        <span className="sync-label">
          <span className="sync-icon" aria-hidden="true">
            {ICONS[status] ?? ICONS.idle}
          </span>
          {t("sync.status." + status)}
        </span>
        {/* Espace : les lecteurs d'écran ne collent pas les deux phrases */}{" "}
        {time && <span className="sync-time">{t("sync.at", { time })}</span>}
      </p>
      <button
        type="button"
        className="btn-link"
        onClick={isChoice ? onOpenChoice : syncNow}
        disabled={status === "syncing"}
      >
        {t(isChoice ? "sync.choose" : "sync.now")}
      </button>
    </div>
  );
}
