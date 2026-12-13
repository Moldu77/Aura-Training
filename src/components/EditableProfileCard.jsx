import { useState } from "react";
import HunterRankAndTitle from "./HunterRankAndTitle.jsx";
import SpecialtyEmblem from "./SpecialtyEmblem.jsx";
import { ReferenceInfo } from "./ProfileModal.jsx";
import { DISCIPLINES, PSEUDO_MAX_LENGTH } from "../config.js";
import { useTranslation } from "../hooks/useTranslation.js";
import { cropPicture, loadImage } from "../utils/photo.js";
import { getTitleKey } from "../utils/nenCalculator.js";
import { SEXES } from "../utils/references.js";

// Infos simples de la carte : clé du profil, texte (profileCard.<label>), type de clavier
const INFO_FIELDS = [
  {
    key: "pseudo",
    label: "pseudo",
    autoComplete: "nickname",
    maxLength: PSEUDO_MAX_LENGTH,
  },
  { key: "age", label: "age", inputMode: "numeric", unit: "units.yearsShort" },
  { key: "height", label: "height", inputMode: "numeric", unit: "cm" },
  { key: "weight", label: "weight", inputMode: "decimal", unit: "kg" },
];

// Photo choisie : on garde le carré du centre (on pourra la recadrer plus tard
// avec « Modifier le profil » sur le dashboard)
async function centeredPhoto(file) {
  const src = URL.createObjectURL(file);
  try {
    const image = await loadImage(src);
    const side = Math.min(image.width, image.height);
    return cropPicture(image, {
      x: (image.width - side) / 2,
      y: (image.height - side) / 2,
      side,
    });
  } finally {
    URL.revokeObjectURL(src);
  }
}

// Licence de Traqueur modifiable sur place (4e étape du guide de bienvenue) :
// même mise en page que ProfileCard, mais chaque valeur est un champ qu'on remplit
// en le touchant. draft = brouillon du profil, onChange(champ, valeur).
// stats : stats calculées avec ce brouillon (rang et titre en direct).
export default function EditableProfileCard({ draft, onChange, stats }) {
  const { t } = useTranslation();
  const [photoError, setPhotoError] = useState("");
  const discipline = DISCIPLINES[draft.discipline];

  async function handlePicture(event) {
    const file = event.target.files[0];
    event.target.value = ""; // permet de rechoisir la même photo
    setPhotoError("");
    if (!file) {
      return;
    }
    if (file.type && !file.type.startsWith("image/")) {
      setPhotoError(t("profileModal.wrongFile"));
      return;
    }
    try {
      onChange("photo", await centeredPhoto(file));
    } catch (error) {
      console.error(error);
      setPhotoError(t("profileModal.photoFormat"));
    }
  }

  function updateRecord(movementId, value) {
    onChange("records", { ...draft.records, [movementId]: value });
  }

  return (
    <article
      className={
        "card-presentation card-editable" + (draft.photo ? " has-photo" : "")
      }
      aria-labelledby="editable-card-title"
    >
      <h4 id="editable-card-title" className="visually-hidden">
        {t("profileCard.title")}
      </h4>

      <div className="card-side">
        <div className="card-photo-column">
          {/* Toute la zone de la photo est un bouton : elle ouvre la galerie ou
            l'appareil photo du téléphone */}
          <input
            type="file"
            accept="image/*"
            id="card-picture"
            className="visually-hidden"
            onChange={handlePicture}
          />
          <label htmlFor="card-picture" className="card-photo card-photo-input">
            {draft.photo && (
              <img src={draft.photo} alt="" className="personal-picture" />
            )}
            <span className="card-photo-call">
              <span aria-hidden="true">📷</span>
              {t(
                draft.photo
                  ? "profileModal.changePicture"
                  : "profileModal.choosePicture",
              )}
            </span>
            {discipline && (
              <span className="card-badge" aria-hidden="true">
                <SpecialtyEmblem discipline={draft.discipline} size="100%" />
              </span>
            )}
          </label>
          {draft.photo && (
            <button
              type="button"
              className="btn-link card-photo-remove"
              onClick={() => onChange("photo", "")}
            >
              {t("profileModal.removePicture")}
            </button>
          )}
          {photoError && (
            <p className="card-field-error" role="alert">
              {photoError}
            </p>
          )}
        </div>

        <HunterRankAndTitle
          rank={stats.rank}
          emblem={stats.rank}
          title={t(getTitleKey(stats.title.main, draft.sex))}
          stars={stats.title.stars}
          auraLevel={stats.aura}
          sex={draft.sex}
        />
      </div>

      <div className="card-infos">
        {INFO_FIELDS.map((field) => (
          <div key={field.key} className="card-field">
            <label htmlFor={"card-" + field.key}>
              {t("profileCard." + field.label)}
            </label>
            <span className="card-input-wrap">
              <input
                id={"card-" + field.key}
                className="card-input"
                type="text"
                inputMode={field.inputMode}
                autoComplete={field.autoComplete ?? "off"}
                maxLength={field.maxLength}
                placeholder="—"
                value={draft[field.key] ?? ""}
                onChange={(event) => onChange(field.key, event.target.value)}
              />
              {field.unit && (
                <span className="card-input-unit" aria-hidden="true">
                  {field.unit.startsWith("units.") ? t(field.unit) : field.unit}
                </span>
              )}
            </span>
          </div>
        ))}

        {/* Sexe : choisit les classements de référence des PR (bouton ⓘ) */}
        <fieldset className="card-field card-field-wide card-choice sex-choice">
          <legend>
            {t("profileModal.sex")}
            <ReferenceInfo />
          </legend>
          <div className="card-pills">
            {SEXES.map((sex) => (
              <label key={sex} className="card-pill">
                <input
                  type="radio"
                  name="card-sex"
                  value={sex}
                  checked={draft.sex === sex}
                  onChange={() => onChange("sex", sex)}
                />
                <span>{t("profileModal.sexes." + sex)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Discipline : un emblème par discipline */}
        <fieldset className="card-field card-field-wide card-choice">
          <legend>{t("profileCard.discipline")}</legend>
          <div className="card-pills">
            {Object.entries(DISCIPLINES).map(([id, item]) => (
              <label key={id} className="card-pill card-pill-discipline">
                <input
                  type="radio"
                  name="card-discipline"
                  value={id}
                  checked={draft.discipline === id}
                  onChange={() => onChange("discipline", id)}
                />
                <SpecialtyEmblem discipline={id} size={26} />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <h3>{t("profileCard.records")}</h3>
      {discipline ? (
        <div className="card-pr">
          {discipline.movements.map((movement) => (
            <div key={movement.id} className="card-field">
              <label htmlFor={"card-pr-" + movement.id}>
                {t("movements." + movement.id)}
              </label>
              <span className="card-input-wrap">
                <input
                  id={"card-pr-" + movement.id}
                  className="card-input"
                  type="text"
                  inputMode="decimal"
                  placeholder={movement.weighted ? "+0" : "0"}
                  value={draft.records[movement.id] ?? ""}
                  onChange={(event) =>
                    updateRecord(movement.id, event.target.value)
                  }
                />
                <span className="card-input-unit" aria-hidden="true">
                  kg
                </span>
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="card-pr-empty">{t("welcome.card.chooseDiscipline")}</p>
      )}
    </article>
  );
}
