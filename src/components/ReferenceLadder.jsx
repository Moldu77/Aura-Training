import { useTranslation } from "../hooks/useTranslation.js";
import { toNumber } from "../utils/format.js";
import { getReachedLevel } from "../utils/references.js";

// Rangs dans l'ordre des seuils de référence (du plus fort au plus faible)
const RANK_LETTERS = ["S", "A", "B", "C", "D"];

// Charge avec son signe pour un mouvement lesté : "+37.5 kg" ou "255 kg"
function formatLoad(movement, value) {
  return (movement.weighted ? "+" : "") + roundKg(value) + " kg";
}

// 17.499999 -> "17.5"
function roundKg(value) {
  return String(Math.round(value * 100) / 100);
}

// Frise d'un mouvement (lecture seule) : le rang actuel à gauche, le rang de référence
// le plus proche (le suivant) à droite, et le PR placé entre les deux. En dessous, le
// nombre de kg qui manquent pour passer au rang suivant.
export default function ReferenceLadder({
  movement,
  movementName,
  record,
  reference,
}) {
  const { t } = useTranslation();
  const { levels } = reference;
  const value = toNumber(record);
  const hasRecord = String(record ?? "").trim() !== "" && value > 0;
  const reached = hasRecord ? getReachedLevel(record, levels) : -1;
  const isTop = reached === 0;

  // Les deux bouts de la frise. Rang E : de 0 kg au seuil D. Rang S : de A à S.
  let from;
  let to;
  if (isTop) {
    from = { rank: "A", load: levels[1] };
    to = { rank: "S", load: levels[0] };
  } else if (reached === -1) {
    from = { rank: "E", load: 0 };
    to = { rank: "D", load: levels[4] };
  } else {
    from = { rank: RANK_LETTERS[reached], load: levels[reached] };
    to = { rank: RANK_LETTERS[reached - 1], load: levels[reached - 1] };
  }
  const currentRank = isTop ? "S" : from.rank;

  // Position du PR sur la frise, de 0 à 100 %
  const span = to.load - from.load;
  const progress = !hasRecord
    ? 0
    : isTop
      ? 100
      : Math.round(
          Math.min(1, Math.max(0, (value - from.load) / (span || 1))) * 100,
        );

  let status;
  if (!hasRecord) {
    status = t("profileModal.ladder.noPr");
  } else if (isTop) {
    status = t("profileModal.ladder.top");
  } else {
    status = t("profileModal.ladder.next", {
      rank: currentRank,
      next: to.rank,
      value: formatLoad(movement, to.load),
      diff: roundKg(to.load - value) + " kg",
    });
  }

  return (
    <div className={"reference-ladder rank-" + currentRank.toLowerCase()}>
      <div className="reference-frieze" aria-hidden="true">
        <span
          className={
            "frieze-node frieze-from rank-" +
            from.rank.toLowerCase() +
            (isTop ? " is-passed" : " is-current")
          }
        >
          <span className="frieze-medal">{from.rank}</span>
          <span className="frieze-load">
            {from.load > 0 ? formatLoad(movement, from.load) : "0 kg"}
          </span>
        </span>

        <span className="frieze-line">
          <span className="frieze-fill" style={{ width: progress + "%" }} />
          {hasRecord && (
            <span className="frieze-marker" style={{ left: progress + "%" }}>
              <span className="frieze-marker-label">
                {t("profileModal.ladder.you", {
                  value: formatLoad(movement, value),
                })}
              </span>
            </span>
          )}
        </span>

        <span
          className={
            "frieze-node frieze-to rank-" +
            to.rank.toLowerCase() +
            (isTop ? " is-current" : " is-next")
          }
        >
          <span className="frieze-medal">{to.rank}</span>
          <span className="frieze-load">{formatLoad(movement, to.load)}</span>
        </span>
      </div>

      {/* Pour les lecteurs d'écran : la frise est décrite par la jauge et le texte */}
      <div
        className="visually-hidden"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        aria-label={t("profileModal.ladder.gauge", { movement: movementName })}
        aria-valuetext={status}
      />
      <p className="reference-status">
        <span className="reference-status-rank" aria-hidden="true">
          {hasRecord ? currentRank : "?"}
        </span>
        <span>{status}</span>
      </p>
    </div>
  );
}
