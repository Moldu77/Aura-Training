import { useEffect, useState } from "react";

// Vrai si la « media query » CSS correspond à l'écran, mis à jour quand on
// tourne le téléphone ou qu'on redimensionne la fenêtre.
// Exemple : useMediaQuery("(min-width: 720px)") → true sur ordinateur.
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );

  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);

  return matches;
}
