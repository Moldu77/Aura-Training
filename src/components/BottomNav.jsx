import { NavLink } from "react-router";
import { useTranslation } from "../hooks/useTranslation.js";

// Icônes sobres au trait : elles prennent la couleur du texte (currentColor)
const ICONS = {
  // Dashboard : trois barres de stats
  dashboard: (
    <>
      <path d="M4 20V11" />
      <path d="M12 20V4" />
      <path d="M20 20v-6" />
    </>
  ),
  // Training : haltère
  training: (
    <>
      <path d="M7 6v12" />
      <path d="M17 6v12" />
      <path d="M3.5 9.5v5" />
      <path d="M20.5 9.5v5" />
      <path d="M7 12h10" />
    </>
  ),
  // Compte : silhouette
  account: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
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
