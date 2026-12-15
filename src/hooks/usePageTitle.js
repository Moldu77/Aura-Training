import { useEffect, useRef } from "react";

// À l'ouverture d'une page : retour en haut, focus sur le titre (lecteurs
// d'écran) et nom de la page dans l'onglet du navigateur.
// Renvoie la ref à mettre sur le titre <h2 tabIndex={-1}>.
export function usePageTitle(title) {
  const heading = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus();
    const previousTitle = document.title;
    document.title = title + " · Aura Training";
    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return heading;
}
