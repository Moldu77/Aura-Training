import { MAX_PHOTO_SIZE, PHOTO_QUALITY } from "../config.js";

/* Photo de profil : chargement, position dans le cadre et recadrage.
   1. loadImage lit l'image (fichier choisi ou photo déjà enregistrée).
   2. Dans la modale, l'utilisateur la fait glisser et zoome dans un cadre carré :
      getCrop transforme cette position en carré à découper dans l'image d'origine.
   3. cropPicture découpe ce carré, le réduit à MAX_PHOTO_SIZE px de côté (assez pour
      rester net sur un écran de téléphone) et le renvoie en texte (data URL JPEG)
      pour le localStorage. */

// Charge une image depuis une adresse (URL d'objet ou data URL). Renvoie une promesse.
export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    // Cas typique : photo HEIC (iPhone) ouverte dans un navigateur qui ne sait pas la lire.
    // Le message affiché est traduit dans ProfileModal (clé profileModal.photoFormat).
    image.onerror = () => reject(new Error("photoFormat"));
    image.src = src;
  });
}

// Plus petite et plus grande échelle de zoom (1 = la photo remplit juste le cadre)
export const MIN_ZOOM = 1;
export const MAX_ZOOM = 4;

// Échelle d'affichage : la photo remplit le cadre (comme object-fit: cover), puis le zoom
export function getScale(imageSize, frame, zoom) {
  return (frame / Math.min(imageSize.width, imageSize.height)) * zoom;
}

// Décalage maximal (en px du cadre) pour que la photo couvre toujours tout le cadre
export function clampOffset(offset, imageSize, frame, zoom) {
  const scale = getScale(imageSize, frame, zoom);
  const maxX = Math.max(0, (imageSize.width * scale - frame) / 2);
  const maxY = Math.max(0, (imageSize.height * scale - frame) / 2);
  return {
    x: Math.min(maxX, Math.max(-maxX, offset.x)),
    y: Math.min(maxY, Math.max(-maxY, offset.y)),
  };
}

// Carré visible dans le cadre, en pixels de l'image d'origine : { x, y, side }.
// La photo est centrée dans le cadre, puis décalée de offset (en px du cadre).
export function getCrop(imageSize, frame, zoom, offset) {
  const scale = getScale(imageSize, frame, zoom);
  const side = frame / scale;
  return {
    x: imageSize.width / 2 - offset.x / scale - side / 2,
    y: imageSize.height / 2 - offset.y / scale - side / 2,
    side,
  };
}

// Découpe le carré choisi et le réduit à MAX_PHOTO_SIZE px au plus.
// On réduit par moitiés successives : passer de 4000 px à 1000 px d'un seul coup
// rend l'image floue et crénelée.
export function cropPicture(image, crop) {
  const target = Math.min(Math.round(crop.side), MAX_PHOTO_SIZE);

  // Première étape : on découpe le carré, au double de la taille finale au maximum
  let size = Math.min(Math.round(crop.side), target * 2);
  let canvas = drawOnCanvas(image, crop.x, crop.y, crop.side, size);

  // Puis on divise par deux jusqu'à arriver à la taille voulue
  while (size > target) {
    const next = Math.max(target, Math.round(size / 2));
    canvas = drawOnCanvas(canvas, 0, 0, size, next);
    size = next;
  }

  return canvas.toDataURL("image/jpeg", PHOTO_QUALITY);
}

// Copie un carré (x, y, côté) de la source dans un nouveau canvas de size × size px
function drawOnCanvas(source, x, y, sourceSide, size) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(source, x, y, sourceSide, sourceSide, 0, 0, size, size);
  return canvas;
}
