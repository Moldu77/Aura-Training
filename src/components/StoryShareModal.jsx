import { useMemo, useRef, useState } from "react";
import { toBlob } from "html-to-image";
import Modal from "./Modal.jsx";
import HunterEmblem from "./HunterEmblem.jsx";
import { summarizeSession } from "../utils/story.js";
import { formatDuration } from "../utils/run.js";
import { getDiscipline } from "../utils/format.js";
import { useTranslation } from "../hooks/useTranslation.js";
import { track } from "../utils/analytics.js";
import { getAdminKey, getTitleKey } from "../utils/nenCalculator.js";

// Les 3 modèles de sticker : compact, carte Licence, jauge d'Aura Nen
const TEMPLATES = ["compact", "license", "aura"];
const PRINCIPLES = ["ten", "zetsu", "ren", "hatsu"];
// Boutons des réseaux :
// - téléphone : feuille de partage du système (on y choisit l'appli)
// - ordinateur : l'image est enregistrée et le site du réseau s'ouvre dans un onglet
const PLATFORMS = ["instagram", "tiktok", "facebook"];
const PLATFORM_URLS = {
  instagram: "https://www.instagram.com/",
  tiktok: "https://www.tiktok.com/upload",
  facebook: "https://www.facebook.com/stories/create",
};

// Écran tactile (téléphone, tablette) : c'est là que les applis sont installées
function isTouchDevice() {
  return window.matchMedia("(pointer: coarse)").matches;
}
// Logo de l'app (même fichier que l'icône du téléphone), en haut du sticker
const APP_ICON = import.meta.env.BASE_URL + "icon.png";
const APP_NAME = "Aura Training";

// Adresse du site, envoyée avec le partage (lien cliquable dans WhatsApp, Messages…).
// Calculée depuis la page ouverte : elle reste juste même si le dépôt est renommé.
const SITE_URL = window.location.origin + import.meta.env.BASE_URL;

// Bandeau du haut de chaque sticker : logo + nom de l'app
function AppHeader() {
  return (
    <div className="stk-app-header">
      <img src={APP_ICON} alt="" width="22" height="22" />
      <span>{APP_NAME}</span>
    </div>
  );
}

// PNG transparent en haute définition (×3) du sticker affiché
function makeStickerBlob(node) {
  return toBlob(node, {
    cacheBust: true,
    pixelRatio: 3,
    backgroundColor: null, // vraie transparence autour du sticker
  }).then((blob) => {
    if (!blob) throw new Error("empty image");
    return blob;
  });
}

// Fenêtre « Partager en Story » d'une séance terminée.
// Le sticker (fond transparent) est dessiné en HTML puis converti en PNG avec html-to-image.
export default function StoryShareModal({
  onClose,
  day,
  dayIndex,
  profile,
  stats,
  titleId,
  emblemId,
  isAdmin,
}) {
  const { t, language } = useTranslation();
  const stickerRef = useRef(null);
  const [template, setTemplate] = useState("compact");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const session = useMemo(() => summarizeSession(day, profile), [day, profile]);
  const dayName = t("days")[dayIndex];
  const sessionTitle = day.title || t("story.sessionOf", { day: dayName });
  // Titre accordé au sexe du profil (« Traqueuse Certifiée »…)
  const hunterTitle = isAdmin
    ? t(getAdminKey("title", profile.sex))
    : t(getTitleKey(titleId, profile.sex));
  const stars = isAdmin ? 3 : stats.title.stars;
  const fullName = String(profile.pseudo ?? "").trim() || t("story.anonymous");
  const kg = session.volume.toLocaleString(language);
  const km = session.distance.toLocaleString(language);
  // Résultat principal : « 7 890 kg », « 10 km » ou « 7 890 kg · 10 km »
  const result = [
    session.volume > 0 && kg + " kg",
    session.distance > 0 && km + " km",
  ]
    .filter(Boolean)
    .join(" · ");
  // Chiffres clés du sticker : volume, distance, séries ou allure (les 2 premiers)
  const highlights = [
    session.volume > 0 && { value: kg + " kg", label: t("story.volume") },
    session.distance > 0 && { value: km + " km", label: t("story.distance") },
    session.sets > 0 && { value: session.sets, label: t("story.sets") },
    session.pace && {
      value: formatDuration(session.pace),
      label: t("story.pace"),
    },
  ]
    .filter(Boolean)
    .slice(0, 2);
  // Séance vide de chiffres (aucune série cochée) : on affiche quand même 0 kg
  if (highlights.length === 0) {
    highlights.push({ value: "0 kg", label: t("story.volume") });
  }
  const highlightBlocks = highlights.map((item) => (
    <div key={item.label}>
      <strong>{item.value}</strong>
      <span>{item.label}</span>
    </div>
  ));
  const rpeText =
    session.avgRpe === null
      ? "—"
      : t("story.rpe", { n: session.avgRpe.toLocaleString(language) });

  // Séance hybride : deux blocs côte à côte, musculation + course
  const hybridBlock = session.isHybrid && (
    <div className="stk-hybrid">
      <div className="stk-hybrid-col">
        <span className="stk-hybrid-label">
          🏋️ {getDiscipline(profile).label}
        </span>
        <strong>{kg} kg</strong>
        <span className="stk-hybrid-detail">
          {t("story.setsCount", { n: session.sets })}
        </span>
      </div>
      <span className="stk-hybrid-plus">+</span>
      <div className="stk-hybrid-col is-run">
        <span className="stk-hybrid-label">🏃 {t("story.run")}</span>
        <strong>{km} km</strong>
        <span className="stk-hybrid-detail">
          {session.pace
            ? formatDuration(session.pace) +
              " /km" +
              (session.runTime ? " · " + formatDuration(session.runTime) : "")
            : "—"}
        </span>
      </div>
    </div>
  );

  // Une ligne d'exercice du sticker « Licence »
  function exerciseRow(exercise, index) {
    if (exercise.kind === "run") {
      // Course : 🏃 nom … 5 km · 5:30 /km
      return (
        <li key={"run-" + index} className="stk-lic-exrow is-run">
          <span className="stk-lic-exname">🏃 {exercise.name || "—"}</span>
          <span className="stk-lic-perf">
            {exercise.distance.toLocaleString(language)} km
            {exercise.pace && " · " + formatDuration(exercise.pace) + " /km"}
          </span>
        </li>
      );
    }
    return (
      <li key={"lift-" + index} className="stk-lic-exrow">
        <span className="stk-lic-exname">
          {exercise.sets}× {exercise.name || "—"}
        </span>
        <span className="stk-lic-perf">
          {/* Charge négative = élastique : « -15 kg » */}
          {exercise.load !== 0
            ? exercise.load.toLocaleString(language) + " kg"
            : t("story.bodyweight")}
          {exercise.reps > 0 && " × " + exercise.reps}
          {exercise.hasPr && <em className="stk-pr-mini">{t("story.pr")}</em>}
        </span>
      </li>
    );
  }
  const fileName =
    "aura-training-" +
    template +
    "-" +
    dayName
      .toLowerCase()
      .normalize("NFD")
      .replace(/[^a-z]/g, "") +
    ".png";

  // Télécharge le PNG (ordinateur, ou navigateur sans partage de fichiers)
  function download(blob) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
    setStatus(t("story.downloaded"));
  }

  // Partage natif du téléphone (Instagram, TikTok, Facebook… au choix dans la feuille)
  // platform = "instagram", "tiktok", "facebook", ou rien (bouton Copier)
  async function share(platform) {
    // Ordinateur : l'onglet du réseau est ouvert tout de suite, pendant le clic,
    // sinon le navigateur le bloquerait comme une fenêtre pop-up
    const onComputer = Boolean(platform) && !isTouchDevice();
    if (onComputer) {
      const tab = window.open(PLATFORM_URLS[platform], "_blank");
      if (tab) tab.opener = null; // le site ouvert ne peut pas contrôler l'app
    }
    setBusy(true);
    setStatus(t("story.working"));
    try {
      const blob = await makeStickerBlob(stickerRef.current);
      const file = new File([blob], fileName, { type: "image/png" });
      // Statistique : story créée, avec le réseau choisi et le modèle
      const shared = { platform: platform || "share", template };
      if (onComputer) {
        download(blob);
        setStatus(t("story.computerHint." + platform));
        track("story_shared", shared);
      } else if (navigator.canShare?.({ files: [file] })) {
        setStatus("");
        await navigator.share({
          files: [file],
          title: APP_NAME,
          text: t("story.shareText", { session: sessionTitle, result }),
          // Lien cliquable sous l'image (WhatsApp, Messages, Messenger…)
          url: SITE_URL,
        });
        track("story_shared", shared);
      } else {
        download(blob);
        track("story_shared", { ...shared, platform: "download" });
      }
    } catch (error) {
      // AbortError = l'utilisateur a fermé la feuille de partage : rien à signaler
      setStatus(error.name === "AbortError" ? "" : t("story.failed"));
    } finally {
      setBusy(false);
    }
  }

  // Copie le sticker dans le presse-papier (puis « Coller » dans la Story).
  // Le ClipboardItem est créé tout de suite (Safari l'exige pendant le clic),
  // avec l'image en promesse.
  async function copySticker() {
    setBusy(true);
    setStatus(t("story.working"));
    try {
      const item = new ClipboardItem({
        "image/png": makeStickerBlob(stickerRef.current),
      });
      await navigator.clipboard.write([item]);
      setStatus(t("story.copied"));
      track("story_shared", { platform: "copy", template });
      setBusy(false);
    } catch {
      // Presse-papier d'images indisponible : on passe par le partage
      setBusy(false);
      await share();
    }
  }

  return (
    <Modal
      open
      onClose={onClose}
      titleId="story-modal-title"
      title={t("story.title")}
    >
      <div className="story-share">
        {/* Choix du modèle */}
        <div
          className="sticker-template-selector"
          role="group"
          aria-label={t("story.templatesLabel")}
        >
          {TEMPLATES.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={template === id}
              onClick={() => setTemplate(id)}
            >
              {t("story.templates." + id)}
            </button>
          ))}
        </div>

        {/* Aperçu sur damier : les cases montrent les zones transparentes */}
        <div
          className="sticker-preview-stage"
          role="img"
          aria-label={t("story.previewLabel", {
            template: t("story.templates." + template),
          })}
        >
          <div
            ref={stickerRef}
            className={"sticker-export-node tpl-" + template}
            aria-hidden="true"
          >
            {/* ----- Modèle 1 : compact ----- */}
            {template === "compact" && (
              <div className="stk-card stk-compact">
                <AppHeader />
                <div className="stk-compact-head">
                  <HunterEmblem
                    id={isAdmin ? "admin" : emblemId}
                    className="stk-emblem"
                  />
                  <div className="stk-compact-titles">
                    <span className="stk-gold-heading">{sessionTitle}</span>
                    <span className="stk-sub-badge">
                      {hunterTitle} {"★".repeat(stars)}
                    </span>
                  </div>
                  {session.hasPr && (
                    <span className="stk-pr-pill">{t("story.pr")}</span>
                  )}
                </div>
                {session.isHybrid ? (
                  <>
                    <span className="stk-hybrid-tag">{t("story.hybrid")}</span>
                    {hybridBlock}
                    <p className="stk-hybrid-foot">
                      {t("story.aura")} {stats.aura}% · {rpeText}
                    </p>
                  </>
                ) : (
                  <div className="stk-stats">
                    {highlightBlocks}
                    <div>
                      <strong>{stats.aura}%</strong>
                      <span>{t("story.aura")}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ----- Modèle 2 : carte Licence ----- */}
            {template === "license" && (
              <div className="stk-card stk-license">
                <AppHeader />
                <div className="stk-lic-top">
                  <HunterEmblem
                    id={isAdmin ? "admin" : emblemId}
                    className="stk-emblem"
                  />
                  <div className="stk-compact-titles">
                    <span className="stk-lic-name">{fullName}</span>
                    <span className="stk-lic-rank">
                      {hunterTitle} {"★".repeat(stars)}
                    </span>
                  </div>
                  {session.hasPr && (
                    <span className="stk-pr-pill">{t("story.pr")}</span>
                  )}
                </div>
                <div className="stk-lic-session">
                  {sessionTitle}
                  {session.isHybrid && (
                    <span className="stk-hybrid-tag is-inline">
                      {t("story.hybrid")}
                    </span>
                  )}
                </div>
                {session.isHybrid ? (
                  hybridBlock
                ) : (
                  <div className="stk-stats">
                    {highlightBlocks}
                    <div>
                      <strong>{rpeText}</strong>
                      <span>{t("story.intensity")}</span>
                    </div>
                  </div>
                )}
                {session.isHybrid ? (
                  // Hybride : la musculation, puis la course, chacune avec son titre
                  <>
                    <p className="stk-lic-section">
                      🏋️ {getDiscipline(profile).label}
                    </p>
                    <ul className="stk-lic-exlist">
                      {session.lifts.map(exerciseRow)}
                    </ul>
                    <p className="stk-lic-section is-run">
                      🏃 {t("story.run")}
                    </p>
                    <ul className="stk-lic-exlist">
                      {session.runs.map(exerciseRow)}
                    </ul>
                  </>
                ) : (
                  <ul className="stk-lic-exlist">
                    {session.exercises.map(exerciseRow)}
                  </ul>
                )}
                {session.moreExercises > 0 && (
                  <p className="stk-more">
                    {t("story.more", { n: session.moreExercises })}
                  </p>
                )}
              </div>
            )}

            {/* ----- Modèle 3 : jauge d'Aura Nen ----- */}
            {template === "aura" && (
              <div className="stk-card stk-aura">
                <AppHeader />
                <HunterEmblem
                  id={isAdmin ? "admin" : emblemId}
                  className="stk-emblem stk-emblem-big"
                />
                <span className="stk-aura-score">{stats.aura}%</span>
                <span className="stk-aura-label">
                  {t("story.auraLevel", { rank: stats.rank })}
                </span>
                <div className="stk-aura-principles">
                  {PRINCIPLES.map((id) => (
                    <span key={id}>
                      {t("stats.principleNames." + id).toUpperCase()}{" "}
                      {stats.principles[id]}%
                    </span>
                  ))}
                </div>
                {session.isHybrid ? (
                  hybridBlock
                ) : (
                  <span className="stk-aura-summary">
                    {session.sets > 0
                      ? t("story.summary", { result, n: session.sets })
                      : result}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <p className="story-status" role="status">
          {status}
        </p>

        {/* Réseaux sociaux : ouvrent la feuille de partage du téléphone */}
        <div className="story-social-bar">
          {PLATFORMS.map((platform) => (
            <button
              key={platform}
              type="button"
              className={"social-share-btn " + platform}
              onClick={() => share(platform)}
              disabled={busy}
            >
              {t("story.platforms." + platform)}
            </button>
          ))}
        </div>

        <div className="story-bottom-actions">
          <button
            type="button"
            className="story-btn-copy"
            onClick={copySticker}
            disabled={busy}
          >
            {t("story.copy")}
          </button>
          <button type="button" className="story-btn-close" onClick={onClose}>
            {t("story.close")}
          </button>
        </div>
      </div>
    </Modal>
  );
}
