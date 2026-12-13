import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { track } from "../utils/analytics.js";

// Marge entre la bulle flottante et les bords de l'écran (px)
const SCREEN_MARGIN = 8;

// Place de la bulle flottante : sous le bouton, ou au-dessus s'il n'y a pas la place,
// sans sortir de l'écran
function getBubblePosition(anchorElement, bubbleElement) {
  const anchor = anchorElement.getBoundingClientRect();
  const size = bubbleElement.getBoundingClientRect();
  const left = Math.min(
    Math.max(SCREEN_MARGIN, anchor.left - SCREEN_MARGIN),
    window.innerWidth - size.width - SCREEN_MARGIN,
  );
  const below = anchor.bottom + 6;
  const fitsBelow = below + size.height <= window.innerHeight - SCREEN_MARGIN;
  const top = fitsBelow
    ? below
    : Math.max(SCREEN_MARGIN, anchor.top - 6 - size.height);
  return { top, left };
}

// Bouton « i » qui ouvre une bulle d'explication (contenu passé en enfants).
// Ouverture au clic (pas au survol) pour marcher au doigt sur téléphone ;
// fermeture avec Échap ou en touchant ailleurs.
// - id : facultatif (un identifiant unique est créé sinon, utile dans une liste)
// - name : nom de la bulle pour les statistiques (« quelle bulle est ouverte ? »)
// - floating : la bulle se place par rapport à l'écran, sous le bouton (ou au-dessus
//   s'il n'y a pas la place). Utile dans un tableau qui défile, qui couperait la bulle.
//   Elle suit le bouton quand la page défile (ou quand le clavier du téléphone se ferme).
export default function InfoTip({
  id,
  name,
  label,
  floating = false,
  children,
}) {
  const autoId = useId();
  const bubbleId = id ?? autoId;
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(null);
  const box = useRef(null);
  const button = useRef(null);
  const bubble = useRef(null);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    function close() {
      setOpen(false);
    }
    function closeOnKey(event) {
      if (event.key === "Escape") {
        event.stopPropagation(); // ne ferme pas la modale entière
        close();
      }
    }
    function closeOutside(event) {
      if (box.current && !box.current.contains(event.target)) {
        close();
      }
    }
    document.addEventListener("keydown", closeOnKey, true);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnKey, true);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  // Bulle flottante : placée avant l'affichage (pas de saut à l'écran),
  // puis replacée à chaque défilement ou changement de taille de l'écran
  useLayoutEffect(() => {
    if (!open || !floating) {
      return undefined;
    }
    function place() {
      if (button.current && bubble.current) {
        setPosition(getBubblePosition(button.current, bubble.current));
      }
    }
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [open, floating]);

  function toggle() {
    setPosition(null);
    // Statistique : une bulle ouverte souvent = un endroit pas assez clair
    if (!open) track("info_tip_open", { tip: name || "other" });
    setOpen((current) => !current);
  }

  return (
    <span className="info-tip" ref={box}>
      <button
        ref={button}
        type="button"
        className="info-tip-button"
        aria-expanded={open}
        aria-controls={bubbleId}
        aria-label={label}
        onClick={toggle}
      >
        i
      </button>
      {open && (
        <span
          ref={bubble}
          id={bubbleId}
          className={"info-tip-bubble" + (floating ? " is-floating" : "")}
          role="note"
          // Invisible le temps de mesurer sa taille, puis placée
          style={
            floating
              ? position
                ? { top: position.top, left: position.left }
                : { visibility: "hidden" }
              : undefined
          }
        >
          {children}
        </span>
      )}
    </span>
  );
}
