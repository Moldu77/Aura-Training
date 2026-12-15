/* Aide à la saisie de l'email : complétion du domaine et détection des fautes
   de frappe (« gmial.com » → « gmail.com »). Fonctions pures : rien n'est
   envoyé nulle part, tout se calcule dans le navigateur. */

// Domaines les plus courants (France d'abord, puis international), dans
// l'ordre où on les propose
export const COMMON_DOMAINS = [
  "gmail.com",
  "hotmail.fr",
  "hotmail.com",
  "outlook.fr",
  "outlook.com",
  "yahoo.fr",
  "yahoo.com",
  "icloud.com",
  "live.fr",
  "orange.fr",
  "free.fr",
  "sfr.fr",
  "laposte.net",
  "wanadoo.fr",
  "gmx.fr",
  "proton.me",
  "protonmail.com",
  "me.com",
];

// Sépare « nom@domaine » (au dernier @). null s'il n'y a pas de @.
function splitEmail(value) {
  const email = String(value ?? "").trim();
  const at = email.lastIndexOf("@");
  if (at < 1) return null;
  return {
    local: email.slice(0, at),
    domain: email.slice(at + 1).toLowerCase(),
  };
}

// Propositions pendant la saisie : « gon@gm » → ["gon@gmail.com", "gon@gmx.fr"]
export function completeEmail(value, limit = 4) {
  const parts = splitEmail(value);
  if (!parts) return [];
  return COMMON_DOMAINS.filter(
    (domain) => domain.startsWith(parts.domain) && domain !== parts.domain,
  )
    .slice(0, limit)
    .map((domain) => parts.local + "@" + domain);
}

// Nombre de modifications (lettre ajoutée, retirée, changée ou deux lettres
// inversées) pour passer d'un mot à l'autre
function editDistance(a, b) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + cost,
      );
      // Deux lettres inversées (« gmial » ↔ « gmail ») = une seule faute
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
}

// Faute de frappe probable dans le domaine ? Renvoie l'email corrigé
// (« gon@gmial.com » → « gon@gmail.com »), ou null si rien à proposer.
// C'est seulement une proposition : l'utilisateur choisit.
export function suggestEmailFix(value) {
  const parts = splitEmail(value);
  if (!parts || !parts.domain || COMMON_DOMAINS.includes(parts.domain)) {
    return null;
  }
  // Extension oubliée : « gmail » → « gmail.com »
  if (!parts.domain.includes(".")) {
    const match = COMMON_DOMAINS.find((domain) =>
      domain.startsWith(parts.domain + "."),
    );
    return match ? parts.local + "@" + match : null;
  }
  // Domaine très court (« mo.com ») : une lettre de différence donne trop de
  // fausses alertes, on ne propose rien
  if (parts.domain.length < 7) return null;
  // Domaine très proche d'un domaine courant : 1 faute (2 pour les longs)
  const allowed = parts.domain.length >= 9 ? 2 : 1;
  let best = null;
  for (const domain of COMMON_DOMAINS) {
    const distance = editDistance(parts.domain, domain);
    if (distance <= allowed && (!best || distance < best.distance)) {
      best = { domain, distance };
    }
  }
  return best ? parts.local + "@" + best.domain : null;
}
