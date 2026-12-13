import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router";
import ProfileCard from "./components/ProfileCard.jsx";
import ProfileModal from "./components/ProfileModal.jsx";
import SessionsPanel from "./components/SessionsPanel.jsx";
import GaugesPanel from "./components/GaugesPanel.jsx";
import InstallButton from "./components/InstallButton.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import LanguageSwitch from "./components/LanguageSwitch.jsx";
import HunterTitlesModal from "./components/HunterTitlesModal.jsx";
import OnboardingPage from "./components/OnboardingPage.jsx";
import AdminCodeModal from "./components/AdminCodeModal.jsx";
import StoryShareModal from "./components/StoryShareModal.jsx";
import LegalPage, { LEGAL_PAGES } from "./components/LegalPage.jsx";
import AboutPage, { ABOUT_PATH } from "./components/AboutPage.jsx";
import { STORAGE_KEYS } from "./config.js";
import { buildIssueUrl } from "./utils/issue.js";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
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

// Adresses des pages (routes ci-dessous)
const ONBOARDING_PATH = "/bienvenue";
const DASHBOARD_PATH = "/dashboard";
const TRAINING_PATH = "/training";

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
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isOnboarding = pathname === ONBOARDING_PATH;
  // Modale « Titres et défis » (ouverte depuis la licence)
  const [titlesOpen, setTitlesOpen] = useState(false);
  // Guide de bienvenue terminé (carte de profil créée) ? Tant que non, le dashboard
  // et le training renvoient vers /bienvenue. Clé gardée de l'ancien guide : les
  // utilisateurs qui l'avaient déjà fermé n'ont pas à le refaire.
  const [welcomeHidden, setWelcomeHidden] = useLocalStorage(
    STORAGE_KEYS.welcomeHidden,
    () => false,
    (saved) => saved === true,
  );
  // Menu Dashboard / Training : caché pendant le guide (et tant qu'il n'est pas fini)
  const showNav = welcomeHidden && !isOnboarding;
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

  // Stats d'un autre profil (brouillon de la carte du guide) : rang et titre en direct
  const getStatsFor = useCallback(
    (otherProfile) =>
      calculateNenStats(
        planning.weeks,
        otherProfile,
        unlockedChallenges,
        planning.currentWeek,
      ),
    [planning, unlockedChallenges],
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

  // Emblèmes : celui du rang actuel (et ceux d'en dessous) débloqués pour toujours,
  // et la Couronne des Douze quand les 12 défis sont réussis
  const currentRank = stats.rank;
  useEffect(() => {
    setHunterProgress((current) => {
      const unlocked = checkUnlockedEmblems(
        currentRank,
        current.unlockedEmblems,
        current.unlockedChallenges,
      );
      return sameList(unlocked, current.unlockedEmblems)
        ? current
        : { ...current, unlockedEmblems: unlocked };
    });
  }, [currentRank, unlockedChallenges, setHunterProgress]);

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
      // Données effacées = nouvel utilisateur : on repasse par le guide
      setWelcomeHidden(false);
      navigate(ONBOARDING_PATH);
    }
  }

  // Fin du guide : la carte est créée, on ouvre le dashboard
  function finishOnboarding() {
    setWelcomeHidden(true);
    navigate(DASHBOARD_PATH);
  }

  // Tant que le guide n'est pas terminé, le dashboard et le training y renvoient
  function requireOnboarding(page) {
    return welcomeHidden ? page : <Navigate to={ONBOARDING_PATH} replace />;
  }

  return (
    // Tous les composants à l'intérieur peuvent lire la langue avec useTranslation()
    <LanguageContext.Provider value={translation}>
      <header className="site-header">
        <h1>Aura Training</h1>
        {/* Menu des pages : caché pendant le guide de bienvenue */}
        {showNav && (
          <nav aria-label={t("nav.label")}>
            <ul>
              <li>
                <NavLink to={DASHBOARD_PATH}>{t("nav.dashboard")}</NavLink>
              </li>
              <li>
                <NavLink to={TRAINING_PATH}>{t("nav.training")}</NavLink>
              </li>
            </ul>
          </nav>
        )}
        <div className="header-actions">
          <LanguageSwitch />
          <ThemeToggle theme={theme} onChange={setTheme} />
          <InstallButton />
        </div>
      </header>

      <main>
        {profileSaveError && (
          <p className="form-error storage-error" role="alert">
            {t("app.storageFull")}
          </p>
        )}

        <Routes>
          {/* Accueil : le dashboard (ou le guide à la première visite) */}
          <Route
            path="/"
            element={
              <Navigate
                to={welcomeHidden ? DASHBOARD_PATH : ONBOARDING_PATH}
                replace
              />
            }
          />

          {/* Guide de bienvenue : 3 diapos de présentation + création de la carte */}
          <Route
            path={ONBOARDING_PATH}
            element={
              <OnboardingPage
                profile={profile}
                hasCard={welcomeHidden}
                onSaveProfile={saveProfile}
                onFinish={finishOnboarding}
                getStats={getStatsFor}
              />
            }
          />

          {/* Dashboard : la licence (carte de profil) et les stats d'aura */}
          <Route
            path={DASHBOARD_PATH}
            element={requireOnboarding(
              <div className="dashboard-page">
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
                <div className="dashboard-stats">
                  <GaugesPanel stats={stats} />
                </div>

                {adminCodeOpen && (
                  <AdminCodeModal
                    onClose={() => setAdminCodeOpen(false)}
                    onSuccess={() => {
                      setIsAdmin(true);
                      setAdminCodeOpen(false);
                    }}
                  />
                )}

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
                  sex={profile.sex}
                />

                <ProfileModal
                  open={profileModalOpen}
                  profile={profile}
                  onClose={() => setProfileModalOpen(false)}
                  onSave={saveProfile}
                />
              </div>,
            )}
          />

          {/* Training : le planning d'entraînement (et le partage en story) */}
          <Route
            path={TRAINING_PATH}
            element={requireOnboarding(
              <div className="training-page">
                <SessionsPanel
                  planning={planning}
                  setPlanning={setPlanning}
                  onShare={(day, dayIndex) => setStoryDay({ day, dayIndex })}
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
              </div>,
            )}
          />

          <Route
            path={LEGAL_PAGES.legal}
            element={<LegalPage page="legal" />}
          />
          <Route
            path={LEGAL_PAGES.privacy}
            element={<LegalPage page="privacy" />}
          />
          <Route path={ABOUT_PATH} element={<AboutPage />} />
          {/* Adresse inconnue : retour à l'accueil */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>{t("app.footer")}</p>
        {/* Rouvre le guide de bienvenue (pas pendant le guide lui-même) */}
        {!isOnboarding && (
          <Link to={ONBOARDING_PATH} className="btn-link btn-guide">
            {t("app.guide")}
          </Link>
        )}
        <button type="button" className="btn-link" onClick={resetAllData}>
          {t("app.reset")}
        </button>
        {/* Signaler un bug ou proposer une idée : issue GitHub préremplie */}
        <a
          className="btn-link footer-issue"
          href={buildIssueUrl(t, pathname)}
          target="_blank"
          rel="noreferrer"
        >
          <span aria-hidden="true">🐞 </span>
          {t("app.reportIssue")}
          <span className="visually-hidden"> {t("app.newTab")}</span>
        </a>
        <nav className="footer-legal" aria-label={t("app.legalNav")}>
          <Link to={ABOUT_PATH}>{t("app.aboutLink")}</Link>
          <Link to={LEGAL_PAGES.legal}>{t("app.legalLink")}</Link>
          <Link to={LEGAL_PAGES.privacy}>{t("app.privacyLink")}</Link>
        </nav>
      </footer>
    </LanguageContext.Provider>
  );
}
