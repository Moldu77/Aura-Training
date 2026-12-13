// Choisir le code secret « Président de l'Association » : npm run admin-code
// Le code est tapé sans s'afficher, deux fois. Seule son empreinte SHA-256 est écrite
// dans src/config.js (ADMIN_CODE_HASH) : le code n'est enregistré nulle part.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";

const CONFIG = new URL("../src/config.js", import.meta.url);

// Une seule interface de lecture pour les deux questions.
// terminal: true + _writeToOutput vide : les caractères tapés ne s'affichent pas
// (comme un mot de passe). L'itérateur garde les lignes reçues en attendant la question.
const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: Boolean(process.stdin.isTTY),
});
rl._writeToOutput = () => {};
const lines = rl[Symbol.asyncIterator]();

async function askHidden(question) {
  process.stdout.write(question);
  const { value = "" } = await lines.next();
  process.stdout.write("\n");
  return value;
}

const code = (await askHidden("Nouveau code secret : ")).trim();
const again = (await askHidden("Confirme le code : ")).trim();
rl.close();

if (code.length < 8) {
  console.error(
    "Code trop court : 8 caractères minimum (une phrase, c'est mieux).",
  );
  process.exit(1);
}
if (code !== again) {
  console.error("Les deux codes ne sont pas identiques. Rien n'a changé.");
  process.exit(1);
}

// Même calcul que src/utils/admin.js (SHA-256 du code sans espaces autour)
const hash = createHash("sha256").update(code, "utf8").digest("hex");
const source = readFileSync(CONFIG, "utf8");
const pattern = /export const ADMIN_CODE_HASH = ".*";/;
if (!pattern.test(source)) {
  console.error("Ligne ADMIN_CODE_HASH introuvable dans src/config.js.");
  process.exit(1);
}
writeFileSync(
  CONFIG,
  source.replace(pattern, `export const ADMIN_CODE_HASH = "${hash}";`),
);
console.log(
  "Code enregistré : src/config.js contient maintenant son empreinte.",
);
