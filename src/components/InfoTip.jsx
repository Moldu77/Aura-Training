import { useEffect, useRef, useState } from "react";

// Bouton « i » qui ouvre une bulle d'explication (contenu passé en enfants).
// Ouverture au clic (pas au survol) pour marcher au doigt sur téléphone ;
// fermeture avec Échap ou en touchant ailleurs.
export default function InfoTip({ id, label, children }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    function closeOnKey(event) {
      if (event.key === "Escape") {
        event.stopPropagation(); // ne ferme pas la modale entière
        setOpen(false);
      }
    }
    function closeOutside(event) {
      if (box.current && !box.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", closeOnKey, true);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnKey, true);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  return (
    <span className="info-tip" ref={box}>
      <button
        type="button"
        className="info-tip-button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={label}
        onClick={() => setOpen((current) => !current)}
      >
        i
      </button>
      {open && (
        <span id={id} className="info-tip-bubble" role="note">
          {children}
        </span>
      )}
    </span>
  );
}
