import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import HunterRankAndTitle from "./HunterRankAndTitle.jsx";
import { CREATOR, REPO_URL } from "../config.js";
import { useTranslation } from "../hooks/useTranslation.js";
import { buildIssueUrl } from "../utils/issue.js";

// Chemin de la page (route de App.jsx et lien du pied de page)
export const ABOUT_PATH = "/a-propos";

// Page « À propos » : le projet, et la carte du créateur avec son emblème et son titre
// de Grand Architecte. Cette carte est écrite dans le code (CREATOR dans config.js) :
// tout le monde la voit, sans serveur et sans le code secret.
export default function AboutPage() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const heading = useRef(null);
  const title = t("about.title");

  // Nouvelle page : en haut, focus sur le titre, nom dans l'onglet du navigateur
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus();
    const previousTitle = document.title;
    document.title = title + " · Aura Training";
    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return (
    <article
      className="panel legal-page about-page"
      aria-labelledby="about-title"
    >
      <Link to="/" className="legal-back">
        <span aria-hidden="true">← </span>
        {t("legalPages.back")}
      </Link>
      <h2 id="about-title" tabIndex={-1} ref={heading}>
        {title}
      </h2>
      <p className="legal-intro">{t("about.intro")}</p>

      {/* Carte du créateur : même badge que sur une licence, statut de Grand Architecte */}
      <section className="legal-section" aria-labelledby="creator-title">
        <h3 id="creator-title">{t("about.creatorTitle")}</h3>
        <div className="creator-card">
          <p className="creator-pseudo">{CREATOR.pseudo}</p>
          <HunterRankAndTitle isAdmin sex={CREATOR.sex} />
        </div>
        <p>{t("about.creatorText")}</p>
      </section>

      <section className="legal-section">
        <h3>{t("about.projectTitle")}</h3>
        {t("about.project").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="legal-section">
        <h3>{t("about.contactTitle")}</h3>
        <p>{t("about.contact")}</p>
        <ul className="about-links">
          <li>
            <a
              href={buildIssueUrl(t, pathname)}
              target="_blank"
              rel="noreferrer"
            >
              <span aria-hidden="true">🐞 </span>
              {t("app.reportIssue")}
            </a>
          </li>
          <li>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              <span aria-hidden="true">💻 </span>
              {t("about.sourceCode")}
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
