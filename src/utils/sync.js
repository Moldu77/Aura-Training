/* Synchronisation avec le compte : calculs purs (sans React ni réseau).

   Le serveur garde une copie des données découpée en sections :
   - profile  : le profil SANS la photo (la photo voyage à part)
   - planning : semaines, séances, exercices
   - hunter   : défis, titres et emblèmes débloqués
   - settings : thème, langue, lien Google Sheets et import automatique
   Chaque section a un numéro de version sur le serveur.

   L'état de synchro de cet appareil (localStorage) :
   {
     userId,                    // compte auquel ces versions se rapportent
     versions: { planning: 3 }, // dernière version connue de chaque section
     hashes:   { planning: n }, // empreinte des données à cette version
     pending:  { planning: t }, // modifié ici et pas encore envoyé (heure, ms)
   }
   « photo » est traitée comme une section de plus dans versions, hashes et pending. */

export const SYNC_SECTIONS = ["profile", "planning", "hunter", "settings"];
export const PHOTO = "photo";

// État vide pour un compte
export function createSyncState(userId) {
  return { userId, versions: {}, hashes: {}, pending: {} };
}

// État relu depuis le localStorage : on garde seulement ce qui a la bonne forme
export function repairSyncState(saved) {
  if (!saved || typeof saved.userId !== "string") return null;
  const numbers = (object) =>
    Object.fromEntries(
      Object.entries(object && typeof object === "object" ? object : {}).filter(
        ([, value]) => Number.isFinite(value),
      ),
    );
  return {
    userId: saved.userId,
    versions: numbers(saved.versions),
    hashes: numbers(saved.hashes),
    pending: numbers(saved.pending),
  };
}

// Empreinte courte d'un texte (FNV-1a sur 32 bits) : sert à savoir si une section
// a changé depuis la dernière synchro, sans garder une 2e copie des données.
export function hashText(text) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export const hashData = (data) => hashText(JSON.stringify(data));

// Profil envoyé au serveur : tout sauf la photo
export function profileForSync(profile) {
  const copy = { ...profile };
  delete copy.photo;
  return copy;
}

// Réglages envoyés au serveur. La date du dernier import Google Sheets reste
// propre à chaque appareil : elle n'est pas synchronisée.
export function settingsForSync({ theme, language, sheets }) {
  return {
    theme,
    language,
    sheetUrl: sheets?.url ?? "",
    sheetAutoImport: Boolean(sheets?.syncOnLoad),
  };
}

// Progression : on additionne ce qui est débloqué des deux côtés (rien n'est
// jamais perdu). Le titre et l'emblème choisis sont ceux de « mine ».
export function mergeHunter(mine, theirs) {
  const union = (name) => [
    ...new Set([...(theirs?.[name] ?? []), ...(mine?.[name] ?? [])]),
  ];
  return {
    ...theirs,
    ...mine,
    unlockedChallenges: union("unlockedChallenges"),
    unlockedTitles: union("unlockedTitles"),
    unlockedEmblems: union("unlockedEmblems"),
  };
}

// Le compte n'a encore rien sur le serveur ?
export function isRemoteEmpty(remote) {
  return (
    !remote?.photo && SYNC_SECTIONS.every((name) => !remote?.sections?.[name])
  );
}

// Que faire d'une section reçue du serveur ?
// - "none"  : rien de nouveau
// - "push"  : le serveur n'a rien, ou la modification d'ici est plus récente
// - "merge" : progression, on additionne
// - "take"  : on reprend la version du serveur
// remote = { version, changedAt } (ou null), local = { version, pending }
export function decideSection(name, remote, local) {
  if (!remote) return local.version ? "none" : "push";
  if (remote.version === local.version) return "none";
  if (name === "hunter") return "merge";
  if (local.pending && local.pending > Date.parse(remote.changedAt)) {
    return "push";
  }
  return "take";
}
