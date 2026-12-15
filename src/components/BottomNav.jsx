import { NavLink } from "react-router";
import { useTranslation } from "../hooks/useTranslation.js";

// Icônes sobres au trait, en formes fermées pour pouvoir être remplies sur la page
// affichée (CSS). Elles prennent la couleur du texte (currentColor).
const ICONS = {
  // Dashboard : trois barres de stats
  dashboard: (
    <>
      <rect x="3.5" y="12" width="4" height="8.5" rx="1" />
      <rect x="10" y="3.5" width="4" height="17" rx="1" />
      <rect x="16.5" y="8.5" width="4" height="12" rx="1" />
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
  // Compte : silhouette
  account: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0z" />
    </>
  ),
};

// Barre de navigation en bas de l'écran : Dashboard, Training et Compte.
// Fixée en bas (elle reste visible pendant le défilement), à portée du pouce.
// NavLink ajoute aria-current="page" sur la page affichée.
// items : [{ to, icon (clé de ICONS), label }]
export default function BottomNav({ items }) {
  const { t } = useTranslation();
  return (
    <nav className="bottom-nav" aria-label={t("nav.label")}>
      <ul>
        {items.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to}>
              <svg
                className="bottom-nav-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                {ICONS[item.icon]}
              </svg>
              <span className="bottom-nav-label">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
