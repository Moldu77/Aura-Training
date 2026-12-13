import { useRef, useState } from "react";
import Modal from "./Modal.jsx";
import { useTranslation } from "../hooks/useTranslation.js";

// Les 3 étapes du guide, dans l'ordre (textes dans welcome.steps.<id> des dictionnaires)
const STEPS = [
  { id: "profile", icon: "🪪" },
  { id: "planning", icon: "🏋️" },
  { id: "hunter", icon: "🏆" },
];

// Modale de bienvenue : affichée à la première ouverture de l'app.
// - « Précédent / Suivant » et les points font défiler les 3 étapes
// - la croix (ou Échap) ferme pour cette fois : le guide revient à la prochaine visite
// - « Compris, ne plus afficher » ferme et ne le remontre plus (onDismiss enregistre le choix)
export default function WelcomeModal({ open, onClose, onDismiss }) {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const isFirst = step === 0;
  const isLast = step === STEPS.length - 1;
  const nextRef = useRef(null);
  const dismissRef = useRef(null);

  // Change d'étape. Au bout (1re ou dernière étape), le bouton cliqué devient grisé :
  // on déplace alors le focus sur un autre bouton pour ne pas le perdre au clavier.
  function goTo(index, fallbackRef) {
    setStep(index);
    if (index === 0 || index === STEPS.length - 1) {
      fallbackRef.current.focus();
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      titleId="welcome-modal-title"
      title={t("welcome.title")}
    >
      <div className="welcome">
        <p className="welcome-intro">{t("welcome.intro")}</p>

        {/* aria-live : le lecteur d'écran annonce la nouvelle étape quand on change */}
        <section className="welcome-step" aria-live="polite">
          <p className="welcome-count">
            {t("welcome.stepCount", { n: step + 1, total: STEPS.length })}
          </p>
          <h3>
            <span className="welcome-icon" aria-hidden="true">
              {current.icon}
            </span>
            {t("welcome.steps." + current.id + ".title")}
          </h3>
          <ul>
            {t("welcome.steps." + current.id + ".points").map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        {/* Boutons collés en bas de la modale : toujours visibles, même si le texte défile */}
        <div className="welcome-actions">
          {/* Points cliquables : un par étape, celui de l'étape affichée est rempli */}
          <div
            className="welcome-dots"
            role="group"
            aria-label={t("welcome.stepsLabel")}
          >
            {STEPS.map((item, index) => (
              <button
                key={item.id}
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
              onClick={() => goTo(step - 1, nextRef)}
              disabled={isFirst}
            >
              {t("welcome.previous")}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => goTo(step + 1, dismissRef)}
              disabled={isLast}
              ref={nextRef}
              data-autofocus
            >
              {t("welcome.next")}
            </button>
          </div>

          <button
            type="button"
            className="welcome-dismiss"
            onClick={onDismiss}
            ref={dismissRef}
          >
            {t("welcome.dismiss")}
          </button>
        </div>
      </div>
    </Modal>
  );
}
