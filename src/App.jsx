import { useEffect, useMemo, useState } from "react";
import ProfileCard from "./components/ProfileCard.jsx";
import ProfileModal from "./components/ProfileModal.jsx";
import SessionsPanel from "./components/SessionsPanel.jsx";
import GaugesPanel from "./components/GaugesPanel.jsx";
import InstallButton from "./components/InstallButton.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import LanguageSwitch from "./components/LanguageSwitch.jsx";
import Modal from "./components/Modal.jsx";
import HunterTitlesModal from "./components/HunterTitlesModal.jsx";
import WelcomeModal from "./components/WelcomeModal.jsx";
import AdminCodeModal from "./components/AdminCodeModal.jsx";
import StoryShareModal from "./components/StoryShareModal.jsx";
import { STORAGE_KEYS } from "./config.js";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { useMediaQuery } from "./hooks/useMediaQuery.js";
import { LanguageContext } from "./hooks/useTranslation.js";
import {
  createTranslator,
  detectLanguage,
  DICTIONARIES,
} from "./utils/i18n.js";
import {
  calculateNenStats,
  checkUnlockedChallenges,
  checkUnlockedEmblems,
  checkUnlockedTitles,
  getDisplayedEmblem,
  getDisplayedTitle,
} from "./utils/nenCalculator.js";
import {
  createDefaultHunterProgress,
  createDefaultPlanning,
  createDefaultProfile,
  repairHunterProgress,
  repairPlanning,
  repairProfile,
} from "./utils/planning.js";

// Même liste ? (évite d'enregistrer une copie identique, et donc de boucler)
function sameList(a, b) {
  return a.length === b.length && a.every((item, index) => item === b[index]);
}

export default function App() {
  // Les deux données principales, enregistrées automatiquement dans le localStorage
  const [profile, setProfile, profileSaveError] = useLocalStorage(
    STORAGE_KEYS.profile,
    createDefaultProfile,
    repairProfile,
  );
  const [planning, setPlanning] = useLocalStorage(
    STORAGE_KEYS.planning,
    createDefaultPlanning,
    repairPlanning,
  );
  // Défis de l'Association débloqués (une fois débloqué, un défi le reste)
  const [hunterProgress, setHunterProgress] = useLocalStorage(
    STORAGE_KEYS.hunter,
    createDefaultHunterProgress,
    repairHunterProgress,
  );
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  // Sur téléphone, les stats ne sont pas dans la page : elles s'ouvrent dans une modale
  // depuis le lien « Stats » du menu (même limite que les cartes d'exercice : 720px)
  const isPhone = useMediaQuery("(max-width: 719px)");
  const [statsOpen, setStatsOpen] = useState(false);
  // Modale « Titres et défis » (ouverte depuis la licence)
  const [titlesOpen, setTitlesOpen] = useState(false);
  // Guide de bienvenue : affiché à chaque visite tant que l'utilisateur n'a pas
  // cliqué « Compris, ne plus afficher » (choix mémorisé sur l'appareil)
  const [welcomeHidden, setWelcomeHidden] = useLocalStorage(
    STORAGE_KEYS.welcomeHidden,
    () => false,
    (saved) => saved === true,
  );
  const [welcomeOpen, setWelcomeOpen] = useState(() => !welcomeHidden);
  // Statut secret du créateur (« Président de l'Association ») : purement visuel.
  // 7 touches rapides sur l'emblème de la licence : demande le code secret pour
  // l'activer, ou le désactive directement s'il est déjà actif.
  const [isAdmin, setIsAdmin] = useLocalStorage(
    STORAGE_KEYS.admin,
    () => false,
    (saved) => saved === true,
  );
  const [adminCodeOpen, setAdminCodeOpen] = useState(false);
  // Partage en Story : { day, dayIndex } du jour terminé à partager, sinon null
  const [storyDay, setStoryDay] = useState(null);

  function handleSecretGesture() {
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      setAdminCodeOpen(true);
    }
  }
  // Thème clair (papier) ou sombre, mémorisé sur l'appareil
  const [theme, setTheme] = useLocalStorage(
    STORAGE_KEYS.theme,
    () => "light",
    (saved) => (saved === "dark" ? "dark" : "light"),
  );
  // Langue de l'interface : celle du téléphone au départ, puis celle choisie (mémorisée)
  const [language, setLanguage] = useLocalStorage(
    STORAGE_KEYS.language,
    detectLanguage,
    (saved) => (saved in DICTIONARIES ? saved : detectLanguage()),
  );

  // La fonction t n'est recréée que si la langue change
  const translation = useMemo(
    () => ({ language, setLanguage, t: createTranslator(language) }),
    [language, setLanguage],
  );
  const { t } = translation;

  // Le CSS change ses couleurs selon l'attribut data-theme de <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // <html lang="fr"> : bonne prononciation des lecteurs d'écran, bonnes coupures de mots
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Stats Nen de la semaine affichée, lissées sur les semaines d'avant.
  // Recalculées seulement si le planning, le profil ou les défis changent.
  const unlockedChallenges = hunterProgress.unlockedChallenges;
  const stats = useMemo(
    () =>
      calculateNenStats(
        planning.weeks,
        profile,
        unlockedChallenges,
        planning.currentWeek,
      ),
    [planning, profile, unlockedChallenges],
  );

  // Défis : vérifiés à chaque changement du planning (case « Fait », séries…) ou du profil
  useEffect(() => {
    setHunterProgress((current) => {
      const unlocked = checkUnlockedChallenges(
        planning.weeks,
        profile,
        current.unlockedChallenges,
      );
      return sameList(unlocked, current.unlockedChallenges)
        ? current
        : { ...current, unlockedChallenges: unlocked };
    });
  }, [planning.weeks, profile, setHunterProgress]);

  // Titres : le titre atteint maintenant est débloqué pour toujours
  const currentTitle = stats.title.main;
  useEffect(() => {
    setHunterProgress((current) => {
      const unlocked = checkUnlockedTitles(
        currentTitle,
        current.unlockedTitles,
      );
      return sameList(unlocked, current.unlockedTitles)
        ? current
        : { ...current, unlockedTitles: unlocked };
    });
  }, [currentTitle, setHunterProgress]);

  // Titre affiché sur la licence : celui choisi, sinon le titre actuel
  const displayedTitle = getDisplayedTitle(
    currentTitle,
    hunterProgress.unlockedTitles,
    hunterProgress.selectedTitle,
  );

  // Choix du titre dans « Titres et défis » (null = automatique)
  function selectTitle(titleId) {
    setHunterProgress((current) => ({ ...current, selectedTitle: titleId }));
  }

  // Emblèmes : celui du rang actuel (et ceux d'en dessous) débloqués pour toujours
  const currentRank = stats.rank;
  useEffect(() => {
    setHunterProgress((current) => {
      const unlocked = checkUnlockedEmblems(
        currentRank,
        current.unlockedEmblems,
      );
      return sameList(unlocked, current.unlockedEmblems)
        ? current
        : { ...current, unlockedEmblems: unlocked };
    });
  }, [currentRank, setHunterProgress]);

  // Emblème affiché sur la licence : celui choisi, sinon celui du rang actuel
  const displayedEmblem = getDisplayedEmblem(
    currentRank,
    hunterProgress.unlockedEmblems,
    hunterProgress.selectedEmblem,
  );

  // Choix de l'emblème dans « Titres et défis » (null = automatique)
  function selectEmblem(emblemId) {
    setHunterProgress((current) => ({ ...current, selectedEmblem: emblemId }));
  }

  // Profil enregistré : on compare avec l'ancien pour détecter un nouveau PR
  function saveProfile(newProfile) {
    setHunterProgress((current) => ({
      ...current,
      unlockedChallenges: checkUnlockedChallenges(
        planning.weeks,
        newProfile,
        current.unlockedChallenges,
        profile,
      ),
    }));
    setProfile(newProfile);
    setProfileModalOpen(false);
  }

  function resetAllData() {
    if (window.confirm(t("app.confirmReset"))) {
      setProfile(createDefaultProfile());
      setPlanning(createDefaultPlanning());
      setHunterProgress(createDefaultHunterProgress());
    }
  }

  return (
    // Tous les composants à l'intérieur peuvent lire la langue avec useTranslation()
    <LanguageContext.Provider value={translation}>
      <header className="site-header">
        <h1>Aura Training</h1>
        <nav aria-label={t("nav.label")}>
          <ul>
            <li>
              <a href="#profile">{t("nav.profile")}</a>
            </li>
            <li>
              <a href="#sessions">{t("nav.sessions")}</a>
            </li>
            <li>
              {/* Téléphone : ouvre la modale des stats. Ordinateur : descend jusqu'aux stats */}
              <a
                href="#gauges"
                aria-haspopup={isPhone ? "dialog" : undefined}
                onClick={(event) => {
                  if (isPhone) {
                    event.preventDefault();
                    setStatsOpen(true);
                  }
                }}
              >
                {t("nav.stats")}
              </a>
            </li>
          </ul>
        </nav>
        <div className="header-actions">
          <LanguageSwitch />
          <ThemeToggle theme={theme} onChange={setTheme} />
          <InstallButton />
        </div>
      </header>

      <main>
        <ProfileCard
          profile={profile}
          stats={stats}
          titleId={displayedTitle}
          emblemId={displayedEmblem}
          onEdit={() => setProfileModalOpen(true)}
          onOpenTitles={() => setTitlesOpen(true)}
          isAdmin={isAdmin}
          onSecretGesture={handleSecretGesture}
        />

        {adminCodeOpen && (
          <AdminCodeModal
            onClose={() => setAdminCodeOpen(false)}
            onSuccess={() => {
              setIsAdmin(true);
              setAdminCodeOpen(false);
            }}
          />
        )}
        {profileSaveError && (
          <p className="form-error storage-error" role="alert">
            {t("app.storageFull")}
          </p>
        )}

        <div className="dashboard-grid">
          <SessionsPanel
            planning={planning}
            setPlanning={setPlanning}
            onShare={(day, dayIndex) => setStoryDay({ day, dayIndex })}
          />
          {!isPhone && <GaugesPanel stats={stats} />}
        </div>

        <Modal
          open={isPhone && statsOpen}
          onClose={() => setStatsOpen(false)}
          titleId="stats-modal-title"
          title={t("stats.title")}
        >
          <GaugesPanel stats={stats} inModal />
        </Modal>

        <HunterTitlesModal
          open={titlesOpen}
          onClose={() => setTitlesOpen(false)}
          currentTitle={currentTitle}
          unlockedTitles={hunterProgress.unlockedTitles}
          selectedTitle={hunterProgress.selectedTitle}
          onSelectTitle={selectTitle}
          currentRank={currentRank}
          unlockedEmblems={hunterProgress.unlockedEmblems}
          selectedEmblem={hunterProgress.selectedEmblem}
          onSelectEmblem={selectEmblem}
          isAdmin={isAdmin}
          unlockedChallenges={hunterProgress.unlockedChallenges}
        />

        {storyDay && (
          <StoryShareModal
            onClose={() => setStoryDay(null)}
            day={storyDay.day}
            dayIndex={storyDay.dayIndex}
            profile={profile}
            stats={stats}
            titleId={displayedTitle}
            emblemId={displayedEmblem}
            isAdmin={isAdmin}
          />
        )}

        {/* Rendu seulement quand il est ouvert : il repart de l'étape 1 à chaque ouverture */}
        {welcomeOpen && (
          <WelcomeModal
            open
            onClose={() => setWelcomeOpen(false)}
            onDismiss={() => {
              setWelcomeHidden(true);
              setWelcomeOpen(false);
            }}
          />
        )}

        <ProfileModal
          open={profileModalOpen}
          profile={profile}
          onClose={() => setProfileModalOpen(false)}
          onSave={saveProfile}
        />
      </main>

      <footer className="site-footer">
        <p>{t("app.footer")}</p>
        {/* Rouvre le guide de bienvenue, même après « ne plus afficher » */}
        <button
          type="button"
          className="btn-link btn-guide"
          onClick={() => setWelcomeOpen(true)}
        >
          {t("app.guide")}
        </button>
        <button type="button" className="btn-link" onClick={resetAllData}>
          {t("app.reset")}
        </button>
      </footer>
    </LanguageContext.Provider>
  );
}
