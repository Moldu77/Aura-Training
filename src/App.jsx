import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Link,
  Navigate,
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
import BottomNav from "./components/BottomNav.jsx";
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
  getDisplayedEmblem,
  getDisplayedTitle,
  getUnlockedEmblems,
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
  // Barre du bas (Dashboard / Training / Compte) : cachée pendant le guide (et tant
  // qu'il n'est pas fini). Pendant le guide, la langue et le thème restent dans
  // l'en-tête ; ensuite, ils sont sur la page Compte.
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
        // Le profil tel que l'app le garde (champs réparés), sans la photo
        normalize: (data) => profileForSync(repairProfile(data)),
      },
      planning: {
        data: planning,
        apply: (data) => setPlanning(repairPlanning(data)),
        normalize: repairPlanning,
      },
      hunter: {
        data: hunterProgress,
        apply: (data) => setHunterProgress(repairHunterProgress(data)),
        // Titres et emblèmes remis dans l'ordre de l'app, anciens noms retirés
        normalize: repairHunterProgress,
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

  // Stats de la semaine affichée : Force et rang (PR), Régularité et Maîtrise (4 semaines).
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

  // Titres disponibles : seulement ceux dont la condition est remplie maintenant
  // (recalculés avec les stats : un titre qui ne l'est plus se reverrouille)
  const currentTitle = stats.title.main;
  const unlockedTitles = stats.title.qualified;

  // Titre affiché sur la licence : celui choisi s'il est disponible, sinon le titre
  // actuel. Le choix reste enregistré : il revient si le titre se débloque à nouveau.
  const displayedTitle = getDisplayedTitle(
    currentTitle,
    unlockedTitles,
    hunterProgress.selectedTitle,
  );

  // Choix du titre dans « Titres et défis » (null = automatique)
  function selectTitle(titleId) {
    setHunterProgress((current) => ({ ...current, selectedTitle: titleId }));
  }

  // Emblèmes disponibles : celui du rang actuel et ceux d'en dessous, et la Couronne
  // des Douze quand les 12 défis sont réussis (recalculés : si le rang baisse, les
  // emblèmes au-dessus se reverrouillent)
  const currentRank = stats.rank;
  const unlockedEmblems = useMemo(
    () => getUnlockedEmblems(currentRank, unlockedChallenges),
    [currentRank, unlockedChallenges],
  );

  // Emblème affiché sur la licence : celui choisi s'il est disponible, sinon celui du rang
  const displayedEmblem = getDisplayedEmblem(
    currentRank,
    unlockedEmblems,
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
        {showNav ? (
          // Après le guide : la langue et le thème sont sur la page Compte
          <InstallButton />
        ) : (
          // Pendant le guide (pas encore de barre du bas) : langue et thème ici
          <div className="header-actions">
            <LanguageSwitch />
            <ThemeToggle theme={theme} onChange={setTheme} />
            <InstallButton />
          </div>
        )}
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
                theme={theme}
                onThemeChange={setTheme}
                account={account}
                onLogin={handleLogin}
                onLogout={handleLogout}
                sync={sync}
                onOpenChoice={() => setChoiceDismissed(false)}
                onEditProfile={() => setProfileModalOpen(true)}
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

        {/* Titres, emblèmes et défis : ouverts depuis la barre du bas */}
        <HunterTitlesModal
          open={titlesOpen}
          onClose={() => setTitlesOpen(false)}
          currentTitle={currentTitle}
          unlockedTitles={unlockedTitles}
          selectedTitle={hunterProgress.selectedTitle}
          onSelectTitle={selectTitle}
          currentRank={currentRank}
          unlockedEmblems={unlockedEmblems}
          selectedEmblem={hunterProgress.selectedEmblem}
          onSelectEmblem={selectEmblem}
          isAdmin={isAdmin}
          unlockedChallenges={hunterProgress.unlockedChallenges}
          sex={profile.sex}
        />

        {/* « Modifier le profil » : ouvert depuis la page Compte */}
        <ProfileModal
          open={profileModalOpen}
          profile={profile}
          onClose={() => setProfileModalOpen(false)}
          onSave={saveProfile}
        />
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

      {/* Barre du bas, fixée à l'écran (juste avant le pied de page, qui lui laisse
          la place en CSS). « Compte » si connecté, sinon « Connexion ». */}
      {showNav && (
        <BottomNav
          items={[
            {
              to: DASHBOARD_PATH,
              icon: "person",
              label: t("nav.dashboard"),
            },
            { to: TRAINING_PATH, icon: "training", label: t("nav.training") },
            {
              onClick: () => setTitlesOpen(true),
              open: titlesOpen,
              icon: "titles",
              label: t("nav.titles"),
            },
            {
              to: ACCOUNT_PATHS.account,
              icon: "settings",
              label: t(account ? "nav.account" : "nav.login"),
            },
          ]}
        />
      )}

      <footer className="site-footer">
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
