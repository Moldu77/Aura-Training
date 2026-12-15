import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
import AccountPage from "./components/AccountPage.jsx";
import ForgotPasswordPage from "./components/ForgotPasswordPage.jsx";
import ResetPasswordPage from "./components/ResetPasswordPage.jsx";
import SyncChoiceModal from "./components/SyncChoiceModal.jsx";
import { ACCOUNT_PATHS, EMPTY_SHEET_SETTINGS, STORAGE_KEYS } from "./config.js";
import { repairAccount } from "./utils/api.js";
import { buildIssueUrl } from "./utils/issue.js";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { useSync } from "./hooks/useSync.js";
import { profileForSync, settingsForSync } from "./utils/sync.js";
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
  // Menu hamburger ouvert ? (téléphone seulement : sur ordinateur, le menu est
  // toujours affiché et le bouton caché)
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  // Touche Échap : referme le menu et remet le focus sur le bouton
  useEffect(() => {
    if (!menuOpen) return undefined;
    function handleKey(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);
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
  // Compte connecté sur cet appareil : { token, user }, ou null (facultatif :
  // sans compte, l'app marche comme avant)
  const [account, setAccount] = useLocalStorage(
    STORAGE_KEYS.account,
    () => null,
    repairAccount,
  );
  // useCallback : mêmes fonctions à chaque affichage (la page Compte s'en sert
  // dans un useEffect, qui sinon se relancerait sans fin)
  const handleLogin = useCallback(
    (session) => setAccount({ token: session.token, user: session.user }),
    [setAccount],
  );
  const handleLogout = useCallback(() => setAccount(null), [setAccount]);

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

  // Lien Google Sheets et import automatique (gardés ici pour être synchronisés)
  const [sheetSettings, setSheetSettings] = useLocalStorage(
    STORAGE_KEYS.sync,
    () => EMPTY_SHEET_SETTINGS,
  );

  /* Synchronisation avec le compte (voir hooks/useSync.js).
     Chaque section donne ce qu'on envoie (data, même objet tant que rien ne
     change) et comment reprendre les données du serveur (apply). */
  const profileSync = useMemo(() => profileForSync(profile), [profile]);
  const settingsSync = useMemo(
    () => settingsForSync({ theme, language, sheets: sheetSettings }),
    [theme, language, sheetSettings],
  );
  const syncSections = useMemo(
    () => ({
      profile: {
        data: profileSync,
        // Le profil du serveur n'a pas de photo : on garde celle d'ici
        apply: (data) =>
          setProfile((current) =>
            repairProfile({ ...data, photo: current.photo }),
          ),
      },
      planning: {
        data: planning,
        apply: (data) => setPlanning(repairPlanning(data)),
      },
      hunter: {
        data: hunterProgress,
        apply: (data) => setHunterProgress(repairHunterProgress(data)),
      },
      settings: {
        data: settingsSync,
        apply: (data) => {
          setTheme(data.theme === "dark" ? "dark" : "light");
          if (data.language in DICTIONARIES) setLanguage(data.language);
          setSheetSettings((current) => ({
            ...current,
            url: typeof data.sheetUrl === "string" ? data.sheetUrl : "",
            syncOnLoad: Boolean(data.sheetAutoImport),
          }));
        },
      },
    }),
    [
      profileSync,
      planning,
      hunterProgress,
      settingsSync,
      setProfile,
      setPlanning,
      setHunterProgress,
      setTheme,
      setLanguage,
      setSheetSettings,
    ],
  );
  const syncPhoto = useMemo(
    () => ({
      data: profile.photo || "",
      apply: (photo) => setProfile((current) => ({ ...current, photo })),
    }),
    [profile.photo, setProfile],
  );
  const sync = useSync({
    account,
    sections: syncSections,
    photo: syncPhoto,
    // Pendant le guide, ce ne sont que des données d'exemple : rien n'est envoyé
    paused: !welcomeHidden,
    onUnauthorized: handleLogout,
    // Appareil neuf : les données du compte sont reprises, le guide est inutile
    onRemoteAdopted: () => setWelcomeHidden(true),
  });
  // Fenêtre « Ce compte a déjà des données » fermée sans choisir (rouvrable
  // depuis la page Compte)
  const [choiceDismissed, setChoiceDismissed] = useState(false);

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
        {/* Menu des pages : caché pendant le guide de bienvenue.
            Sur téléphone, replié derrière le bouton hamburger (voir plus bas) ;
            un lien touché le referme. */}
        {showNav && (
          <nav
            id="main-menu"
            className={"main-menu" + (menuOpen ? " is-open" : "")}
            aria-label={t("nav.label")}
            onClick={(event) => {
              if (event.target.closest("a")) setMenuOpen(false);
            }}
          >
            <ul>
              <li>
                <NavLink to={DASHBOARD_PATH}>{t("nav.dashboard")}</NavLink>
              </li>
              <li>
                <NavLink to={TRAINING_PATH}>{t("nav.training")}</NavLink>
              </li>
              <li>
                {/* « Compte » si connecté, sinon « Connexion » */}
                <NavLink to={ACCOUNT_PATHS.account}>
                  {t(account ? "nav.account" : "nav.login")}
                </NavLink>
              </li>
            </ul>
          </nav>
        )}
        <div className="header-actions">
          <LanguageSwitch />
          <ThemeToggle theme={theme} onChange={setTheme} />
          <InstallButton />
          {/* Bouton hamburger (téléphone seulement, caché en CSS à 720 px et plus) */}
          {showNav && (
            <button
              type="button"
              ref={menuButton}
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="main-menu"
              aria-label={t("nav.menu")}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="menu-icon" aria-hidden="true" />
            </button>
          )}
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
                hasAccount={Boolean(account)}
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
                  sheetSettings={sheetSettings}
                  setSheetSettings={setSheetSettings}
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

          {/* Compte (facultatif) : connexion, inscription, mot de passe oublié.
              Accessibles sans avoir fini le guide : le lien de l'email doit marcher. */}
          <Route
            path={ACCOUNT_PATHS.account}
            element={
              <AccountPage
                account={account}
                onLogin={handleLogin}
                onLogout={handleLogout}
                sync={sync}
                onOpenChoice={() => setChoiceDismissed(false)}
              />
            }
          />
          <Route path={ACCOUNT_PATHS.forgot} element={<ForgotPasswordPage />} />
          <Route
            path={ACCOUNT_PATHS.reset}
            element={<ResetPasswordPage onLogin={handleLogin} />}
          />
          {/* Adresse inconnue : retour à l'accueil */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Compte et appareil ont chacun des données : lesquelles garder ? */}
      <SyncChoiceModal
        open={Boolean(sync.choice) && !choiceDismissed}
        remote={sync.choice}
        local={{ profile, planning }}
        onKeepRemote={sync.chooseRemote}
        onKeepLocal={sync.chooseLocal}
        onClose={() => setChoiceDismissed(true)}
      />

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
