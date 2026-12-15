import HunterRankAndTitle from "./HunterRankAndTitle.jsx";
import SpecialtyEmblem from "./SpecialtyEmblem.jsx";
import { formatRecord, getDiscipline } from "../utils/format.js";
import { useTranslation } from "../hooks/useTranslation.js";
import { getTitleKey } from "../utils/nenCalculator.js";

// Carte de profil façon « licence de Hunter » : photo, badge, rang, titre, infos et records
// titleId = titre affiché (celui choisi dans « Titres et défis », ou le titre actuel)
export default function ProfileCard({
  profile,
  stats,
  titleId,
  emblemId,
  onEdit,
  onOpenTitles,
  isAdmin,
  onSecretGesture,
}) {
  const { t } = useTranslation();
  const discipline = getDiscipline(profile);
  // Rang (E à S) calculé à partir du niveau d'aura, étoiles et spécialité
  const { rank, title } = stats;
  const pseudo = String(profile.pseudo ?? "").trim();

  const infos = [
    ["pseudo", pseudo],
    ["age", profile.age ? t("units.years", { n: Number(profile.age) }) : ""],
    ["height", profile.height ? profile.height + " cm" : ""],
    ["weight", profile.weight ? profile.weight + " kg" : ""],
    ["discipline", discipline.label],
  ];

  return (
    <article
      id="profile"
      // card-compact : version plus serrée sur téléphone (voir styles.css)
      className={
        "card-presentation card-compact" + (profile.photo ? " has-photo" : "")
      }
      aria-labelledby="card-title"
    >
      <h2 id="card-title" className="visually-hidden">
        {t("profileCard.title")}
      </h2>

      {/* Colonne de gauche : photo + rang du Hunter juste en dessous */}
      <div className="card-side">
        <div className="card-photo">
          {profile.photo && (
            <img
              src={profile.photo}
              alt={
                pseudo
                  ? t("profileCard.photoOf", { name: pseudo })
                  : t("profileCard.photo")
              }
              className="personal-picture"
            />
          )}
          <span className="card-photo-placeholder" aria-hidden="true">
            ?
          </span>
          {/* Emblème de la spécialité sportive, en bas à droite de la photo */}
          <span
            className="card-badge"
            role="img"
            aria-label={t("profileCard.badge", { name: discipline.label })}
          >
            <SpecialtyEmblem discipline={title.specialty} size="100%" />
          </span>
        </div>

        {/* Rang de E à S (emblème) + titre, étoiles et niveau d'aura */}
        <HunterRankAndTitle
          rank={rank}
          emblem={emblemId}
          title={t(getTitleKey(titleId, profile.sex))}
          stars={title.stars}
          auraLevel={stats.aura}
          isAdmin={isAdmin}
          onSecretGesture={onSecretGesture}
          sex={profile.sex}
        />
      </div>

      <dl className="card-infos">
        {infos.map(([key, value]) => (
          <div key={key} className={"card-info-" + key}>
            <dt>{t("profileCard." + key)}</dt>
            <dd>{value || "—"}</dd>
          </div>
        ))}
      </dl>

      <h3>{t("profileCard.records")}</h3>
      <dl className="card-pr">
        {discipline.movements.map((movement) => (
          <div key={movement.id}>
            <dt>{t("movements." + movement.id)}</dt>
            <dd>{formatRecord(movement, profile.records[movement.id])}</dd>
          </div>
        ))}
      </dl>

      <div className="card-actions">
        <button
          type="button"
          className="btn-edit-profile"
          aria-haspopup="dialog"
          onClick={onEdit}
        >
          {t("profileCard.edit")}
        </button>
        <button
          type="button"
          className="btn-titles"
          aria-haspopup="dialog"
          onClick={onOpenTitles}
        >
          <span aria-hidden="true">🏆 </span>
          {t("profileCard.titles")}
        </button>
      </div>
    </article>
  );
}
