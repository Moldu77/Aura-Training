import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import EditableProfileCard from "./EditableProfileCard.jsx";
import InfoTip from "./InfoTip.jsx";
import { ACCOUNT_PATHS } from "../config.js";
import { track } from "../utils/analytics.js";
import { useTranslation } from "../hooks/useTranslation.js";
import { createBlankProfile } from "../utils/planning.js";
import {
  cleanProfile,
  getDraftError,
  getMissingFields,
} from "../utils/profile.js";

// Les 3 diapos de présentation (textes dans welcome.steps.<id>), puis la 4e :
// la carte de profil, remplie directement en touchant ses champs
const SLIDES = [
  { id: "app", icon: "✦" },
  { id: "planning", icon: "🏋️" },
  { id: "hunter", icon: "🏆" },
];
const CARD_STEP = SLIDES.length; // index de la 4e diapo
const STEP_COUNT = SLIDES.length + 1;

// Étiquette d'un champ manquant (codes de getMissingFields)
const MISSING_LABELS = {
  pseudo: "profileCard.pseudo",
  sex: "profileModal.sex",
  discipline: "profileCard.discipline",
};

// Page de bienvenue (/bienvenue), obligatoire à la première visite :
// 1-3. présentation de l'app ;
// 4. la licence modifiable : on remplit ses champs directement. « Terminé » s'active
//    quand les infos obligatoires sont là ; il enregistre la carte et mène au dashboard.
// hasCard : la carte existe déjà (guide rouvert depuis le pied de page).
// getStats(profil) : stats calculées pour un profil (rang et titre en direct).
export default function OnboardingPage({
  profile,
  hasAccount,
  hasCard,
  onSaveProfile,
  onFinish,
  getStats,
}) {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  // Brouillon de la carte : vide à la première visite, sinon la carte actuelle.
  // Gardé quand on revient aux diapos précédentes.
  const [draft, setDraft] = useState(() =>
    hasCard
      ? { ...profile, records: { ...profile.records } }
      : createBlankProfile(),
  );
  const heading = useRef(null);
  const isFirst = step === 0;
  const isCardStep = step === CARD_STEP;

  const stats = useMemo(() => getStats(draft), [getStats, draft]);
  const missing = getMissingFields(draft);
  const error = getDraftError(draft);
  const isReady = missing.length === 0 && !error;

  // Nouvelle diapo : on remonte en haut et le focus va sur son titre
  // (les lecteurs d'écran annoncent la nouvelle étape)
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus();
    // Statistique : étape du guide atteinte (1 à 4), pour voir où l'on abandonne
    track("onboarding_step", { step: step + 1 });
  }, [step]);

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function finish() {
    if (!isReady) {
      return;
    }
    onSaveProfile(cleanProfile(draft));
    track("onboarding_done");
    onFinish();
  }

  // Texte sous la carte : ce qu'il manque, l'erreur de saisie, ou « prête ! »
  let status;
  if (missing.length > 0) {
    status = t("welcome.card.missing", {
      fields: missing.map((code) => t(MISSING_LABELS[code])).join(", "),
    });
  } else if (error) {
    status = t("profileModal.errors." + error);
  } else {
    status = t("welcome.card.ready");
  }

  const slide = SLIDES[step];

  return (
    <section className="panel onboarding" aria-labelledby="onboarding-title">
      <h2 id="onboarding-title">{t("welcome.title")}</h2>
      <p className="welcome-count">
        {t("welcome.stepCount", { n: step + 1, total: STEP_COUNT })}
      </p>

      {!isCardStep ? (
        <div className="welcome-step onboarding-slide" key={slide.id}>
          <h3 tabIndex={-1} ref={heading}>
            <span className="welcome-icon" aria-hidden="true">
              {slide.icon}
            </span>
            {t("welcome.steps." + slide.id + ".title")}
          </h3>
          <ul>
            {t("welcome.steps." + slide.id + ".points").map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {/* 1re diapo : installer l'app, avec la marche à suivre dans une bulle ⓘ */}
          {slide.id === "app" && <InstallTip />}
        </div>
      ) : (
        <div className="onboarding-card">
          <h3 tabIndex={-1} ref={heading}>
            <span className="welcome-icon" aria-hidden="true">
              🪪
            </span>
            {t("welcome.card.title")}
          </h3>
          <p className="welcome-intro">{t("welcome.card.intro")}</p>
          <EditableProfileCard draft={draft} onChange={update} stats={stats} />
          <p
            id="onboarding-status"
            className={
              "onboarding-status" + (isReady ? " is-ready" : " is-pending")
            }
            role="status"
          >
            {status}
          </p>
        </div>
      )}

      <div className="onboarding-actions">
        {/* Points cliquables : un par diapo, celui de la diapo affichée est rempli */}
        <div
          className="welcome-dots"
          role="group"
          aria-label={t("welcome.stepsLabel")}
        >
          {Array.from({ length: STEP_COUNT }, (_, index) => (
            <button
              key={index}
              type="button"
              className="welcome-dot"
              aria-label={t("welcome.goToStep", { n: index + 1 })}
              aria-pressed={index === step}
              onClick={() => setStep(index)}
            />
          ))}
        </div>

        <div className="welcome-nav">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setStep(step - 1)}
            disabled={isFirst}
          >
            {t("welcome.previous")}
          </button>
          {isCardStep ? (
            // Grisé tant que la carte n'a pas ses infos obligatoires
            <button
              type="button"
              className="welcome-dismiss onboarding-finish"
              onClick={finish}
              disabled={!isReady}
              aria-describedby="onboarding-status"
            >
              {t("welcome.finish")}
            </button>
          ) : (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setStep(step + 1)}
            >
              {t("welcome.next")}
            </button>
          )}
        </div>
      </div>

      {/* Nouvel appareil : se connecter reprend la carte et le planning du compte */}
      {!hasAccount && !hasCard && (
        <p className="onboarding-login">
          {t("welcome.haveAccount")}{" "}
          <Link to={ACCOUNT_PATHS.account}>{t("welcome.login")}</Link>
        </p>
      )}
    </section>
  );
}

// Ligne « Installe l'app » + bulle ⓘ : la marche à suivre sur iPhone et sur Android
function InstallTip() {
  const { t } = useTranslation();
  return (
    <p className="welcome-install">
      <span aria-hidden="true">📲 </span>
      {t("welcome.install.text")}{" "}
      <InfoTip floating name="install" label={t("welcome.install.button")}>
        <span className="info-tip-title">{t("welcome.install.title")}</span>
        <span className="info-tip-title">
          {t("welcome.install.iphoneTitle")}
        </span>
        <span className="info-tip-steps">
          {t("welcome.install.iphone").map((line, index) => (
            <span key={line} className="info-tip-text">
              {index + 1}. {line}
            </span>
          ))}
        </span>
        <span className="info-tip-title">
          {t("welcome.install.androidTitle")}
        </span>
        <span className="info-tip-steps">
          {t("welcome.install.android").map((line, index) => (
            <span key={line} className="info-tip-text">
              {index + 1}. {line}
            </span>
          ))}
        </span>
        <span className="info-tip-text">{t("welcome.install.after")}</span>
      </InfoTip>
    </p>
  );
}
