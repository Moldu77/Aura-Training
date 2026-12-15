import { copyFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// En ligne sur GitHub Pages, l'app vit dans le sous-dossier /Aura-Training/ (nom du dépôt).
// La variable BASE_PATH est fournie par le déploiement automatique (voir .github/workflows).
const base = process.env.BASE_PATH || "/";

// GitHub Pages ne connaît que les vrais fichiers : ouvrir directement
// /Aura-Training/mentions-legales renverrait une erreur 404. On copie donc index.html
// en 404.html : GitHub l'affiche pour toute adresse inconnue, l'app démarre et
// React Router affiche la bonne page.
const githubPagesFallback = {
  name: "github-pages-404",
  apply: "build",
  closeBundle() {
    copyFileSync("dist/index.html", "dist/404.html");
  },
};

export default defineConfig({
  base,
  plugins: [
    react(),
    githubPagesFallback,
    VitePWA({
      registerType: "autoUpdate", // nouvelle version = mise à jour automatique
      includeAssets: [
        "favicon.ico",
        "apple-touch-icon-180x180.png",
        "icon.png",
        "template-program.csv",
      ],
      manifest: {
        name: "Aura Training",
        short_name: "Aura Training",
        description:
          "Training planner, character-sheet style, with aura stats.",
        lang: "en",
        theme_color: "#16130f",
        background_color: "#f1ebdd",
        display: "standalone",
        orientation: "portrait",
        start_url: base,
        scope: base,
        icons: [
          { src: "pwa-64x64.png", sizes: "64x64", type: "image/png" },
          { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512x512.png", sizes: "512x512", type: "image/png" },
          {
            src: "maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        // Les fichiers de l'app sont gardés en cache : elle s'ouvre même sans réseau.
        // Les appels à Google Sheets, eux, passent toujours par le réseau.
        // woff2 : les polices intégrées, pour un affichage identique hors ligne
        globPatterns: ["**/*.{js,css,html,svg,png,ico,csv,woff2}"],
        // Sans ça, ouvrir le modèle .csv sur téléphone (où le téléchargement est souvent
        // remplacé par une ouverture de page) renvoyait la page d'accueil de l'app.
        navigateFallbackDenylist: [/\.csv$/],
        // Hors ligne, toutes les pages (/, /mentions-legales…) sont servies par
        // index.html (comportement par défaut) : 404.html n'a pas besoin du cache.
        // Lecture des PDF (pdf.js) : lourde et rare, téléchargée seulement au 1er import.
        globIgnores: ["**/404.html", "assets/pdf-*.js", "assets/pdf.worker*"],
      },
    }),
  ],
});
