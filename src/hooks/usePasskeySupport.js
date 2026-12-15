import { useEffect, useState } from "react";
import { canUsePasskey } from "../utils/passkey.js";

// Vrai si l'appareil peut utiliser Face ID / l'empreinte / Windows Hello.
// La vérification du navigateur prend un instant : false en attendant.
export function usePasskeySupport() {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    let active = true;
    canUsePasskey().then((result) => active && setSupported(result));
    return () => {
      active = false;
    };
  }, []);

  return supported;
}
