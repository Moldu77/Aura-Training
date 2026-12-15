import { useState } from "react";
import { errorCode } from "../utils/api.js";

// État d'un envoi au serveur (formulaire de connexion…) :
// busy = en cours, slow = le serveur se réveille, error = code d'erreur ("" si aucune).
// run(action) lance action({ onSlow }) et renvoie son résultat, ou null si erreur.
export function useApiAction() {
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState(false);
  const [error, setError] = useState("");

  async function run(action) {
    setBusy(true);
    setSlow(false);
    setError("");
    try {
      return await action({ onSlow: () => setSlow(true) });
    } catch (caught) {
      setError(errorCode(caught));
      return null;
    } finally {
      setBusy(false);
      setSlow(false);
    }
  }

  return { busy, slow, error, setError, run };
}
