import { useRef } from "react";
import HunterEmblem, { EMBLEM_STYLES } from "./HunterEmblem.jsx";
import { useTranslation } from "../hooks/useTranslation.js";
import { getAdminKey } from "../utils/nenCalculator.js";

// Activation secrète : 7 touches rapides sur l'emblème de la licence
const SECRET_TAPS = 7;
const SECRET_DELAY = 1500; // ms maximum entre deux touches

// Emblème réellement affiché : le Président a toujours le sien ; sinon un
// emblème inconnu redevient « E »
export const shownEmblemId = (emblem, isAdmin) =>
  isAdmin ? "admin" : EMBLEM_STYLES[emblem] ? emblem : "E";

// Compte les touches rapides sur l'emblème et appelle onSecretGesture à la 7e.
// Renvoie la fonction à brancher sur onClick (ou undefined sans geste secret).
export function useSecretTaps(onSecretGesture) {
  // Nombre de touches et heure de la dernière (pas besoin de re-rendu)
  const taps = useRef({ count: 0, last: 0 });
  if (!onSecretGesture) return undefined;
  return () => {
    const now = Date.now();
    const tooSlow = now - taps.current.last > SECRET_DELAY;
    taps.current = { count: tooSlow ? 1 : taps.current.count + 1, last: now };
    if (taps.current.count >= SECRET_TAPS) {
      taps.current = { count: 0, last: 0 };
      onSecretGesture();
    }
  };
}

// Bloc de la licence : emblème du rang + titre doré, étoiles et niveau d'aura.
// title est un texte déjà traduit.
// rank = rang actuel (dit aux lecteurs d'écran) ; emblem = emblème affiché (celui choisi
// dans « Titres et défis », ou celui du rang actuel).
// isAdmin : statut secret « Grand Architecte » (avec sa ligne « Créateur & Fondateur »). onSecretGesture est appelé
// après 7 touches rapides sur l'emblème (App demande alors le code secret).
// showEmblem = false : l'emblème est affiché ailleurs (sur la photo de la carte).
export default function HunterRankAndTitle({
  rank = "E",
  emblem = rank,
  title,
  stars = 0,
  force,
  isAdmin = false,
  onSecretGesture,
  sex, // "female" : textes du statut secret au féminin
  showEmblem = true,
}) {
  const { t } = useTranslation();
  const emblemId = shownEmblemId(emblem, isAdmin);
  const handleEmblemTap = useSecretTaps(onSecretGesture);

  const shownTitle = isAdmin ? t(getAdminKey("title", sex)) : title;
  // Sous-titre : seulement pour le statut secret (plus de spécialité par discipline)
  const shownSpecialty = isAdmin ? t(getAdminKey("specialty", sex)) : null;
  // Le Président a toujours les 3 étoiles
  const shownStars = isAdmin ? 3 : stars;

  return (
    // Le cadre du badge prend la lueur de l'emblème affiché (rank-a, rank-s, rank-admin…)
    <div className={"hunter-license-badge rank-" + emblemId.toLowerCase()}>
      {showEmblem && <HunterEmblem id={emblemId} onClick={handleEmblemTap} />}

      <div className="hunter-license-details">
        {/* Le rang en texte, pour les lecteurs d'écran (l'emblème est décoratif) */}
        <span className="visually-hidden">
          {isAdmin
            ? t(getAdminKey("rank", sex))
            : t("profileCard.rank") + " " + rank}
        </span>
        <div className="hunter-title-line">
          <span
            className={"hunter-gold-title" + (isAdmin ? " admin-shimmer" : "")}
          >
            {shownTitle}
          </span>
          {shownStars > 0 && (
            <span
              className="hunter-gold-stars"
              role="img"
              aria-label={t("titles.stars", { n: shownStars })}
            >
              {"★".repeat(shownStars)}
            </span>
          )}
        </div>
        {shownSpecialty && (
          <span className="hunter-specialty-sub">{shownSpecialty}</span>
        )}
        {force !== undefined && (
          <span className="hunter-force">
            <span className="hunter-aura-level">
              {t("profileCard.force", { n: force })}
            </span>
            {/* Jauge décorative : le pourcentage est déjà écrit juste au-dessus */}
            <span className="hunter-force-bar" aria-hidden="true">
              <span style={{ "--force": Math.min(100, force) + "%" }} />
            </span>
          </span>
        )}
      </div>
    </div>
  );
}
