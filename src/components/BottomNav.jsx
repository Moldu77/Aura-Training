import { NavLink } from "react-router";
import { useTranslation } from "../hooks/useTranslation.js";

// Icônes sobres au trait, en formes fermées pour pouvoir être remplies sur la page
// affichée (CSS). Elles prennent la couleur du texte (currentColor).
const ICONS = {
  // Dashboard : silhouette de l'utilisateur
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0z" />
    </>
  ),
  // Training : haltère (deux disques et la barre)
  training: (
    <>
      <rect x="4.5" y="6" width="4" height="12" rx="1" />
      <rect x="15.5" y="6" width="4" height="12" rx="1" />
      <path d="M2 10v4" />
      <path d="M22 10v4" />
      <path d="M8.5 12h7" />
    </>
  ),
  // Titres, emblèmes et défis : trophée (coupe, pied et socle ; les anses
  // restent au trait, même quand l'icône est pleine)
  titles: (
    <>
      <path d="M7 3.5h10V9a5 5 0 0 1-10 0z" />
      <path className="bottom-nav-stroke" d="M7 5.5H4.5V7a3 3 0 0 0 3 3" />
      <path className="bottom-nav-stroke" d="M17 5.5h2.5V7a3 3 0 0 1-3 3" />
      <path className="bottom-nav-stroke" d="M12 14v3" />
      <rect x="7.5" y="17" width="9" height="3.5" rx="1" />
    </>
  ),
  // Compte (réglages) : rouage à 8 dents, percé au centre (evenodd : le trou
  // reste vide quand l'icône est pleine)
  settings: (
    <path
      fillRule="evenodd"
      d="M19.38 10.17L21.86 10.36L21.86 13.64L19.38 13.83L18.51 15.92L20.14 17.81L17.81 20.14L15.92 18.51L13.83 19.38L13.64 21.86L10.36 21.86L10.17 19.38L8.08 18.51L6.19 20.14L3.86 17.81L5.49 15.92L4.62 13.83L2.14 13.64L2.14 10.36L4.62 10.17L5.49 8.08L3.86 6.19L6.19 3.86L8.08 5.49L10.17 4.62L10.36 2.14L13.64 2.14L13.83 4.62L15.92 5.49L17.81 3.86L20.14 6.19L18.51 8.08Z M15 12a3 3 0 1 0-6 0a3 3 0 1 0 6 0z"
    />
  ),
};

// Icône + nom (caché à l'écran, lu par les lecteurs d'écran)
function NavContent({ item }) {
  return (
    <>
      <svg
        className="bottom-nav-icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        {ICONS[item.icon]}
      </svg>
      <span className="bottom-nav-label">{item.label}</span>
    </>
  );
}

// Barre de navigation en bas de l'écran : Dashboard, Training, Titres et Compte.
// Fixée en bas (elle reste visible pendant le défilement), à portée du pouce.
// items : [{ to, icon (clé de ICONS), label }] pour une page : NavLink ajoute
// aria-current="page" sur la page affichée ;
// ou [{ onClick, open, icon, label }] pour un bouton qui ouvre une fenêtre
// (open = fenêtre ouverte : l'icône est alors pleine, comme une page affichée).
export default function BottomNav({ items }) {
  const { t } = useTranslation();
  return (
    <nav className="bottom-nav" aria-label={t("nav.label")}>
      <ul>
        {items.map((item) => (
          <li key={item.to ?? item.icon}>
            {item.to ? (
              <NavLink to={item.to}>
                <NavContent item={item} />
              </NavLink>
            ) : (
              <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={Boolean(item.open)}
                onClick={item.onClick}
              >
                <NavContent item={item} />
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
