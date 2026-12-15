import { useState } from "react";
import { useTranslation } from "../hooks/useTranslation.js";
import { completeEmail, suggestEmailFix } from "../utils/email.js";

// Champ email « intelligent » :
// - pendant la saisie, après le @, le navigateur propose les domaines courants
//   (liste <datalist> : « gon@gm » → gon@gmail.com) ;
// - en quittant le champ, une faute de frappe probable est signalée
//   (« Tu voulais dire gon@gmail.com ? ») : un toucher corrige.
// Le gestionnaire du téléphone (autoComplete="email") propose aussi ses adresses.
export default function EmailField({
  id,
  label,
  value,
  onChange,
  describedBy,
  invalid,
}) {
  const { t } = useTranslation();
  // On attend que l'utilisateur ait quitté le champ pour signaler une faute :
  // pas d'alerte pendant qu'il tape
  const [left, setLeft] = useState(false);
  const fix = left ? suggestEmailFix(value) : null;
  const listId = id + "-domains";
  const fixId = id + "-fix";
  // « Tu voulais dire {email} ? » : le texte autour de l'email cliquable
  const [before, after = ""] = t("account.didYouMean").split("{email}");

  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        list={listId}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setLeft(false);
        }}
        onBlur={() => setLeft(true)}
        aria-invalid={invalid ? "true" : undefined}
        aria-describedby={
          [fix ? fixId : null, describedBy].filter(Boolean).join(" ") ||
          undefined
        }
        required
      />
      <datalist id={listId}>
        {completeEmail(value).map((suggestion) => (
          <option key={suggestion} value={suggestion} />
        ))}
      </datalist>

      {fix && (
        <p id={fixId} className="email-fix" role="status">
          {before}
          <button
            type="button"
            className="email-fix-button"
            onClick={() => {
              onChange(fix);
              setLeft(false);
            }}
          >
            {fix}
          </button>
          {after}
        </p>
      )}
    </div>
  );
}
