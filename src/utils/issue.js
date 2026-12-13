/* Lien « Signaler un problème » : ouvre une nouvelle issue GitHub avec un titre et une
   trame de message déjà remplis, pour que le signalement soit complet.
   Seules la page et la description technique du navigateur sont ajoutées
   (aucune donnée du profil ni du planning). */

import { ISSUES_URL } from "../config.js";

// t : fonction de traduction ; page : chemin affiché (ex. "/training")
export function buildIssueUrl(t, page) {
  const body = t("issue.body")
    .join("\n")
    .replace("{page}", page)
    .replace("{device}", navigator.userAgent);
  const params = new URLSearchParams({ title: t("issue.title"), body });
  return ISSUES_URL + "?" + params.toString();
}
