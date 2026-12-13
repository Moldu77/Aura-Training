import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { registerSW } from "virtual:pwa-register";
import App from "./App.jsx";
import { loadAnalytics, trackInstallation } from "./utils/analytics.js";
import "./styles.css";

// Service worker : met l'app en cache pour qu'elle s'ouvre même hors ligne,
// et la met à jour automatiquement quand une nouvelle version est publiée.
registerSW({ immediate: true });

// Statistiques anonymes (Umami) : seulement si un identifiant de site est configuré
loadAnalytics();
trackInstallation();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Routeur : chaque page a sa vraie adresse (/mentions-legales…). basename = le
        sous-dossier de GitHub Pages (/Aura-Training/), "/" en local */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
