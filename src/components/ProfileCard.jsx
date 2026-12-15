import HunterEmblem from "./HunterEmblem.jsx";
import HunterRankAndTitle, {
  shownEmblemId,
  useSecretTaps,
} from "./HunterRankAndTitle.jsx";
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
  isAdmin,
  onSecretGesture,
}) {
  const { t } = useTranslation();
  const discipline = getDiscipline(profile);
  // Rang (E à S) calculé à partir du niveau d'aura, étoiles et spécialité
  const { rank, title } = stats;
  const pseudo = String(profile.pseudo ?? "").trim();
  // 7 touches rapides sur l'emblème de la photo : geste secret
  const handleEmblemTap = useSecretTaps(onSecretGesture);

  const infos = [
    ["pseudo", pseudo],
    ["age", profile.age ? t("units.years", { n: Number(profile.age) }) : ""],
    ["height", profile.height ? profile.height + " cm" : ""],
    ["weight", profile.weight ? profile.weight + " kg" : ""],
    [
      "discipline",
      // Emblème de la discipline à côté de son nom
      <span key="discipline" className="card-discipline">
        <SpecialtyEmblem discipline={title.specialty} size={20} />
        {discipline.label}
      </span>,
    ],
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

      {/* Colonne de gauche : photo (emblème du niveau en bas à droite), puis titre */}
      <div className="card-side card-side-stacked">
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
          {/* Emblème du niveau (rang E à S ou celui choisi), en bas à droite.
              Décoratif : le rang est écrit pour les lecteurs d'écran dessous. */}
          <HunterEmblem
            id={shownEmblemId(emblemId, isAdmin)}
            className="hunter-rank-emblem card-photo-emblem"
            onClick={handleEmblemTap}
          />
        </div>

        {/* Seulement le titre (et ses étoiles), sous la photo, sans cadre */}
        <HunterRankAndTitle
          rank={rank}
          emblem={emblemId}
          title={t(getTitleKey(titleId, profile.sex))}
          stars={title.stars}
          force={stats.force}
          isAdmin={isAdmin}
          onSecretGesture={onSecretGesture}
          sex={profile.sex}
          showEmblem={false}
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

      {/* Bio : seulement si l'utilisateur en a écrit une */}
      {profile.bio?.trim() && (
        <p className="card-bio">
          <span className="visually-hidden">{t("profileCard.bio")} : </span>
          {profile.bio.trim()}
        </p>
      )}

      <h3>{t("profileCard.records")}</h3>
      <dl className="card-pr">
        {discipline.movements.map((movement) => (
          <div key={movement.id}>
            <dt>{t("movements." + movement.id)}</dt>
            <dd>{formatRecord(movement, profile.records[movement.id])}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
