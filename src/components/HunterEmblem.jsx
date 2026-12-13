import { useId } from "react";

/* Emblèmes de l'Association des Hunters, un par rang (E à S) + celui du Président.
   Chaque rang enrichit le dessin et débloque des animations (level) :
   1 E  losange + croix X + 4 gemmes                               (statique)
   2 D  + cadre carré derrière                                     (statique)
   3 C  + reflet argenté                                           lévitation
   4 B  + croix renforcée + orbite extérieure                      + trait d'aura qui gravite (4 s)
   5 A  + couronne de laurier                                      + orbite rapide (2,6 s) + gemmes qui scintillent
   6 S  + seconde orbite intérieure + 4 étincelles                 + double orbite inversée + étincelles
   7 Président : comme le rang S, avec le kanji 心
   8 Couronne des Douze (les 12 défis réussis) : comme le rang S, couleurs d'aurore
     (turquoise, violet, émeraude), couronne de 12 gemmes qui scintillent tour à tour
     (une par défi) et « XII » au centre
   Les animations sont dans styles.css (classes emblem-…) : transform et opacity seulement,
   pour rester fluides sur téléphone. */
export const EMBLEM_STYLES = {
  E: {
    // Acier, fer brut
    metal: ["#d5dbdf", "#7f8c8d", "#4a5568"],
    gem: "#95a5a6",
    gemDark: "#4a5568",
    letter: ["#f4f6f7", "#95a5a6"],
    glow: "rgba(149, 165, 166, 0.35)",
    level: 1,
  },
  D: {
    // Bronze
    metal: ["#f6c896", "#cd7f32", "#8c5319"],
    gem: "#e6a15c",
    gemDark: "#8c5319",
    letter: ["#ffe3c4", "#d98c45"],
    glow: "rgba(205, 127, 50, 0.45)",
    level: 2,
  },
  C: {
    // Argent
    metal: ["#f8fafc", "#cbd5e1", "#64748b"],
    gem: "#f8fafc",
    gemDark: "#94a3b8",
    letter: ["#ffffff", "#cbd5e1"],
    glow: "rgba(226, 232, 240, 0.5)",
    level: 3,
  },
  B: {
    // Platine et cyan
    metal: ["#f8fafc", "#e2e8f0", "#0284c7"],
    gem: "#38bdf8",
    gemDark: "#0369a1",
    letter: ["#e9f7ff", "#38bdf8"],
    orbit: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.6)",
    level: 4,
  },
  A: {
    // Or pur et rubis
    metal: ["#fff2b0", "#f8b500", "#b8860b"],
    gem: "#ef4444",
    gemDark: "#991b1b",
    letter: ["#fff3b0", "#f8b500"],
    orbit: "#ef4444",
    glow: "rgba(248, 181, 0, 0.6)",
    level: 5,
  },
  S: {
    // Or royal et aura violette
    metal: ["#fff7c7", "#ffd700", "#9333ea"],
    gem: "#ff2a5f",
    gemDark: "#9b0f33",
    letter: ["#fff7c7", "#ffd700"],
    orbit: "#c084fc",
    glow: "rgba(147, 51, 234, 0.65)",
    level: 6,
  },
  admin: {
    // Président : or divin et rouge impérial
    metal: ["#fff3b0", "#d4af37", "#8a6d1d"],
    gem: "#ff2a5f",
    gemDark: "#9b0f33",
    letter: ["#fff3b0", "#ffd700"],
    orbit: "#ff2a5f",
    glow: "rgba(255, 215, 0, 0.65)",
    level: 7,
  },
  legend: {
    // Couronne des Douze : aurore turquoise, violette et émeraude
    metal: ["#ecfeff", "#5eead4", "#7c3aed"],
    gem: "#34d399",
    gemDark: "#065f46",
    letter: ["#f0fdfa", "#5eead4"],
    orbit: "#f0abfc",
    glow: "rgba(94, 234, 212, 0.7)",
    level: 8,
  },
};

// Couronne des Douze : 12 petites gemmes en cercle (une par défi), rayon 57
const TWELVE = Array.from({ length: 12 }, (_, index) => {
  const angle = (index * Math.PI) / 6 - Math.PI / 2; // la 1re en haut
  return [60 + 57 * Math.cos(angle), 60 + 57 * Math.sin(angle)];
});

// Les 4 gemmes cardinales (haut, droite, bas, gauche)
const GEMS = [
  [60, 28],
  [92, 60],
  [60, 92],
  [28, 60],
];
// Les 4 étincelles d'aura (rang S et Président)
const SPARKLES = [
  [22, 22, 2.2],
  [98, 24, 2.5],
  [24, 96, 2],
  [96, 96, 2.2],
];

// Gemme taillée en losange : face claire, moitié droite plus sombre, petit reflet blanc
function Gem({ cx, cy, size, style, metalId }) {
  const top = `${cx},${cy - size}`;
  const right = `${cx + size},${cy}`;
  const bottom = `${cx},${cy + size}`;
  const left = `${cx - size},${cy}`;
  return (
    <g className="emblem-gem">
      <polygon
        points={`${top} ${right} ${bottom} ${left}`}
        fill={style.gem}
        stroke={`url(#${metalId})`}
        strokeWidth="1.2"
      />
      <polygon
        points={`${top} ${right} ${bottom} ${cx},${cy}`}
        fill={style.gemDark}
        opacity="0.55"
      />
      <polygon
        points={`${cx},${cy - size * 0.7} ${cx - size * 0.45},${cy - size * 0.1} ${cx - size * 0.1},${cy - size * 0.1}`}
        fill="#fff"
        opacity="0.6"
      />
    </g>
  );
}

// Un emblème. id = "E" … "S" ou "admin". Décoratif (aria-hidden) : le rang est donné
// en texte à côté. onClick : utilisé par la licence (geste secret du Président).
export default function HunterEmblem({
  id = "E",
  className = "hunter-rank-emblem",
  onClick,
}) {
  const style = EMBLEM_STYLES[id] ?? EMBLEM_STYLES.E;
  const isAdmin = id === "admin";
  const isLegend = id === "legend";
  const level = style.level;
  // useId : des identifiants uniques (plusieurs emblèmes dans la page)
  const uid = useId().replace(/:/g, "");
  const metalId = "emblem-metal-" + uid;
  const letterId = "emblem-letter-" + uid;
  const coreId = "emblem-core-" + uid;
  const sheenId = "emblem-sheen-" + uid;

  // <span> (et non <div>) : l'emblème peut être placé dans un paragraphe
  return (
    <span
      className={
        className +
        " emblem-" +
        id.toLowerCase() +
        // Lévitation dès le rang C, orbite rapide dès le rang A
        (level >= 3 ? " emblem-floats" : "") +
        (level >= 5 ? " emblem-fast" : "")
      }
      style={{ "--emblem-glow": style.glow }}
      onClick={onClick}
    >
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <defs>
          {/* Métal : reflet clair en haut à gauche, ombre en bas à droite */}
          <linearGradient id={metalId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={style.metal[0]} />
            <stop offset="45%" stopColor={style.metal[1]} />
            <stop offset="100%" stopColor={style.metal[2]} />
          </linearGradient>
          <linearGradient id={letterId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={style.letter[0]} />
            <stop offset="100%" stopColor={style.letter[1]} />
          </linearGradient>
          {/* Cœur du médaillon : la couleur de l'aura se fond dans le fond sombre */}
          <radialGradient id={coreId}>
            <stop offset="0%" stopColor={style.gem} stopOpacity="0.3" />
            <stop
              offset="100%"
              style={{ stopColor: "var(--hunter-medallion-bg)" }}
            />
          </radialGradient>
          {/* Reflet argenté : bande claire en diagonale (rang C et plus) */}
          <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="30%" stopColor="#fff" stopOpacity="0" />
            <stop offset="45%" stopColor="#fff" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Orbite extérieure : un trait d'aura qui gravite (rang B et plus) */}
        {level >= 4 && (
          <circle
            className="emblem-orbit"
            cx="60"
            cy="60"
            r="54"
            stroke={style.orbit}
            strokeWidth={level >= 6 ? "2.5" : "2"}
            strokeDasharray="45 120 15 160"
            strokeLinecap="round"
          />
        )}
        {/* 2. Seconde orbite, en sens inverse (rang S et Président) */}
        {level >= 6 && (
          <circle
            className="emblem-orbit-reverse"
            cx="60"
            cy="60"
            r="49"
            stroke={style.metal[1]}
            strokeWidth="1.5"
            strokeDasharray="25 90"
            strokeLinecap="round"
          />
        )}

        {/* 3. Cadre carré derrière le losange (rang D et plus) */}
        {level >= 2 && (
          <rect
            x="26"
            y="26"
            width="68"
            height="68"
            rx="6"
            stroke={`url(#${metalId})`}
            strokeWidth="2.5"
            fill="var(--hunter-medallion-bg)"
            fillOpacity="0.5"
          />
        )}

        {/* 4. Couronne de laurier (rang A et plus) */}
        {level >= 5 && (
          <circle
            cx="60"
            cy="60"
            r="43"
            stroke={style.metal[1]}
            strokeWidth="3"
            strokeDasharray="4 6"
            opacity="0.75"
          />
        )}

        {/* 5. Losange principal de l'Association */}
        <polygon
          points="60,12 108,60 60,108 12,60"
          fill="var(--hunter-medallion-bg)"
          fillOpacity="0.85"
          stroke={`url(#${metalId})`}
          strokeWidth={level >= 5 ? "4.5" : "3.5"}
          strokeLinejoin="round"
        />

        {/* 6. Croix en X : un trait sombre dessous donne du relief (renforcée dès le rang B) */}
        <path
          d="M36 36 L84 84 M84 36 L36 84"
          stroke="rgba(0, 0, 0, 0.45)"
          strokeWidth={level >= 4 ? "10" : "8.5"}
          strokeLinecap="round"
        />
        <path
          d="M36 36 L84 84 M84 36 L36 84"
          stroke={`url(#${metalId})`}
          strokeWidth={level >= 4 ? "7.5" : "6"}
          strokeLinecap="round"
        />

        {/* 7. Les 4 gemmes cardinales (scintillent dès le rang A) */}
        <g className={level >= 5 ? "emblem-gems-twinkle" : undefined}>
          {GEMS.map(([cx, cy]) => (
            <Gem
              key={cx + "-" + cy}
              cx={cx}
              cy={cy}
              size={8}
              style={style}
              metalId={metalId}
            />
          ))}
        </g>

        {/* 8. Étincelles d'aura (rang S et Président) */}
        {level >= 6 && (
          <g className="emblem-sparkles" fill={style.letter[0]}>
            {SPARKLES.map(([cx, cy, r]) => (
              <circle key={cx + "-" + cy} cx={cx} cy={cy} r={r} />
            ))}
          </g>
        )}

        {/* 8 bis. Couronne de 12 gemmes, une par défi (Couronne des Douze) */}
        {isLegend && (
          <g className="emblem-twelve">
            {TWELVE.map(([cx, cy], index) => (
              <polygon
                key={index}
                // Scintillement à tour de rôle, comme une ronde autour de l'emblème
                style={{ animationDelay: index * 0.2 + "s" }}
                points={`${cx},${cy - 3.2} ${cx + 3.2},${cy} ${cx},${cy + 3.2} ${cx - 3.2},${cy}`}
                fill={style.gem}
                stroke={style.letter[0]}
                strokeWidth="0.8"
              />
            ))}
          </g>
        )}

        {/* 9. Médaillon central : lettre du rang, kanji 心 (« cœur ») du Président,
            ou « XII » de la Couronne des Douze */}
        <polygon
          points="60,38 82,60 60,82 38,60"
          fill={`url(#${coreId})`}
          stroke={`url(#${metalId})`}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <text
          x="60"
          y="68.5"
          textAnchor="middle"
          fill={`url(#${letterId})`}
          stroke="rgba(0, 0, 0, 0.7)"
          strokeWidth="1.4"
          paintOrder="stroke"
          fontSize={isAdmin ? "23" : isLegend ? "15" : "24"}
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          {isAdmin ? "心" : isLegend ? "XII" : id}
        </text>

        {/* Reflet argenté par-dessus le losange (rang C et plus) */}
        {level >= 3 && (
          <polygon
            points="60,12 108,60 60,108 12,60"
            fill={`url(#${sheenId})`}
            pointerEvents="none"
          />
        )}
      </svg>
    </span>
  );
}
