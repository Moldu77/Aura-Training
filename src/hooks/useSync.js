import { useCallback, useEffect, useRef, useState } from "react";
import { STORAGE_KEYS } from "../config.js";
import {
  fetchSyncData,
  fetchSyncPhoto,
  putSyncPhoto,
  putSyncSection,
} from "../utils/api.js";
import {
  createSyncState,
  decideSection,
  hashData,
  hashText,
  isRemoteEmpty,
  mergeHunter,
  PHOTO,
  repairSyncState,
  SYNC_SECTIONS,
} from "../utils/sync.js";

// Envoi 2 s après la dernière modification (cocher 4 séries = 1 seul envoi)
const PUSH_DELAY_MS = 2000;
// En revenant sur l'app, on récupère les changements des autres appareils,
// au plus une fois toutes les 30 s
const PULL_EVERY_MS = 30_000;
// Réseau coupé ou serveur en erreur : nouvel essai 30 s plus tard
const RETRY_MS = 30_000;

const NAMES = [...SYNC_SECTIONS, PHOTO];
const NETWORK_ERRORS = ["offline", "network", "timeout"];

function loadSyncState() {
  try {
    return repairSyncState(
      JSON.parse(localStorage.getItem(STORAGE_KEYS.syncState)),
    );
  } catch {
    return null;
  }
}

function saveSyncState(state) {
  try {
    localStorage.setItem(STORAGE_KEYS.syncState, JSON.stringify(state));
  } catch {
    // Stockage plein : la synchro continue, l'état sera réécrit plus tard
  }
}

/* Synchronisation des données de cet appareil avec le compte connecté.

   Paramètres :
   - account : { token, user } ou null (pas connecté : rien ne se passe)
   - sections : { profile, planning, hunter, settings }, chacune
       { data, apply, normalize }
       data  = ce qui est envoyé au serveur (même objet tant que rien ne change)
       apply(data) = remplace les données de l'app par celles du serveur
       normalize(data) (facultatif) = les données telles que l'app les garde
         (ordre, valeurs réparées). Les empreintes sont calculées dessus : sans
         ça, des données remises en ordre par l'app paraîtraient « modifiées »
         et seraient renvoyées sans fin.
   - photo : { data, apply } (data URL, "" = pas de photo)
   - paused : vrai pendant le guide de bienvenue (données d'exemple : rien à envoyer)
   - onUnauthorized() : session expirée (ou mot de passe changé ailleurs)
   - onRemoteAdopted() : les données du compte ont été reprises sur un appareil neuf

   Renvoie { status, lastSyncedAt, choice, chooseLocal, chooseRemote, syncNow }
   - status : "idle" | "syncing" | "synced" | "offline" | "error" | "choice"
   - choice : données du compte quand cet appareil en a aussi (il faut choisir) */
export function useSync({
  account,
  sections,
  photo,
  paused,
  onUnauthorized,
  onRemoteAdopted,
}) {
  const token = account?.token ?? null;
  const userId = account?.user?.id ?? null;

  // État de synchro (versions, empreintes, envois en attente) : dans une ref,
  // enregistré à la main dans le localStorage (pas besoin de réafficher l'app)
  const stateRef = useRef(loadSyncState());
  const [status, setStatus] = useState("idle");
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [choice, setChoice] = useState(null);

  // Dernières valeurs reçues, lues par les fonctions lancées plus tard (minuteurs)
  const latest = useRef({});
  latest.current = {
    sections,
    photo,
    token,
    userId,
    paused,
    onUnauthorized,
    onRemoteAdopted,
  };

  const busy = useRef(false); // une synchro est en cours
  const again = useRef(false); // une autre a été demandée pendant ce temps
  const timer = useRef(null);
  const lastPull = useRef(0);
  // Par section : dernier objet vu et son empreinte (pour repérer les changements)
  const seenData = useRef({});
  const seenHash = useRef({});

  const item = (name) =>
    name === PHOTO ? latest.current.photo : latest.current.sections[name];

  // Empreinte d'une section (la photo est déjà du texte), calculée sur les
  // données telles que l'app les garde : celles du serveur et celles d'ici
  // se comparent alors à l'identique
  function hashOf(name, data) {
    if (name === PHOTO) return hashText(data || "");
    const { normalize } = item(name);
    return hashData(normalize ? normalize(data) : data);
  }

  // Remplace les données de l'app par celles du serveur. L'empreinte est notée
  // d'abord : ce changement ne sera pas pris pour une modification à renvoyer.
  function applyRemote(name, data) {
    const state = stateRef.current;
    const hash = hashOf(name, data);
    state.hashes[name] = hash;
    delete state.pending[name];
    seenHash.current[name] = hash;
    item(name).apply(data);
  }

  // Compare les données de l'app à la dernière synchro : ce qui a changé est
  // noté « à envoyer », avec l'heure de la modification. Renvoie vrai si un
  // envoi est nécessaire.
  function scanLocal() {
    const state = stateRef.current;
    let changed = false;
    for (const name of NAMES) {
      const { data } = item(name);
      if (seenData.current[name] === data) continue;
      seenData.current[name] = data;
      const hash = hashOf(name, data);
      if (hash === seenHash.current[name]) continue;
      const firstLook = seenHash.current[name] === undefined;
      seenHash.current[name] = hash;

      if (hash === state.hashes[name]) {
        // Revenu à la version synchronisée : plus rien à envoyer
        if (state.pending[name] != null) {
          delete state.pending[name];
          changed = true;
        }
      } else if (name === PHOTO && !data && !state.versions[PHOTO]) {
        // Pas de photo ici ni sur le compte : rien à faire
        state.hashes[PHOTO] = hash;
      } else if (!firstLook || state.pending[name] == null) {
        // Au 1er regard (ouverture de l'app), on garde l'heure déjà notée
        state.pending[name] = Date.now();
        changed = true;
      }
    }
    if (changed) saveSyncState(state);
    return Object.keys(state.pending).length > 0;
  }

  // Récupère les changements faits sur les autres appareils
  async function pull() {
    const { token: currentToken } = latest.current;
    const remote = await fetchSyncData(currentToken);
    lastPull.current = Date.now();
    const state = stateRef.current;

    for (const name of SYNC_SECTIONS) {
      const section = remote.sections?.[name] ?? null;
      const local = {
        version: state.versions[name] ?? 0,
        pending: state.pending[name],
      };
      const action = decideSection(name, section, local);
      if (action === "take") {
        state.versions[name] = section.version;
        applyRemote(name, section.data);
      } else if (action === "merge") {
        // Progression : on additionne, et on renvoie si on avait plus que le serveur
        const merged = mergeHunter(item(name).data, section.data);
        state.versions[name] = section.version;
        if (hashOf(name, merged) === hashOf(name, section.data)) {
          applyRemote(name, section.data);
        } else {
          item(name).apply(merged);
          state.pending[name] = Date.now();
        }
      } else if (action === "push" && state.pending[name] == null) {
        state.pending[name] = Date.now();
      }
    }

    // Photo : téléchargée seulement si elle a changé
    const remotePhoto = remote.photo ?? null;
    const photoAction = decideSection(PHOTO, remotePhoto, {
      version: state.versions[PHOTO] ?? 0,
      pending: state.pending[PHOTO],
    });
    if (photoAction === "take") {
      const picture = remotePhoto.hasPhoto
        ? await fetchSyncPhoto(currentToken)
        : "";
      state.versions[PHOTO] = remotePhoto.version;
      applyRemote(PHOTO, picture);
    } else if (
      photoAction === "push" &&
      item(PHOTO).data &&
      state.pending[PHOTO] == null
    ) {
      state.pending[PHOTO] = Date.now();
    }
    saveSyncState(state);
  }

  // Envoie ce qui a changé ici
  async function push() {
    const state = stateRef.current;
    for (const name of NAMES) {
      if (state.pending[name] == null) continue;
      const { token: currentToken } = latest.current;
      const { data } = item(name);
      const hash = hashOf(name, data);
      const write = {
        baseVersion: state.versions[name] ?? 0,
        changedAt: state.pending[name],
      };
      try {
        const saved =
          name === PHOTO
            ? await putSyncPhoto(currentToken, data, write)
            : await putSyncSection(currentToken, name, { data, ...write });
        state.versions[name] = saved.version;
        state.hashes[name] = hash;
        if (
          name === "hunter" &&
          saved.data &&
          hashOf(name, saved.data) !== hash
        ) {
          // Le serveur avait débloqué plus de choses : on reprend l'addition
          applyRemote(name, saved.data);
        } else if (hashOf(name, item(name).data) === hash) {
          delete state.pending[name];
        }
        // Sinon : modifié pendant l'envoi, on renverra la nouvelle version
      } catch (error) {
        if (error.code !== "conflict") throw error;
        // Un autre appareil a modifié plus récemment : on reprend sa version
        const winner = error.data?.section;
        state.versions[name] = winner?.version ?? 0;
        if (name === PHOTO) {
          const picture = winner?.hasPhoto
            ? await fetchSyncPhoto(currentToken)
            : "";
          applyRemote(PHOTO, picture);
        } else if (winner) {
          applyRemote(name, winner.data);
        }
      } finally {
        saveSyncState(state);
      }
    }
  }

  // Une synchro complète : récupérer (si demandé) puis envoyer
  async function run({ withPull }) {
    const { token: currentToken, userId: currentUser } = latest.current;
    if (!currentToken || stateRef.current?.userId !== currentUser) return;
    if (busy.current) {
      again.current = true;
      return;
    }
    busy.current = true;
    clearTimeout(timer.current);
    setStatus("syncing");
    try {
      if (withPull) await pull();
      if (!latest.current.paused) {
        scanLocal();
        await push();
      }
      setStatus("synced");
      setLastSyncedAt(Date.now());
    } catch (error) {
      if (error.code === "unauthorized") {
        latest.current.onUnauthorized();
        setStatus("idle");
        return;
      }
      console.error(error);
      setStatus(NETWORK_ERRORS.includes(error.code) ? "offline" : "error");
      timer.current = setTimeout(
        () => runRef.current({ withPull: true }),
        RETRY_MS,
      );
    } finally {
      busy.current = false;
      if (again.current) {
        again.current = false;
        schedulePush();
      }
    }
  }
  // Les minuteurs appellent toujours la dernière version de run
  const runRef = useRef(run);
  runRef.current = run;

  function schedulePush() {
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => runRef.current({ withPull: false }),
      PUSH_DELAY_MS,
    );
  }

  // Repart de zéro pour ce compte (nouvelle liaison avec cet appareil)
  function resetFor(id) {
    stateRef.current = createSyncState(id);
    seenData.current = {};
    seenHash.current = {};
  }

  // Reprend toutes les données du compte. La progression est additionnée.
  async function adoptRemote(remote) {
    resetFor(latest.current.userId);
    const state = stateRef.current;
    for (const name of SYNC_SECTIONS) {
      const section = remote.sections?.[name];
      if (!section) continue;
      state.versions[name] = section.version;
      const data =
        name === "hunter"
          ? mergeHunter(item(name).data, section.data)
          : section.data;
      applyRemote(name, data);
      // Progression : si cet appareil avait débloqué plus que le compte,
      // l'addition est à renvoyer au serveur
      state.hashes[name] = hashOf(name, section.data);
      if (hashOf(name, data) !== state.hashes[name]) {
        state.pending[name] = Date.now();
      }
    }
    if (remote.photo) {
      state.versions[PHOTO] = remote.photo.version;
      applyRemote(
        PHOTO,
        remote.photo.hasPhoto ? await fetchSyncPhoto(latest.current.token) : "",
      );
    }
    saveSyncState(state);
  }

  // Garde les données de cet appareil : elles remplaceront celles du compte.
  // On part des versions du serveur pour que l'envoi soit accepté.
  function keepLocal(remote) {
    resetFor(latest.current.userId);
    const state = stateRef.current;
    const now = Date.now();
    for (const name of SYNC_SECTIONS) {
      const section = remote?.sections?.[name];
      if (section) state.versions[name] = section.version;
      if (name === "hunter" && section) {
        item(name).apply(mergeHunter(item(name).data, section.data));
      }
      state.pending[name] = now;
    }
    if (remote?.photo) state.versions[PHOTO] = remote.photo.version;
    if (remote?.photo || item(PHOTO).data) state.pending[PHOTO] = now;
    saveSyncState(state);
  }

  // Connexion à un compte (ou ouverture de l'app déjà connectée)
  useEffect(() => {
    if (!token) {
      clearTimeout(timer.current);
      setStatus("idle");
      setChoice(null);
      return undefined;
    }
    // Compte déjà lié à cet appareil : synchro normale
    if (stateRef.current?.userId === userId) {
      runRef.current({ withPull: true });
      return () => clearTimeout(timer.current);
    }

    // Nouveau compte sur cet appareil : que faire des deux côtés ?
    let cancelled = false;
    async function link() {
      setStatus("syncing");
      try {
        const remote = await fetchSyncData(token);
        if (cancelled) return;
        if (isRemoteEmpty(remote)) {
          // Compte vide : on y envoie les données de cet appareil
          // (pas pendant le guide : ce ne sont que des données d'exemple)
          resetFor(userId);
          saveSyncState(stateRef.current);
          runRef.current({ withPull: false });
        } else if (latest.current.paused) {
          // Appareil neuf (guide pas fini) : on reprend tout le compte
          await adoptRemote(remote);
          if (cancelled) return;
          latest.current.onRemoteAdopted();
          setStatus("synced");
          setLastSyncedAt(Date.now());
        } else {
          // Données des deux côtés : l'utilisateur choisit
          setChoice(remote);
          setStatus("choice");
        }
      } catch (error) {
        if (cancelled) return;
        if (error.code === "unauthorized") {
          latest.current.onUnauthorized();
          return;
        }
        setStatus(NETWORK_ERRORS.includes(error.code) ? "offline" : "error");
      }
    }
    link();
    return () => {
      cancelled = true;
      clearTimeout(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, userId]);

  // Modifications faites ici : envoyées 2 s après la dernière
  useEffect(() => {
    const state = stateRef.current;
    if (!token || paused || !state || state.userId !== userId) return;
    if (scanLocal()) schedulePush();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    token,
    userId,
    paused,
    sections.profile.data,
    sections.planning.data,
    sections.hunter.data,
    sections.settings.data,
    photo.data,
  ]);

  // Retour sur l'app, ou retour du réseau : on récupère les changements
  useEffect(() => {
    if (!token) return undefined;
    function refresh() {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastPull.current < PULL_EVERY_MS) return;
      runRef.current({ withPull: true });
    }
    function backOnline() {
      runRef.current({ withPull: true });
    }
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener("online", backOnline);
    return () => {
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("online", backOnline);
    };
  }, [token]);

  const chooseRemote = useCallback(async () => {
    const remote = choice;
    setChoice(null);
    setStatus("syncing");
    try {
      await adoptRemote(remote);
      await runRef.current({ withPull: false });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [choice]);

  const chooseLocal = useCallback(() => {
    keepLocal(choice);
    setChoice(null);
    runRef.current({ withPull: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [choice]);

  const syncNow = useCallback(() => runRef.current({ withPull: true }), []);

  return { status, lastSyncedAt, choice, chooseLocal, chooseRemote, syncNow };
}
