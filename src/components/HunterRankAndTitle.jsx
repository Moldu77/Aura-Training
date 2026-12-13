import { useId, useRef } from "react";
import { useTranslation } from "../hooks/useTranslation.js";

// Couleurs métalliques de l'emblème selon le rang (E = acier … S = or royal et violet)
const RANK_CONFIG = {
  E: { primary: "#7f8c8d", secondary: "#4a5568", accent: "#95a5a6" },
  D: { primary: "#cd7f32", secondary: "#8c5319", accent: "#e6a15c" },
  C: { primary: "#bdc3c7", secondary: "#7f8c8d", accent: "#ecf0f1" },
  B: { primary: "#e2e8f0", secondary: "#0284c7", accent: "#38bdf8" },
  A: { primary: "#f8b500", secondary: "#b8860b", accent: "#d92b2b" },
  S: { primary: "#ffd700", secondary: "#7e22ce", accent: "#ef4444" },
};

// Statut secret du créateur : « Président de l'Association » (or divin et rouge impérial)
const ADMIN_CONFIG = {
  primary: "#fff3b0",
  secondary: "#d4af37",
  accent: "#ff2a5f",
};

// Activation secrète : 7 touches rapides sur l'emblème de la licence
const SECRET_TAPS = 7;
const SECRET_DELAY = 1500; // ms maximum entre deux touches

function normalizeRank(rank) {
  return RANK_CONFIG[rank] ? rank : "E";
}

// Emblème de l'Association : losange, croix en X, 4 petits losanges et la lettre du rang
// (ou le kanji 心 de Netero et un halo pour le Président).
// Décoratif (aria-hidden) : le rang est aussi donné en texte à côté.
export function HunterEmblem({
  rank = "E",
  className = "hunter-rank-emblem",
  isAdmin = false,
  onClick,
}) {
  const normalizedRank = normalizeRank(rank);
  const cfg = isAdmin ? ADMIN_CONFIG : RANK_CONFIG[normalizedRank];
  // useId : un identifiant unique par emblème (il peut y en avoir deux dans la page)
  const gradId = "hunter-rank-grad-" + useId().replace(/:/g, "");

  return (
    <div className={className} onClick={onClick}>
      <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={cfg.accent} />
            <stop offset="50%" stopColor={cfg.primary} />
            <stop offset="100%" stopColor={cfg.secondary} />
          </linearGradient>
        </defs>

        {/* Halo en pointillés, réservé au Président */}
        {isAdmin && (
          <circle
            className="hunter-admin-halo"
            cx="50"
            cy="50"
            r="47"
            stroke={`url(#${gradId})`}
            strokeWidth="1.5"
            strokeDasharray="4 3"
            opacity="0.85"
          />
        )}

        {/* Cadre losange extérieur */}
        <polygon
          points="50,4 96,50 50,96 4,50"
          stroke={`url(#${gradId})`}
          strokeWidth={isAdmin ? "4.5" : "4"}
          fill="currentColor"
          fillOpacity={isAdmin ? "0.08" : "0.06"}
        />

        {/* Croix en X */}
        <path
          d="M27 27 L73 73 M73 27 L27 73"
          stroke={`url(#${gradId})`}
          strokeWidth="6.5"
          strokeLinecap="square"
        />

        {/* 4 losanges cardinaux */}
        <polygon points="50,15 58,23 50,31 42,23" fill={cfg.accent} />
        <polygon points="50,69 58,77 50,85 42,77" fill={cfg.accent} />
        <polygon points="15,50 23,42 31,50 23,58" fill={cfg.accent} />
        <polygon points="69,50 77,42 85,50 77,58" fill={cfg.accent} />

        {/* Médaillon central : lettre du rang, ou kanji 心 (« cœur ») pour le Président */}
        <polygon
          points="50,33 67,50 50,67 33,50"
          fill="var(--hunter-medallion-bg)"
          stroke={`url(#${gradId})`}
          strokeWidth={isAdmin ? "3.5" : "3"}
        />
        <text
          x="50"
          y={isAdmin ? "58" : "57"}
          textAnchor="middle"
          fill={isAdmin ? "#ffd700" : cfg.primary}
          fontSize="22"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          {isAdmin ? "心" : normalizedRank}
        </text>
      </svg>
    </div>
  );
}

// Bloc de la licence : emblème du rang + titre doré, étoiles, spécialité et niveau d'aura.
// title et specialty sont des textes déjà traduits.
// isAdmin : statut secret « Président de l'Association ». onSecretGesture est appelé
// après 7 touches rapides sur l'emblème (App demande alors le code secret).
export default function HunterRankAndTitle({
  rank = "E",
  title,
  stars = 0,
  specialty,
  auraLevel,
  isAdmin = false,
  onSecretGesture,
}) {
  const { t } = useTranslation();
  const normalizedRank = normalizeRank(rank);
  // Touches sur l'emblème : nombre et heure de la dernière (pas besoin de re-rendu)
  const taps = useRef({ count: 0, last: 0 });

  function handleEmblemTap() {
    const now = Date.now();
    const tooSlow = now - taps.current.last > SECRET_DELAY;
    taps.current = { count: tooSlow ? 1 : taps.current.count + 1, last: now };
    if (taps.current.count >= SECRET_TAPS) {
      taps.current = { count: 0, last: 0 };
      onSecretGesture?.();
    }
  }

  const shownTitle = isAdmin ? t("titles.admin.title") : title;
  const shownSpecialty = isAdmin ? t("titles.admin.specialty") : specialty;
  // Le Président a toujours les 3 étoiles
  const shownStars = isAdmin ? 3 : stars;

  return (
    <div
      className={
        "hunter-license-badge " +
        (isAdmin ? "rank-admin" : "rank-" + normalizedRank.toLowerCase())
      }
    >
      <HunterEmblem
        rank={normalizedRank}
        isAdmin={isAdmin}
        onClick={onSecretGesture ? handleEmblemTap : undefined}
      />

      <div className="hunter-license-details">
        {/* Le rang en texte, pour les lecteurs d'écran (l'emblème est décoratif) */}
        <span className="visually-hidden">
          {isAdmin
            ? t("titles.admin.rank")
            : t("profileCard.rank") + " " + normalizedRank}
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
        {auraLevel !== undefined && (
          <span className="hunter-aura-level">
            {t("profileCard.auraLevel", { n: auraLevel })}
          </span>
        )}
      </div>
    </div>
  );
}
