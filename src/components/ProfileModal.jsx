import { useEffect, useRef, useState } from "react";
import Modal from "./Modal.jsx";
import PhotoCropper from "./PhotoCropper.jsx";
import ReferenceLadder from "./ReferenceLadder.jsx";
import SpecialtyEmblem from "./SpecialtyEmblem.jsx";
import { DISCIPLINES } from "../config.js";
import { formatRecord, isDecimal, toNumber } from "../utils/format.js";
import { getReference, SEXES } from "../utils/references.js";
import { REFERENCE_SOURCES } from "../data/liftReferences.js";
import { cropPicture, loadImage } from "../utils/photo.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Formulaire « Edit profile ». Le brouillon (draft) n'est enregistré qu'au clic sur Save.
export default function ProfileModal({ open, profile, onClose, onSave }) {
  const { t } = useTranslation();
  return (
    <Modal
      open={open}
      onClose={onClose}
      titleId="modal-title"
      title={t("profileModal.title")}
    >
      {/* key : on repart d'un brouillon neuf à chaque ouverture */}
      {open && (
        <ProfileForm key={String(open)} profile={profile} onSave={onSave} />
      )}
    </Modal>
  );
}

// Bouton « i » à côté du choix du sexe : ouvre une bulle d'explication avec les sources.
// Ouverture au clic (pas au survol) pour marcher au doigt sur téléphone.
function ReferenceInfo() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  // Fermeture avec Échap ou en touchant ailleurs
  useEffect(() => {
    if (!open) {
      return undefined;
    }
    function closeOnKey(event) {
      if (event.key === "Escape") {
        event.stopPropagation(); // ne ferme pas la modale entière
        setOpen(false);
      }
    }
    function closeOutside(event) {
      if (box.current && !box.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", closeOnKey, true);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnKey, true);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  return (
    <span className="info-tip" ref={box}>
      <button
        type="button"
        className="info-tip-button"
        aria-expanded={open}
        aria-controls="sex-info"
        aria-label={t("profileModal.sexInfo.button")}
        onClick={() => setOpen((current) => !current)}
      >
        i
      </button>
      {open && (
        <span id="sex-info" className="info-tip-bubble" role="note">
          <span className="info-tip-title">
            {t("profileModal.sexInfo.title")}
          </span>
          <span className="info-tip-text">{t("profileModal.sexInfo.why")}</span>
          <span className="info-tip-text">{t("profileModal.sexInfo.how")}</span>
          <span className="info-tip-text">
            {t("profileModal.sexInfo.levels")}
          </span>
          <span className="info-tip-title">
            {t("profileModal.sexInfo.sources")}
          </span>
          <a
            href={REFERENCE_SOURCES.streetlifting}
            target="_blank"
            rel="noreferrer"
          >
            {t("profileModal.sexInfo.streetlifting")}
          </a>
          <a
            href={REFERENCE_SOURCES.powerlifting}
            target="_blank"
            rel="noreferrer"
          >
            {t("profileModal.sexInfo.powerlifting")}
          </a>
          <span className="info-tip-text">
            {t("profileModal.sexInfo.bodybuilding")}
          </span>
        </span>
      )}
    </span>
  );
}

function ProfileForm({ profile, onSave }) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(() => ({
    ...profile,
    records: { ...profile.records },
  }));
  const [error, setError] = useState("");
  // Photo affichée dans le cadre : la photo enregistrée, ou celle qu'on vient de choisir
  // (isNew). Le recadrage n'est fait qu'à l'enregistrement, à l'endroit choisi.
  const [photoSource, setPhotoSource] = useState(() =>
    profile.photo ? { src: profile.photo, isNew: false } : null,
  );
  const crop = useRef(null); // { area: { x, y, side }, isDefault }
  const [saving, setSaving] = useState(false);

  // Une photo choisie est lue depuis une « URL d'objet » : on la libère quand on change
  // de photo ou qu'on ferme la fenêtre
  useEffect(() => {
    return () => {
      if (photoSource?.isNew) {
        URL.revokeObjectURL(photoSource.src);
      }
    };
  }, [photoSource]);

  const discipline = DISCIPLINES[draft.discipline];
  // Sans sexe ou sans poids, pas de catégorie : pas de références à montrer
  const missingProfile =
    !SEXES.includes(draft.sex) || toNumber(draft.weight) <= 0;
  const referenceClass =
    discipline?.movements
      .map((movement) => getReference(draft, movement.id)?.weightClass)
      .find(Boolean) ?? null;
  const hasWeighted = discipline?.movements.some(
    (movement) => movement.weighted,
  );

  // Met à jour un champ du brouillon
  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  // PR d'un mouvement (kind = "records")
  function updateMovement(kind, movementId, value) {
    setDraft((current) => ({
      ...current,
      [kind]: { ...current[kind], [movementId]: value },
    }));
  }

  async function handlePicture(event) {
    const picture = event.target.files[0];
    setError("");
    if (!picture) {
      return;
    }
    // Sur téléphone, la galerie envoie parfois une photo sans type, ou en HEIC / WebP :
    // on refuse seulement ce qui n'est clairement pas une image, et on laisse le
    // navigateur essayer de la lire.
    if (picture.type && !picture.type.startsWith("image/")) {
      setError(t("profileModal.wrongFile"));
      event.target.value = "";
      return;
    }
    const src = URL.createObjectURL(picture);
    try {
      await loadImage(src); // vérifie que le navigateur sait lire la photo
      crop.current = null;
      setPhotoSource({ src, isNew: true });
    } catch (pictureError) {
      console.error(pictureError);
      URL.revokeObjectURL(src);
      setError(t("profileModal.photoFormat"));
    }
    // Permet de rechoisir le même fichier
    event.target.value = "";
  }

  function removePicture() {
    crop.current = null;
    setPhotoSource(null);
  }

  // Photo à enregistrer : on découpe le carré choisi dans le cadre. Une photo déjà
  // enregistrée qu'on n'a ni déplacée ni zoomée est gardée telle quelle.
  async function getFinalPhoto() {
    if (!photoSource) {
      return "";
    }
    if (!photoSource.isNew && (!crop.current || crop.current.isDefault)) {
      return photoSource.src;
    }
    const image = await loadImage(photoSource.src);
    const area = crop.current?.area ?? {
      x: (image.width - Math.min(image.width, image.height)) / 2,
      y: (image.height - Math.min(image.width, image.height)) / 2,
      side: Math.min(image.width, image.height),
    };
    return cropPicture(image, area);
  }

  // Vérifie le formulaire. Renvoie le code d'une erreur (clé profileModal.errors.<code>),
  // ou "" si tout va bien.
  function validate() {
    if (!draft.lastname.trim() || !draft.firstname.trim()) {
      return "names";
    }
    if (!SEXES.includes(draft.sex)) {
      return "sex";
    }
    if (!draft.discipline) {
      return "discipline";
    }
    const numbers = [
      draft.age,
      draft.height,
      draft.weight,
      draft.sessionsGoal,
      draft.distanceGoal,
      draft.repsGoal,
    ];
    if (numbers.some((value) => value !== "" && Number(value) < 0)) {
      return "negative";
    }
    // PR : un nombre, avec un point ou une virgule (37.5 ou 37,5)
    const recordValues = Object.values(draft.records);
    if (
      recordValues.some(
        (value) => String(value ?? "").trim() !== "" && !isDecimal(value),
      )
    ) {
      return "notNumbers";
    }
    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const errorCode = validate();
    if (errorCode) {
      setError(t("profileModal.errors." + errorCode));
      return;
    }
    let photo;
    setSaving(true);
    try {
      photo = await getFinalPhoto();
    } catch (pictureError) {
      console.error(pictureError);
      setError(t("profileModal.photoFormat"));
      setSaving(false);
      return;
    }
    // "17,5" est enregistré "17.5" : même écriture partout (carte, jauges)
    const withDot = (values) =>
      Object.fromEntries(
        Object.entries(values).map(([id, value]) => [
          id,
          String(value ?? "")
            .trim()
            .replace(",", "."),
        ]),
      );
    onSave({
      ...draft,
      photo,
      records: withDot(draft.records),
      lastname: draft.lastname.trim(),
      firstname: draft.firstname.trim(),
      sessionsGoal: toNumber(draft.sessionsGoal) || 5,
      // 0 = pas de course : l'Émission se calcule alors avec l'objectif de reps
      distanceGoal:
        String(draft.distanceGoal ?? "").trim() === ""
          ? 30
          : toNumber(draft.distanceGoal),
      repsGoal: toNumber(draft.repsGoal) || 150,
    });
  }

  return (
    <form id="profile-form" noValidate onSubmit={handleSubmit}>
      <div className="label-input-container">
        {/* key : nouvelle photo = cadre remis à zéro (centrée, sans zoom) */}
        {photoSource && (
          <PhotoCropper
            key={photoSource.src}
            src={photoSource.src}
            onChange={(area, isDefault) => {
              crop.current = { area, isDefault };
            }}
          />
        )}
        {/* Le vrai champ fichier est caché : on touche le bouton (label) pour ouvrir
            la galerie ou l'appareil photo du téléphone */}
        <input
          type="file"
          accept="image/*"
          id="id-picture"
          className="visually-hidden"
          onChange={handlePicture}
        />
        <label htmlFor="id-picture" className="btn-picture">
          <span aria-hidden="true">📷 </span>
          {t(
            photoSource
              ? "profileModal.changePicture"
              : "profileModal.choosePicture",
          )}
        </label>
        {photoSource && (
          <button type="button" className="btn-link" onClick={removePicture}>
            {t("profileModal.removePicture")}
          </button>
        )}
      </div>

      <label htmlFor="lastname">{t("profileModal.lastName")}</label>
      <input
        type="text"
        id="lastname"
        required
        data-autofocus
        value={draft.lastname}
        onChange={(event) => update("lastname", event.target.value)}
      />

      <label htmlFor="firstname">{t("profileModal.firstName")}</label>
      <input
        type="text"
        id="firstname"
        required
        value={draft.firstname}
        onChange={(event) => update("firstname", event.target.value)}
      />

      <label htmlFor="age">{t("profileModal.age")}</label>
      <input
        type="number"
        id="age"
        min="0"
        max="120"
        value={draft.age}
        onChange={(event) => update("age", event.target.value)}
      />

      <label htmlFor="height">{t("profileModal.height")}</label>
      <input
        type="number"
        id="height"
        min="0"
        max="250"
        value={draft.height}
        onChange={(event) => update("height", event.target.value)}
      />

      <label htmlFor="weight">{t("profileModal.weight")}</label>
      <input
        type="number"
        id="weight"
        min="0"
        max="300"
        step="0.1"
        value={draft.weight}
        onChange={(event) => update("weight", event.target.value)}
      />

      {/* Sexe : choisit les classements mondiaux (hommes ou femmes) qui servent de
          référence aux PR. L'info-bulle explique pourquoi et donne les sources. */}
      <fieldset className="sex-choice">
        <legend>
          {t("profileModal.sex")}
          <ReferenceInfo />
        </legend>
        <div className="sex-options">
          {SEXES.map((sex) => (
            <label key={sex} className="sex-option">
              <input
                type="radio"
                name="sex"
                value={sex}
                required
                checked={draft.sex === sex}
                onChange={() => update("sex", sex)}
              />
              <span>{t("profileModal.sexes." + sex)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Choix de la discipline : une carte par discipline, avec son emblème
          (une liste déroulante <select> ne peut pas afficher d'image) */}
      <fieldset className="discipline-choice">
        <legend>{t("profileModal.sport")}</legend>
        <div className="discipline-options">
          {Object.entries(DISCIPLINES).map(([id, item]) => (
            <label key={id} className="discipline-option">
              <input
                type="radio"
                name="discipline"
                value={id}
                required
                checked={draft.discipline === id}
                onChange={() => update("discipline", id)}
              />
              <SpecialtyEmblem discipline={id} size={40} />
              <span className="discipline-option-name">{item.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="records-fieldset">
        <legend>{t("profileModal.recordsLegend")}</legend>
        <p className="form-hint">
          {t(
            !discipline
              ? "profileModal.hintNoDiscipline"
              : hasWeighted
                ? "profileModal.hintWeighted"
                : "profileModal.hintBest",
          )}
        </p>
        {referenceClass && (
          <p className="form-hint reference-class">
            {t("profileModal.referenceClass", {
              sex: t("profileModal.sexesPlural." + draft.sex),
              weightClass: referenceClass,
            })}
          </p>
        )}
        {discipline?.movements.map((movement) => {
          const movementName = t("movements." + movement.id);
          const reference = getReference(draft, movement.id);
          return (
            <div className="record-row" key={movement.id}>
              <label htmlFor={"pr-" + movement.id} className="record-name">
                {movementName}
              </label>
              <div className="record-input">
                <span className="record-label" aria-hidden="true">
                  {t("profileModal.pr")}
                </span>
                {/* Champ texte + clavier numérique : accepte la virgule (37,5), ce que
                    refuse un champ "number" dans une page en anglais */}
                <input
                  type="text"
                  inputMode="decimal"
                  id={"pr-" + movement.id}
                  aria-label={t("profileModal.prAria", {
                    movement: movementName,
                  })}
                  value={draft.records[movement.id] ?? ""}
                  onChange={(event) =>
                    updateMovement("records", movement.id, event.target.value)
                  }
                />
              </div>
              {/* Références en lecture seule : la charge à atteindre pour chaque rang,
                  selon le sexe et le poids. Le rang atteint par le PR est mis en avant. */}
              {reference ? (
                <ReferenceLadder
                  movement={movement}
                  movementName={movementName}
                  record={draft.records[movement.id]}
                  reference={reference}
                />
              ) : (
                <p className="reference-missing">
                  {missingProfile
                    ? t("profileModal.referenceMissing")
                    : t("profileModal.fixedGoal", {
                        goal: formatRecord(movement, movement.goal),
                      })}
                </p>
              )}
            </div>
          );
        })}
      </fieldset>

      <label htmlFor="sessions-goal">{t("profileModal.sessionsGoal")}</label>
      <input
        type="number"
        id="sessions-goal"
        min="1"
        max="14"
        step="1"
        value={draft.sessionsGoal}
        onChange={(event) => update("sessionsGoal", event.target.value)}
      />

      <label htmlFor="distance-goal">{t("profileModal.distanceGoal")}</label>
      <input
        type="number"
        id="distance-goal"
        min="0"
        step="0.5"
        value={draft.distanceGoal}
        onChange={(event) => update("distanceGoal", event.target.value)}
      />

      <label htmlFor="reps-goal">{t("profileModal.repsGoal")}</label>
      <input
        type="number"
        id="reps-goal"
        min="1"
        step="10"
        value={draft.repsGoal ?? ""}
        onChange={(event) => update("repsGoal", event.target.value)}
      />

      <p className="form-error" role="alert">
        {error}
      </p>

      {/* Désactivé pendant le recadrage de la photo (évite un double enregistrement) */}
      <button type="submit" disabled={saving}>
        {t("profileModal.save")}
      </button>
    </form>
  );
}
