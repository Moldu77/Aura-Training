import { useTranslation } from "../hooks/useTranslation.js";

// Interrupteur mode clair / mode sombre (page Compte, et en-tête pendant le guide).
// aria-pressed indique aux lecteurs d'écran si le mode sombre est activé.
export default function ThemeToggle({ theme, onChange }) {
  const { t } = useTranslation();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-pressed={isDark}
      onClick={() => onChange(isDark ? "light" : "dark")}
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-thumb">{isDark ? "☾" : "☀"}</span>
      </span>
      {/* Le texte est caché à l'œil sur téléphone, mais reste lu par les lecteurs d'écran */}
      <span className="theme-toggle-label">{t("theme.dark")}</span>
    </button>
  );
}
