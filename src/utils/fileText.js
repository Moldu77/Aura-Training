/* Lecture du texte d'un PDF ou d'une photo, sur l'appareil : le fichier n'est envoyé
   nulle part. Les deux outils sont lourds : ils ne sont chargés qu'au moment d'un import
   (import() dynamique), jamais à l'ouverture de l'app.
   Les erreurs sont des codes ("noText"…), traduits dans le composant. */

import { readHeaderLine } from "./sessionText.js";

// Lignes d'une page PDF : les morceaux de texte sont regroupés par hauteur (y), puis
// rangés de gauche à droite. Deux morceaux proches forment un même « bloc » ; un grand
// espace commence un nouveau bloc (une case de tableau, par exemple).
// Renvoie [[{ x, end, text }, …], …] : une liste de blocs par ligne.
function pageToRows(items) {
  const rows = [];
  items
    .filter((item) => item.str.trim() !== "")
    .forEach((item) => {
      const y = item.transform[5];
      const size = Math.abs(item.transform[3]) || 10;
      let row = rows.find((line) => Math.abs(line.y - y) < size * 0.5);
      if (!row) {
        row = { y, items: [] };
        rows.push(row);
      }
      const x = item.transform[4];
      row.items.push({ x, end: x + item.width, size, text: item.str });
    });

  return rows
    .sort((a, b) => b.y - a.y) // en PDF, y part du bas de la page
    .map((row) => {
      const blocks = [];
      row.items
        .sort((a, b) => a.x - b.x)
        .forEach((item) => {
          const last = blocks[blocks.length - 1];
          const gap = last ? item.x - last.end : Infinity;
          if (gap > item.size * 0.6) {
            blocks.push({ x: item.x, end: item.end, text: item.text.trim() });
            return;
          }
          last.text += (gap > item.size * 0.1 ? " " : "") + item.text.trim();
          last.end = item.end;
        });
      return blocks;
    });
}

// Blocs -> lignes de texte. Après une ligne de titres (Exercice, Séries, Reps…),
// chaque bloc est rangé dans la colonne du titre au-dessus de lui : une case vide
// reste vide (« Pompes | 3 | 15 | | 7 ») au lieu de décaler les valeurs suivantes.
function rowsToLines(rows) {
  let columns = null; // début (x) de chaque colonne de titre
  return rows.map((blocks) => {
    const text = blocks.map((block) => block.text).join(" | ");
    const header = blocks.length > 1 && readHeaderLine(text);
    if (header && header.length === blocks.length) {
      columns = blocks.map((block) => block.x);
      return text;
    }
    if (!columns || blocks.length < 2) {
      return text;
    }
    const cells = columns.map(() => []);
    blocks.forEach((block) => {
      const center = (block.x + block.end) / 2;
      // Dernière colonne qui commence avant le milieu du bloc
      let index = 0;
      columns.forEach((start, position) => {
        if (start <= center) index = position;
      });
      cells[index].push(block.text);
    });
    return cells.map((parts) => parts.join(" ")).join(" | ");
  });
}

// PDF -> { text } ou { error: "noText" } (PDF scanné : des images, sans texte)
export async function readPdfText(file) {
  const [pdfjs, worker] = await Promise.all([
    import("pdfjs-dist"),
    import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
  ]);
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;

  const loading = pdfjs.getDocument({ data: await file.arrayBuffer() });
  const lines = [];
  try {
    const pdf = await loading.promise;
    for (let number = 1; number <= pdf.numPages; number++) {
      const page = await pdf.getPage(number);
      const content = await page.getTextContent();
      lines.push(...rowsToLines(pageToRows(content.items)));
    }
  } finally {
    await loading.destroy(); // libère la mémoire et le worker de pdf.js
  }

  const text = lines.join("\n");
  return text.trim() ? { text } : { error: "noText" };
}

// Photo ou capture d'écran -> { text }. onProgress(0 à 100) pendant la lecture.
// La 1re fois, l'outil et les langues (français + anglais) sont téléchargés,
// puis gardés en cache par le navigateur.
export async function readImageText(file, onProgress) {
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker(["fra", "eng"], 1, {
    logger: (message) => {
      if (message.status === "recognizing text") {
        onProgress(Math.round(message.progress * 100));
      }
    },
  });
  try {
    const { data } = await worker.recognize(file);
    return { text: data.text };
  } finally {
    await worker.terminate();
  }
}
