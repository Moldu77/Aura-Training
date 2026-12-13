// Génère les icônes de l'app (PNG, favicon, icône Apple) à partir de public/icon.png
// (le badge recadré en carré 512 px, coins transparents) :
// npm run icons
import {
  defineConfig,
  minimal2023Preset,
} from "@vite-pwa/assets-generator/config";

export default defineConfig({
  headLinkOptions: { preset: "2023" },
  preset: {
    ...minimal2023Preset,
    // Fond de la même couleur que l'app pour les icônes « maskable » et Apple
    maskable: {
      ...minimal2023Preset.maskable,
      resizeOptions: { background: "#12141a" },
    },
    apple: {
      ...minimal2023Preset.apple,
      resizeOptions: { background: "#12141a" },
    },
  },
  images: ["public/icon.png"],
});
