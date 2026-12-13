import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "../hooks/useTranslation.js";
import { isAnalyticsRefused, setAnalyticsRefused } from "../utils/analytics.js";

// Chemins des pages légales (routes de App.jsx) ; la clé = leurs textes dans legalPages
export const LEGAL_PAGES = {
  legal: "/mentions-legales",
  privacy: "/confidentialite",
};

// Transforme les adresses https://… d'un texte en liens cliquables (sites externes)
function withLinks(text) {
  return text.split(/(https?:\/\/[^\s)]+)/g).map((part, index) =>
    part.startsWith("http") ? (
      <a key={index} href={part} target="_blank" rel="noreferrer">
        {part.replace(/^https?:\/\//, "").replace(/\/$/, "")}
      </a>
    ) : (
      part
    ),
  );
}

// Page « Mentions légales » ou « Confidentialité (RGPD) ». Les textes sont dans
// legalPages.<page> : { title, intro, sections: [{ title, paragraphs: [...] }] }
export default function LegalPage({ page }) {
  const { t } = useTranslation();
  const heading = useRef(null);
  const content = t("legalPages." + page);

  // Nouvelle page : on remonte en haut, on place le focus sur le titre (les lecteurs
  // d'écran annoncent le changement de page) et on met son nom dans l'onglet
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus();
    const previousTitle = document.title;
    document.title = content.title + " · Aura Training";
    return () => {
      document.title = previousTitle;
    };
  }, [content.title]);

  return (
    <article className="panel legal-page" aria-labelledby="legal-title">
      <Link to="/" className="legal-back">
        <span aria-hidden="true">← </span>
        {t("legalPages.back")}
      </Link>
      <h2 id="legal-title" tabIndex={-1} ref={heading}>
        {content.title}
      </h2>
      <p className="legal-updated">{t("legalPages.updated")}</p>
      {content.intro && <p className="legal-intro">{content.intro}</p>}
      {content.sections.map((section) => (
        <section key={section.title} className="legal-section">
          <h3>{section.title}</h3>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{withLinks(paragraph)}</p>
          ))}
        </section>
      ))}
      {page === "privacy" && <AnalyticsChoice />}
      <nav className="legal-other" aria-label={t("legalPages.otherPages")}>
        {Object.entries(LEGAL_PAGES)
          .filter(([id]) => id !== page)
          .map(([id, path]) => (
            <Link key={id} to={path}>
              {t("legalPages." + id + ".title")}
              <span aria-hidden="true"> →</span>
            </Link>
          ))}
      </nav>
    </article>
  );
}

// Case « Participer aux statistiques anonymes » (cochée par défaut) : la décocher
// coupe tout envoi à Umami, pour ce navigateur
function AnalyticsChoice() {
  const { t } = useTranslation();
  const [accepted, setAccepted] = useState(() => !isAnalyticsRefused());

  function change(event) {
    setAnalyticsRefused(!event.target.checked);
    setAccepted(event.target.checked);
  }

  return (
    <section className="legal-section analytics-choice">
      <h3>{t("legalPages.analytics.title")}</h3>
      <label className="analytics-toggle">
        <input type="checkbox" checked={accepted} onChange={change} />
        <span>{t("legalPages.analytics.label")}</span>
      </label>
      <p role="status" className="analytics-status">
        {t(accepted ? "legalPages.analytics.on" : "legalPages.analytics.off")}
      </p>
    </section>
  );
}
