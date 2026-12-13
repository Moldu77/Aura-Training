import { useId } from "react";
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

function normalizeRank(rank) {
  return RANK_CONFIG[rank] ? rank : "E";
}

// Emblème de l'Association : losange, croix en X, 4 petits losanges et la lettre du rang.
// Décoratif (aria-hidden) : le rang est aussi donné en texte à côté.
export function HunterEmblem({ rank = "E", className = "hunter-rank-emblem" }) {
  const normalizedRank = normalizeRank(rank);
  const cfg = RANK_CONFIG[normalizedRank];
  // useId : un identifiant unique par emblème (il peut y en avoir deux dans la page)
  const gradId = "hunter-rank-grad-" + useId().replace(/:/g, "");

  return (
    <div className={className}>
      <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={cfg.accent} />
            <stop offset="50%" stopColor={cfg.primary} />
            <stop offset="100%" stopColor={cfg.secondary} />
          </linearGradient>
        </defs>

        {/* Cadre losange extérieur */}
        <polygon
          points="50,4 96,50 50,96 4,50"
          stroke={`url(#${gradId})`}
          strokeWidth="4"
          fill="currentColor"
          fillOpacity="0.06"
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

        {/* Médaillon central avec la lettre du rang */}
        <polygon
          points="50,33 67,50 50,67 33,50"
          fill="var(--hunter-medallion-bg)"
          stroke={`url(#${gradId})`}
          strokeWidth="3"
        />
        <text
          x="50"
          y="57"
          textAnchor="middle"
          fill={cfg.primary}
          fontSize="22"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          {normalizedRank}
        </text>
      </svg>
    </div>
  );
}

// Bloc de la licence : emblème du rang + titre doré, étoiles, spécialité et niveau d'aura.
// title et specialty sont des textes déjà traduits.
export default function HunterRankAndTitle({
  rank = "E",
  title,
  stars = 0,
  specialty,
  auraLevel,
}) {
  const { t } = useTranslation();
  const normalizedRank = normalizeRank(rank);

  return (
    <div
      className={"hunter-license-badge rank-" + normalizedRank.toLowerCase()}
    >
      <HunterEmblem rank={normalizedRank} />

      <div className="hunter-license-details">
        {/* Le rang en texte, pour les lecteurs d'écran (l'emblème est décoratif) */}
        <span className="visually-hidden">
          {t("profileCard.rank")} {normalizedRank}
        </span>
        <div className="hunter-title-line">
          <span className="hunter-gold-title">{title}</span>
          {stars > 0 && (
            <span
              className="hunter-gold-stars"
              role="img"
              aria-label={t("titles.stars", { n: stars })}
            >
              {"★".repeat(stars)}
            </span>
          )}
        </div>
        {specialty && <span className="hunter-specialty-sub">{specialty}</span>}
        {auraLevel !== undefined && (
          <span className="hunter-aura-level">
            {t("profileCard.auraLevel", { n: auraLevel })}
          </span>
        )}
      </div>
    </div>
  );
}
