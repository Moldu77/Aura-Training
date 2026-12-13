import { useId } from "react";

/* Emblème de la spécialité sportive, à côté du sous-titre de la licence :
   - streetlifting (Voltigeur des Ombres) : acier et aura cyan, barres de traction en X,
     ailes d'agilité et anneau de chaîne de lest
   - bodybuilding (Forgeron du Corps) : or antique et rubis, couronne de laurier,
     buste en double biceps et croix X
   - powerlifting (Traqueur de Titans) : or massif et ambre, bouclier octogonal,
     barre olympique chargée et croix X blindée
   Décoratif (aria-hidden) : le nom de la spécialité est écrit juste à côté. */
export default function SpecialtyEmblem({
  discipline = "powerlifting",
  size = 22,
}) {
  // useId : des identifiants de dégradés uniques (plusieurs emblèmes possibles)
  const uid = useId().replace(/:/g, "");
  const id = (name) => name + "-" + uid;
  const url = (name) => `url(#${id(name)})`;
  const svgProps = {
    className: "specialty-emblem",
    width: size,
    height: size,
    viewBox: "0 0 100 100",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
  };

  if (discipline === "streetlifting") {
    return (
      <svg {...svgProps}>
        <defs>
          <linearGradient id={id("steel")} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id={id("cyan")} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>

        {/* Cadre losange extérieur */}
        <polygon
          points="50,6 94,50 50,94 6,50"
          stroke={url("steel")}
          strokeWidth="3.5"
          fill="rgba(56, 189, 248, 0.08)"
        />
        {/* Ailes latérales (agilité) */}
        <path
          d="M22 44 L8 38 L16 49 L9 54 L22 56 Z"
          fill={url("steel")}
          opacity="0.9"
        />
        <path
          d="M78 44 L92 38 L84 49 L91 54 L78 56 Z"
          fill={url("steel")}
          opacity="0.9"
        />
        {/* Barre fixe en haut */}
        <rect
          x="30"
          y="24"
          width="40"
          height="4.5"
          rx="2"
          fill={url("steel")}
        />
        {/* Croix X en barres de traction */}
        <path
          d="M26 26 L74 74 M74 26 L26 74"
          stroke={url("steel")}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {/* Anneau de chaîne de lest au centre */}
        <circle
          cx="50"
          cy="50"
          r="14"
          stroke={url("cyan")}
          strokeWidth="3"
          strokeDasharray="5 3"
        />
        {/* 4 losanges cyan */}
        <polygon points="50,12 56,18 50,24 44,18" fill={url("cyan")} />
        <polygon points="50,76 56,82 50,88 44,82" fill={url("cyan")} />
        <polygon points="12,50 18,44 24,50 18,56" fill={url("cyan")} />
        <polygon points="76,50 82,44 88,50 82,56" fill={url("cyan")} />
      </svg>
    );
  }

  if (discipline === "bodybuilding") {
    return (
      <svg {...svgProps}>
        <defs>
          <linearGradient id={id("gold")} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff3b0" />
            <stop offset="50%" stopColor="#f8b500" />
            <stop offset="100%" stopColor="#996515" />
          </linearGradient>
          <linearGradient id={id("ruby")} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff4d4d" />
            <stop offset="100%" stopColor="#990000" />
          </linearGradient>
        </defs>

        {/* Couronne de laurier (esthétique et victoire) */}
        <path
          d="M26 76 C14 64, 14 36, 28 22 M74 76 C86 64, 86 36, 72 22"
          stroke={url("gold")}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="6 4"
        />
        {/* Cadre losange doré */}
        <polygon
          points="50,6 94,50 50,94 6,50"
          stroke={url("gold")}
          strokeWidth="3.5"
          fill="rgba(248, 181, 0, 0.08)"
        />
        {/* Buste sculpté en double biceps */}
        <circle cx="50" cy="31" r="5" fill={url("gold")} />
        <path
          d="M35 42 L26 36 L29 27 M65 42 L74 36 L71 27 M36 42 L64 42 L58 63 L42 63 Z"
          stroke={url("gold")}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="rgba(248, 181, 0, 0.25)"
        />
        {/* Croix X Hunter par-dessus */}
        <path
          d="M27 27 L73 73 M73 27 L27 73"
          stroke={url("gold")}
          strokeWidth="5.5"
          strokeLinecap="square"
        />
        {/* 4 losanges rubis */}
        {[
          "50,11 56,17 50,23 44,17",
          "50,77 56,83 50,89 44,83",
          "11,50 17,44 23,50 17,56",
          "77,50 83,44 89,50 83,56",
        ].map((points) => (
          <polygon
            key={points}
            points={points}
            fill={url("ruby")}
            stroke={url("gold")}
            strokeWidth="1"
          />
        ))}
      </svg>
    );
  }

  // Par défaut : powerlifting (force absolue et bouclier lourd)
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id={id("power")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id={id("iron")} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>

      {/* Cadre losange extérieur massif */}
      <polygon
        points="50,6 94,50 50,94 6,50"
        stroke={url("power")}
        strokeWidth="4"
        fill="rgba(217, 119, 6, 0.1)"
      />
      {/* Bouclier octogonal blindé au centre */}
      <polygon
        points="38,24 62,24 76,38 76,62 62,76 38,76 24,62 24,38"
        fill={url("iron")}
        stroke={url("power")}
        strokeWidth="3"
      />
      {/* Barre olympique chargée : barre, puis 2 disques de chaque côté */}
      <rect x="10" y="47.5" width="80" height="5" rx="2" fill="#cbd5e1" />
      {[
        [15, 34, 5, 32],
        [21, 37, 4.5, 26],
        [80, 34, 5, 32],
        [74.5, 37, 4.5, 26],
      ].map(([x, y, width, height]) => (
        <rect
          key={x}
          x={x}
          y={y}
          width={width}
          height={height}
          rx="1.5"
          fill={url("power")}
          stroke="#0f172a"
          strokeWidth="1"
        />
      ))}
      {/* Croix X blindée au cœur du bouclier */}
      <path
        d="M35 35 L65 65 M65 35 L35 65"
        stroke={url("power")}
        strokeWidth="6"
        strokeLinecap="square"
      />
      <polygon points="50,43 57,50 50,57 43,50" fill={url("power")} />
      {/* 4 losanges ambre */}
      {[
        "50,11 56,17 50,23 44,17",
        "50,77 56,83 50,89 44,83",
        "11,50 17,44 23,50 17,56",
        "77,50 83,44 89,50 83,56",
      ].map((points) => (
        <polygon
          key={points}
          points={points}
          fill="#f59e0b"
          stroke="#78350f"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}
