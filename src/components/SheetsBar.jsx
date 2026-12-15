import { useEffect, useRef, useState } from "react";
import ImportPreview from "./ImportPreview.jsx";
import Modal from "./Modal.jsx";
import { STORAGE_KEYS, TEMPLATE_URL } from "../config.js";
import { formatWeekList } from "../utils/format.js";
import { importDays, mergeWeeks, weekHasData } from "../utils/planning.js";
import { readImageText, readPdfText } from "../utils/fileText.js";
import { parseSessionText } from "../utils/sessionText.js";
import { csvToTabs, parseSheetLink, readProgram } from "../utils/sheets.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { useTranslation } from "../hooks/useTranslation.js";
import { track } from "../utils/analytics.js";

const EMPTY_SETTINGS = { url: "", syncOnLoad: false, lastSync: "" };

// Vrai dès que l'import automatique a été tenté depuis l'ouverture de l'app
let autoImportDone = false;

// Bouton « Importer ma séance » : une fenêtre propose Google Sheets, un PDF ou une photo.
// - Google Sheets : le tableur est la source du programme, les semaines qu'il contient
//   remplacent les mêmes semaines du dashboard. Lecture seule : rien n'est écrit dedans.
// - PDF / photo : le texte est lu sur l'appareil, puis un écran de vérification montre
//   les exercices reconnus avant de les ajouter (voir ImportPreview).
// shownDay : jour affiché, proposé pour des exercices dont le fichier ne dit pas le jour
export default function SheetsBar({ planning, setPlanning, shownDay }) {
  const { t } = useTranslation();
  const [settings, setSettings] = useLocalStorage(
    STORAGE_KEYS.sync,
    () => EMPTY_SETTINGS,
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [choiceOpen, setChoiceOpen] = useState(false);
  const [preview, setPreview] = useState(null); // résultat lu dans un PDF ou une photo
  const pdfInput = useRef(null);
  const photoInput = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ message: "", type: "" });

  // On garde le planning à jour dans une ref pour l'import automatique
  const planningRef = useRef(planning);
  planningRef.current = planning;

  async function runImport(url, isAutomatic) {
    const link = parseSheetLink(url);
    if (!link) {
      setStatus({ message: t("sheets.notALink"), type: "error" });
      track("sheets_import", { result: "error", error: "notALink" });
      return false;
    }

    setStatus({ message: t("sheets.importing"), type: "" });
    setLoading(true);
    try {
      const result = await readProgram(link);
      if (result.error) {
        // readProgram renvoie un code d'erreur : on affiche le texte traduit
        const columns = (result.missing || []).map((field) =>
          t("sheets.columns." + field),
        );
        setStatus({
          message: t("sheets.errors." + result.error, {
            columns: columns.join(", "),
          }),
          type: "error",
        });
        track("sheets_import", { result: "error", error: result.error });
        return false;
      }

      const numbers = Object.keys(result.weeks)
        .map(Number)
        .sort((a, b) => a - b);
      const current = planningRef.current;
      const overwritten = numbers.filter(
        (number) =>
          current.weeks[number - 1] && weekHasData(current.weeks[number - 1]),
      );
      if (
        !isAutomatic &&
        overwritten.length > 0 &&
        !window.confirm(
          t("sheets.confirmReplace", { weeks: formatWeekList(overwritten) }),
        )
      ) {
        setStatus({ message: t("sheets.cancelled"), type: "" });
        return false;
      }

      setPlanning((latest) => mergeWeeks(latest, result.weeks));
      setSettings((latest) => ({
        ...latest,
        url,
        lastSync: new Date().toISOString(),
      }));

      let message = t("sheets.imported", {
        exercises: t("units.exercise", { n: result.exercises }),
        weeks: formatWeekList(numbers),
      });
      if (result.ignored > 0) {
        message += " " + t("sheets.ignored", { n: result.ignored });
      }
      setStatus({ message, type: "success" });
      track("sheets_import", {
        result: "success",
        automatic: isAutomatic ? "yes" : "no",
      });
      return true;
    } catch (error) {
      console.error("Google Sheets sync failed", error);
      track("sheets_import", {
        result: "error",
        error:
          error instanceof TypeError ? "network" : error.message || "unknown",
      });
      setStatus({
        message:
          error.message === "http" ||
          error.message === "private" ||
          error instanceof TypeError
            ? t("sheets.cannotRead")
            : t("sheets.failed", { message: error.message }),
        type: "error",
      });
      return false;
    } finally {
      setLoading(false);
    }
  }

  // Import automatique à l'ouverture de l'app (si l'option est cochée), une seule fois.
  // Une variable du module (et pas une ref) : elle n'est pas remise à zéro quand on
  // quitte la page Training puis qu'on y revient. Elle évite aussi le double import du
  // mode développement (React lance les effets deux fois).
  useEffect(() => {
    if (autoImportDone) {
      return;
    }
    autoImportDone = true;
    if (settings.url && settings.syncOnLoad) {
      runImport(settings.url, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- une seule fois, au démarrage
  }, []);

  // Le bouton principal : importe tout de suite si un tableur est déjà enregistré,
  // sinon ouvre la fenêtre pour coller le lien.
  function handleImportClick() {
    if (settings.url) {
      runImport(settings.url, false);
    } else {
      openModal();
    }
  }

  // Choix « Google Sheets » dans la fenêtre d'import
  function chooseSheets() {
    setChoiceOpen(false);
    handleImportClick();
  }

  // Le sélecteur de fichier s'ouvre tout de suite, dans le clic (sinon Safari le bloque)
  function chooseFile(input) {
    input.current.value = ""; // permet de rechoisir le même fichier
    input.current.click();
  }

  // PDF ou photo choisi : lecture du texte, puis écran de vérification
  async function handleFile(source, file) {
    if (!file) {
      return;
    }
    setChoiceOpen(false);
    setLoading(true);
    setStatus({
      message: t(
        source === "pdf" ? "import.readingPdf" : "import.loadingTools",
      ),
      type: "",
    });
    try {
      const read =
        source === "pdf"
          ? await readPdfText(file)
          : await readImageText(file, (percent) =>
              setStatus({
                message: t("import.readingPhoto", { percent }),
                type: "",
              }),
            );
      const result = read.error ? read : parseSessionText(read.text);
      if (read.error || result.exercises === 0) {
        const error = read.error || "noExercise";
        setStatus({ message: t("import.errors." + error), type: "error" });
        track("file_import", { source, result: "error", error });
        return;
      }
      setStatus({ message: "", type: "" });
      setPreview({ ...result, source });
    } catch (error) {
      console.error("File import failed", error);
      // Outil de lecture impossible à télécharger (hors ligne) ou fichier illisible
      const code = navigator.onLine === false ? "offline" : "failed";
      setStatus({ message: t("import.errors." + code), type: "error" });
      track("file_import", { source, result: "error", error: code });
    } finally {
      setLoading(false);
    }
  }

  // Validation de l'écran de vérification
  function applyPreview(weekIndex, groups) {
    if (weekIndex !== null) {
      const week = planning.weeks[weekIndex];
      const filled = groups
        .map((group) => group.day)
        .filter(
          (day, index, list) =>
            list.indexOf(day) === index &&
            (week.days[day].exercises.length > 0 || week.days[day].title),
        );
      if (
        filled.length > 0 &&
        !window.confirm(
          t("import.confirmReplace", {
            days: filled.map((day) => t("days")[day]).join(", "),
          }),
        )
      ) {
        return;
      }
    }
    setPlanning((latest) => importDays(latest, weekIndex, groups));
    const week = weekIndex === null ? planning.weeks.length : weekIndex;
    const days = [...new Set(groups.map((group) => group.day))].sort();
    setStatus({
      message: t("import.done", {
        exercises: t("units.exercise", { n: preview.exercises }),
        week: week + 1,
        days: days.map((day) => t("days")[day]).join(", "),
      }),
      type: "success",
    });
    track("file_import", { source: preview.source, result: "success" });
    setPreview(null);
  }

  function openModal() {
    setStatus((current) =>
      current.type === "error" ? { message: "", type: "" } : current,
    );
    setModalOpen(true);
  }

  return (
    <>
      <div className="sheets-bar">
        <button
          type="button"
          className={"btn-sheets" + (loading ? " is-loading" : "")}
          disabled={loading}
          aria-haspopup="dialog"
          onClick={() => setChoiceOpen(true)}
        >
          <span className="sheets-icon" aria-hidden="true">
            &#x21BB;
          </span>
          {t("import.button")}
        </button>
        {settings.url && (
          <button
            type="button"
            className="btn-link"
            aria-haspopup="dialog"
            onClick={openModal}
          >
            {t("sheets.changeSheet")}
          </button>
        )}
        {status.message && (
          <p
            className={"sync-status is-" + (status.type || "info")}
            role="status"
          >
            {status.message}
          </p>
        )}
      </div>

      {/* Sélecteurs de fichier cachés, ouverts par les boutons de la fenêtre d'import.
          Photo : sur téléphone, le système propose l'appareil photo ou la galerie */}
      <input
        ref={pdfInput}
        type="file"
        accept="application/pdf,.pdf"
        hidden
        onChange={(event) => handleFile("pdf", event.target.files[0])}
      />
      <input
        ref={photoInput}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => handleFile("photo", event.target.files[0])}
      />

      <Modal
        open={choiceOpen}
        onClose={() => setChoiceOpen(false)}
        titleId="import-choice-title"
        title={t("import.chooseTitle")}
      >
        <div className="import-choice">
          <p>{t("import.chooseIntro")}</p>
          <button type="button" onClick={chooseSheets}>
            <span className="import-choice-icon" aria-hidden="true">
              &#x1F4CA;
            </span>
            <span>
              <strong>{t("import.sheets")}</strong>
              <span>{t("import.sheetsText")}</span>
            </span>
          </button>
          <button type="button" onClick={() => chooseFile(pdfInput)}>
            <span className="import-choice-icon" aria-hidden="true">
              &#x1F4C4;
            </span>
            <span>
              <strong>{t("import.pdf")}</strong>
              <span>{t("import.pdfText")}</span>
            </span>
          </button>
          <button type="button" onClick={() => chooseFile(photoInput)}>
            <span className="import-choice-icon" aria-hidden="true">
              &#x1F4F7;
            </span>
            <span>
              <strong>{t("import.photo")}</strong>
              <span>{t("import.photoText")}</span>
            </span>
          </button>
          <p className="import-privacy">{t("import.privacy")}</p>
        </div>
      </Modal>

      <Modal
        open={preview !== null}
        onClose={() => setPreview(null)}
        titleId="import-preview-title"
        title={t("import.previewTitle")}
      >
        {preview && (
          <ImportPreview
            result={preview}
            currentWeek={planning.currentWeek}
            defaultDay={shownDay >= 0 ? shownDay : 0}
            onImport={applyPreview}
            onCancel={() => setPreview(null)}
          />
        )}
      </Modal>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        titleId="sync-modal-title"
        title={t("sheets.import")}
      >
        <SyncForm
          settings={settings}
          loading={loading}
          error={status.type === "error" ? status.message : ""}
          onSubmit={async (url, syncOnLoad) => {
            if (!url) {
              setStatus({
                message: t("sheets.pasteFirst"),
                type: "error",
              });
              return;
            }
            setSettings((latest) => ({ ...latest, url, syncOnLoad }));
            if (await runImport(url, false)) {
              setModalOpen(false);
            }
          }}
          onToggleAuto={(syncOnLoad) =>
            setSettings((latest) => ({ ...latest, syncOnLoad }))
          }
          onForget={() => {
            setSettings(EMPTY_SETTINGS);
            setModalOpen(false);
            setStatus({
              message: t("sheets.forgotten"),
              type: "",
            });
          }}
        />
      </Modal>
    </>
  );
}

// Modèle de programme : à télécharger (fichier .csv) ou à copier.
// Sur téléphone, « Copy » est le plus simple : on colle dans la case A1 d'un nouveau
// Google Sheet, et chaque valeur va dans sa colonne.
function TemplateActions() {
  const { t } = useTranslation();
  const [templateText, setTemplateText] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  // Le modèle est chargé dès l'ouverture : au clic, la copie doit être immédiate
  // (Safari refuse de copier si on attend un téléchargement après le clic)
  useEffect(() => {
    fetch(TEMPLATE_URL)
      .then((response) => response.text())
      .then((text) => setTemplateText(csvToTabs(text)))
      .catch(() => setTemplateText(""));
  }, []);

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(templateText);
      setCopyStatus(t("sheets.copied"));
    } catch {
      setCopyStatus(t("sheets.copyFailed"));
    }
  }

  return (
    <span className="template-actions">
      <span className="template-buttons">
        <a
          className="btn-secondary btn-small"
          href={TEMPLATE_URL}
          download="template-program.csv"
        >
          {t("sheets.download")}
        </a>
        <button
          type="button"
          className="btn-secondary btn-small"
          disabled={!templateText}
          onClick={copyTemplate}
        >
          {t("sheets.copy")}
        </button>
      </span>
      <span className="template-status" role="status">
        {copyStatus}
      </span>
    </span>
  );
}

function SyncForm({
  settings,
  loading,
  error,
  onSubmit,
  onToggleAuto,
  onForget,
}) {
  const { t, language } = useTranslation();
  const [url, setUrl] = useState(settings.url);

  return (
    <form
      className="sync-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(url.trim(), settings.syncOnLoad);
      }}
    >
      <ol className="sync-steps">
        <li>
          {t("sheets.step1")} <strong>{t("sheets.step1Columns")}</strong>
          {t("sheets.step1Or")} <strong>{t("sheets.step1Tabs")}</strong>
          <TemplateActions />
        </li>
        <li>
          {t("sheets.step2")} <strong>{t("sheets.share")}</strong> &rarr;{" "}
          <strong>{t("sheets.anyone")}</strong> &rarr; {t("sheets.viewer")}
        </li>
        <li>{t("sheets.step3")}</li>
      </ol>

      <label htmlFor="sync-url">{t("sheets.linkLabel")}</label>
      <input
        type="url"
        id="sync-url"
        required
        placeholder="https://docs.google.com/spreadsheets/d/…/edit#gid=0"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
      />

      <label className="sync-check">
        <input
          type="checkbox"
          checked={settings.syncOnLoad}
          onChange={(event) => onToggleAuto(event.target.checked)}
        />
        {t("sheets.auto")}
      </label>

      <p className="form-error" role="alert">
        {error}
      </p>

      <button type="submit" disabled={loading}>
        {t(loading ? "sheets.submitting" : "sheets.submit")}
      </button>
      {settings.url && (
        <button type="button" className="btn-link" onClick={onForget}>
          {t("sheets.forget")}
        </button>
      )}
      {settings.lastSync && (
        <p className="sync-last">
          {t("sheets.lastImport", {
            date: new Date(settings.lastSync).toLocaleString(language),
          })}
        </p>
      )}
    </form>
  );
}
