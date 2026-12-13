/* Textes de l'interface en anglais (langue de référence).
   fr.js doit avoir exactement les mêmes clés.
   - {n}, {day}… sont remplacés par des valeurs (voir src/utils/i18n.js)
   - { one, other } = singulier / pluriel selon {n} */

const en = {
  language: {
    label: "Language",
  },
  nav: {
    label: "Main navigation",
    profile: "Profile",
    sessions: "Sessions",
    stats: "Stats",
  },
  theme: {
    dark: "Dark mode",
  },
  install: "Install app",
  modal: {
    close: "Close",
  },
  app: {
    storageFull:
      "Storage is full: your profile could not be saved. Try a smaller picture.",
    footer:
      "Aura Training · V2 (React) · Data saved on this device (localStorage)",
    reset: "Reset all data",
    confirmReset:
      "Delete your profile and all your sessions from this browser?",
    guide: "Show the guide again",
  },
  // Secret code of the "Chairman of the Association" status
  adminCode: {
    title: "Secret code",
    label: "Chairman code",
    submit: "Confirm",
    errors: {
      wrong: "Wrong code.",
      notSet: "No code has been set for this version of the app.",
      unavailable:
        "This browser cannot check the code here (an https address is needed).",
    },
  },
  // Welcome modal (first time the app is opened)
  welcome: {
    title: "Welcome, future Hunter!",
    intro: "Here is how Aura Training works, in 3 steps.",
    stepCount: "Step {n} of {total}",
    stepsLabel: "Guide steps",
    goToStep: "Go to step {n}",
    previous: "← Previous",
    next: "Next →",
    dismiss: "Got it, don't show again",
    steps: {
      profile: {
        title: "1. Create your profile card",
        points: [
          "Tap “Edit profile” under your Hunter license.",
          "Fill in your name, age, height, weight and discipline.",
          "Add a picture from your gallery or camera, then drag and zoom to frame it.",
          "Enter your records (PR) and goals: they are used to compute your stats.",
        ],
      },
      planning: {
        title: "2. Follow your training plan",
        points: [
          "Pick your week, then your day with the Mon… Sun tabs. Nothing changes on its own.",
          "For each exercise: planned sets, reps, load and RPE, then your actual load and RPE.",
          "Check each finished set: the exercise card folds up. Tap it to open it again.",
          "Check “Done” when the session is over. You can also import your plan from Google Sheets.",
        ],
      },
      hunter: {
        title: "3. Rank up: titles and challenges",
        points: [
          "Your sessions compute your aura stats (Ten, Zetsu, Ren, Hatsu) and your type, shown in “Stats”.",
          "Your aura level gives your rank, from E to S, shown on your license.",
          "Your progress unlocks titles: a title you earned stays yours, even if your stats drop.",
          "Open “Titles, emblems & challenges” on your license to pick your title and emblem, and follow the 12 Association challenges.",
        ],
      },
    },
  },

  // Unités qui changent au pluriel
  units: {
    session: { one: "{n} session", other: "{n} sessions" },
    set: { one: "{n} set", other: "{n} sets" },
    rep: { one: "{n} rep", other: "{n} reps" },
    exercise: { one: "{n} exercise", other: "{n} exercises" },
    years: { one: "{n} year", other: "{n} years" },
  },

  days: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
  daysShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],

  movements: {
    muscleUp: "Muscle-up",
    pullUp: "Pull-up",
    dip: "Dip",
    squat: "Squat",
    bench: "Bench press",
    deadlift: "Deadlift",
    ohp: "Overhead press",
  },

  // name = nom affiché, alt = l'autre nom (entre parenthèses ou après le point)
  nenTypes: {
    enhancement: {
      name: "Enhancement",
      alt: "Renforcement",
      divination:
        "The water level changes: raw power, your lifts lead the way.",
    },
    transmutation: {
      name: "Transmutation",
      alt: "Transformation",
      divination:
        "The taste of the water changes: you vary your training a lot.",
    },
    conjuration: {
      name: "Conjuration",
      alt: "Matérialisation",
      divination:
        "Impurities appear: your program is precise and well planned.",
    },
    specialization: {
      name: "Specialization",
      alt: "Spécialisation",
      divination: "Something unique happens: you are strong everywhere.",
    },
    manipulation: {
      name: "Manipulation",
      alt: "Manipulation",
      divination: "The leaf moves: you control your effort and your pace.",
    },
    emission: {
      name: "Emission",
      alt: "Émission",
      divination:
        "The color of the water changes: your aura goes far, like your runs.",
    },
  },

  profileCard: {
    title: "Hunter profile",
    lastName: "Last name",
    firstName: "First name",
    age: "Age",
    height: "Height",
    weight: "Weight",
    discipline: "Discipline",
    photoOf: "Profile photo of {name}",
    photo: "Profile photo",
    badge: "Discipline: {name}",
    rank: "Hunter rank",
    auraLevel: "Aura level {n}",
    records: "Personal records",
    edit: "Edit profile",
    titles: "Titles, emblems & challenges",
  },

  profileModal: {
    title: "Edit profile",
    preview: "Preview of the chosen photo",
    choosePicture: "Choose your picture",
    changePicture: "Change your picture",
    zoom: "Zoom",
    cropHint:
      "Drag the photo to place it in the frame. Pinch or use the zoom to enlarge it.",
    cropAria:
      "Photo position: drag it, or use the arrow keys (+ and - to zoom)",
    removePicture: "Remove the picture",
    wrongFile: "Please choose a picture (JPEG, PNG, WebP…).",
    photoFormat:
      "This picture format can't be read here. Please choose a JPEG or PNG picture " +
      "(on iPhone: Settings → Camera → Formats → Most Compatible).",
    lastName: "Last name",
    firstName: "First name",
    age: "Age",
    height: "Height (cm)",
    weight: "Weight (kg)",
    sport: "What's your sport?",
    chooseDiscipline: "-- Choose a discipline --",
    recordsLegend: "Personal records and goals (kg)",
    hintNoDiscipline: "Choose a discipline to enter your records.",
    hintWeighted: "Weighted movements: enter the added weight (10 = +10 kg).",
    hintBest: "Enter your best lift for each movement.",
    pr: "PR",
    goal: "Goal",
    prAria: "{movement} PR",
    goalAria: "{movement} goal",
    sessionsGoal: "Sessions per week goal (Ten)",
    distanceGoal: "Weekly running distance goal, km (Emission, 0 = no running)",
    repsGoal: "Weekly reps goal (Emission when there is no running)",
    save: "Save",
    errors: {
      names: "Please enter your last name and first name.",
      discipline: "Please choose a discipline.",
      negative: "Age, height, weight and goals cannot be negative.",
      notNumbers: "PRs and goals must be numbers (for example 37.5 or 37,5).",
      goalsPositive: "Goals must be greater than 0.",
    },
  },

  sessions: {
    title: "Training sessions",
    previousWeek: "Previous week",
    nextWeek: "Next week",
    chooseWeek: "Choose a week",
    weekOption: "Week {n} / {total}",
    addWeek: "+ Add a week",
    copyWeek: "Copy previous week",
    deleteWeek: "Delete last week",
    confirmCopy: "Replace week {week} with a copy of week {previous}?",
    confirmDelete: "Delete week {week} and all its sessions?",
    lifted: "{kg} kg lifted",
    km: "{km} km run",
    doneCount: "{done} / {total} done",
    weekComplete: "🎉 Every session of this week is done.",
  },

  dayTabs: {
    label: "Choose the day to show",
    done: "done",
    toDo: "to do",
    rest: "rest day",
  },

  // Colonnes du tableau d'exercices (clés de EXERCISE_FIELDS dans config.js)
  fields: {
    name: "Exercise",
    sets: "Sets",
    reps: "Reps",
    load: "Load (kg)",
    actualLoad: "Actual load",
    rpe: "RPE",
    actualRpe: "Actual RPE",
    comment: "Comment",
    distance: "Distance (km)",
    actualDistance: "Actual distance",
    pace: "Pace (min/km)",
    actualPace: "Actual pace",
    time: "Estimated time",
  },
  // Greyed-out examples for a run
  runPlaceholders: {
    name: "Easy run",
    distance: "5",
    pace: "5:30",
    rpe: "6",
    comment: "Notes…",
  },
  placeholders: {
    name: "Pull-up",
    reps: "8-10",
    rpe: "7",
    comment: "Notes…",
  },

  day: {
    share: "Share to Story",
    done: "Done",
    doneAria: "{day}, done",
    restDay: "Rest day",
    sessionName: "Session name",
    sessionNameAria: "{day} session name",
    session: "Session",
    caption: "{day} exercises",
    setsDone: "Sets done",
    actions: "Actions",
    fieldAria: "{field}, exercise {n}, {day}",
    setsGroup: "Sets done, {name}, {day}",
    exercise: "Exercise {n}",
    exerciseLower: "exercise {n}",
    setOf: "Set {i} of {count}",
    enterSets: "Enter sets",
    recapSets: "{done}/{count} sets done",
    actual: "actual {value}",
    openExercise: "{name}, done. Show the exercise",
    deleteExercise: "Delete exercise {n} on {day}",
    addExercise: "+ Exercise",
    addExerciseAria: "Add an exercise on {day}",
    addRun: "+ Run",
    addRunAria: "Add a run on {day}",
    runCaption: "{day} run",
    runStatus: "Run",
    runDone: "Done",
    runDoneAria: "Run done, {name}, {day}",
    toRun: "Change {name} into a run",
    toStrength: "Change {name} into a strength exercise",
  },

  sheets: {
    import: "Import from Google Sheets",
    changeSheet: "Change sheet",
    notALink: "This link is not a Google Sheets link.",
    importing: "Importing from Google Sheets…",
    confirmReplace:
      "Week(s) {weeks} will be replaced by the content of the sheet. Continue?",
    cancelled: "Import cancelled.",
    imported: "Imported: {exercises} in week(s) {weeks}.",
    ignored: {
      one: "{n} line ignored (invalid week or day).",
      other: "{n} lines ignored (invalid week or day).",
    },
    cannotRead:
      'Cannot read the sheet. Check that it is shared with "Anyone with the link" and that you are online.',
    failed: "Import failed: {message}",
    pasteFirst: "Paste the link of your Google Sheets first.",
    forgotten: "Sheet forgotten. Your sessions are kept.",
    copied: "Copied! In a new Google Sheet, paste it in cell A1.",
    copyFailed: "Copy failed: use Download instead.",
    download: "Download template",
    copy: "Copy template",
    step1: "Write your program in Google Sheets: one table with the columns",
    step1Columns:
      "Week, Day, Session, Exercise, Sets, Reps, Load, RPE, Comment",
    step1Or: ", or one tab per week named",
    step1Tabs: "S1, S2…",
    step2: "In Google Sheets:",
    share: "Share",
    anyone: "Anyone with the link",
    viewer: "Viewer.",
    step3: "Copy the link and paste it below.",
    linkLabel: "Google Sheets link",
    auto: "Import automatically when the app opens",
    submit: "Import",
    submitting: "Importing…",
    forget: "Forget this sheet",
    lastImport: "Last import: {date}",
    // Noms des colonnes obligatoires (message « Missing column(s) »)
    columns: {
      week: "week",
      day: "day",
      name: "exercise",
    },
    // Erreurs renvoyées par src/utils/sheets.js
    errors: {
      empty:
        "The sheet is empty (it needs a header row and at least one line).",
      missingColumns:
        "Missing column(s): {columns}. Check the first row of your sheet.",
      noValidLine: "No valid line found: check the Week and Day columns.",
      noProgram:
        "No program found. Use either columns Week, Day, Exercise… on one tab, " +
        "or one tab per week named S1, S2… (see the README).",
      noExercise:
        "Week tabs found, but no exercise was recognized. Each day needs a row like " +
        '"Lundi — Push" followed by a header row "Exercice, Series, Repetitions…".',
    },
  },

  stats: {
    title: "Hunter stats",
    auraType: "Aura type",
    auraLevel: "Aura level {n} · rank {rank}",
    efficiency: "eff. {n}%",
    principles: "The four principles",
    smoothed: {
      one: "Ten, Zetsu and Ren: shown week only (no history yet).",
      other:
        "Ten, Zetsu and Ren: smoothed over {n} weeks (40% this week, 60% the previous ones).",
    },
    tenDetail: "{done} session(s) done / {goal}",
    zetsuDetail: "{mastered}/{total} sets under control",
    renDetail: "load {load}% of PR · RPE {rpe}%",
    mainLifts: "Main lifts",
    prGoal: "(PR / goal)",
    help: "How is the aura calculated?",
    gaugeValue: "{n}%, rank {rank}",
    hexagon: "Aura hexagon",
    tooltip: "{name} ({alt}): {score}% · efficiency {efficiency}%",
  },

  titles: {
    main: {
      floorMaster: "Floor Master",
      nenMaster: "Aura Master",
      licensed: "Licensed Hunter",
      provisional: "Provisional Hunter",
      candidate: "Exam Candidate",
    },
    specialty: {
      powerlifting: "Beast Hunter",
      streetlifting: "Blacklist Hunter",
      bodybuilding: "Sculptor Hunter",
    },
    stars: { one: "{n} star", other: "{n} stars" },
    // Creator's secret status (license)
    admin: {
      title: "Chairman of the Association",
      specialty: "Creator & Founder",
      rank: "Status: Chairman of the Hunter Association",
    },
    // Condition to unlock each title ("Titles, emblems & challenges" modal)
    conditions: {
      candidate: "To start with.",
      provisional: 'At least 2 complete weeks (every session "Done").',
      licensed: "Ten ≥ 50 and Zetsu ≥ 50.",
      nenMaster: "Aura level ≥ 75, Ren ≥ 70 and Hatsu ≥ 70.",
      floorMaster: "Rank A or S and Hatsu ≥ 90.",
    },
  },

  titlesModal: {
    title: "Titles, emblems & challenges",
    titlesLegend: "Your Hunter title",
    titlesHint:
      "Choose the title shown on your license. A title reached once stays unlocked, even if your stats drop.",
    auto: "Automatic",
    autoDesc: "Your best title right now: {title}.",
    current: "current",
    emblemsLegend: "Your emblem",
    emblemsHint:
      "Choose the emblem shown on your license. Each rank you reach unlocks its emblem (and the ones below), forever.",
    autoEmblemDesc: "The one of your current rank: {rank}.",
    adminEmblem: "Shown on your license while the Chairman status is on.",
  },
  // Rank emblems ("Titles, emblems & challenges" modal)
  emblems: {
    names: {
      E: "Raw steel",
      D: "Bronze",
      C: "Silver",
      B: "Azure platinum",
      A: "Gold & ruby",
      S: "Royal gold",
      admin: "Chairman's heart",
    },
    start: "From the start.",
    condition: "Reach rank {rank}.",
  },

  challengesPanel: {
    title: "Association challenges",
    count: "({n} / {total})",
    unlocked: "unlocked",
    locked: "locked",
  },

  challenges: {
    week_perfect: {
      name: "Endurance Exam",
      text: 'Every planned session of a week ticked "Done".',
    },
    streak_4w: {
      name: "Heavens Arena Climb",
      text: '4 weeks in a row with at least 3 "Done" sessions.',
    },
    zetsu_master: {
      name: "Zetsu Master",
      text: 'Zetsu at 90% or more over a week with at least 3 "Done" sessions.',
    },
    precision_100: {
      name: "Surgical Precision",
      text: 'A "Done" session where every exercise has its actual load equal to the planned load and an actual RPE no higher than planned.',
    },
    limit_breaker: {
      name: "Limit Breaker",
      text: 'A set at RPE 9.5 or more in a "Done" session.',
    },
    progressive_overload: {
      name: "Progressive Overload",
      text: "Actual load up on 3 exercises compared with the previous week.",
    },
    greed_island: {
      name: "Greed Island Training",
      text: 'A "Done" session with at least 20 ticked sets.',
    },
    vow_condition: {
      name: "Vow and Limitation",
      text: 'A "Done" session with an average actual RPE of 8.5 or more.',
    },
    new_pr: {
      name: "New Personal Record",
      text: 'Beat a previous PR on a main lift (in "Edit profile").',
    },
    nen_versatility: {
      name: "Aura Versatility",
      text: "At least 3 main lifts at 75% of their goal.",
    },
    hatsu_awakening: {
      name: "Hatsu Awakening",
      text: "One main lift at 100% of its goal.",
    },
    chimera_force: {
      name: "Chimera Ant Strength",
      text: '10,000 kg lifted (reps × actual load) in a single "Done" session.',
    },
  },

  // Modale « How is the aura calculated? » : term en gras, puis le texte
  nenHelp: {
    title: "How is the aura calculated?",
    dataText:
      'Calculations use the ticked sets. An empty "actual" load or RPE counts as the ' +
      'planned value. A session is "closed" when its day is ticked "Done".',
    typeTitle: "Aura type",
    typeText:
      "Each aura type matches a quality of your training. Your type is the highest one. " +
      "As on the aura hexagon, you are 100% efficient in your type, 80% in the two " +
      "neighbours, 60% in the next two and 40% in the opposite one. Specialization " +
      "stays at 0% unless it is your type.",
    types: [
      {
        term: "Enhancement",
        text: ": average of your main lift gauges (PR ÷ goal).",
      },
      {
        term: "Emission",
        text: ": distance run this week ÷ your running goal. With a running goal of 0: ticked reps this week ÷ your reps goal (150 by default).",
      },
      {
        term: "Transmutation",
        text: ": different exercises ticked over the last 2 weeks (20 = 100%).",
      },
      {
        term: "Conjuration",
        text: ": share of this week's exercises with every set ticked and an actual load at least equal to the planned load.",
      },
      {
        term: "Manipulation",
        text: ": share of ticked sets with an actual RPE in the control zone (6 to 8).",
      },
      {
        term: "Specialization",
        text: ": your lowest score among the other five. It only becomes your type if all five reach 80%.",
      },
    ],
    principlesTitle: "The four principles",
    smoothingText:
      "Ten, Zetsu and Ren are smoothed so they don't drop to 0 every Monday: 40% for the " +
      "shown week + 60% for the average of the 3 previous active weeks (or those that exist).",
    principles: [
      {
        term: "Ten",
        text: ' (keeping your aura, consistency): "Done" sessions ÷ your weekly sessions goal.',
      },
      {
        term: "Zetsu",
        text: ' (holding your aura, fatigue management): share of ticked sets "under control", i.e. with an actual RPE no higher than the planned RPE + 0.5 (empty planned RPE = 8). No ticked set = 0.',
      },
      {
        term: "Ren",
        text: " (releasing your aura, intensity): the higher of max actual load ÷ PR (average of the main lifts done) and average actual RPE ÷ 10.",
      },
      {
        term: "Hatsu",
        text: " (personal ability): the gauge of your best lift (PR ÷ goal), your signature technique.",
      },
    ],
    rankTitle: "Aura level and rank",
    rankText:
      "The aura level is the average of the four principles. It gives your rank: S from " +
      "90, A from 75, B from 60, C from 40, D from 20, E below.",
    titlesTitle: "Hunter title",
    titlesText:
      "Shown on your license: title, stars and the specialty of your discipline (Beast " +
      "Hunter in powerlifting, Blacklist Hunter in streetlifting, Sculptor Hunter in " +
      'bodybuilding). By default, it is the first title whose conditions you meet. A title you reach stays unlocked, and you can pick the one to show in "Titles, emblems & challenges":',
    titles: [
      { term: "Floor Master", text: ": rank A or S and Hatsu ≥ 90." },
      {
        term: "Aura Master",
        text: ": aura level ≥ 75, Ren ≥ 70 and Hatsu ≥ 70.",
      },
      { term: "Licensed Hunter", text: ": Ten ≥ 50 and Zetsu ≥ 50." },
      {
        term: "Provisional Hunter",
        text: ': at least 2 complete weeks (every session "Done").',
      },
      { term: "Exam Candidate", text: ": to start with." },
    ],
    starsTitle: "Stars",
    stars: [
      { term: "★", text: ": one main lift at its goal and rank C or higher." },
      {
        term: "★★",
        text: ": ★, Ten ≥ 80, 8 complete weeks and 3 unlocked challenges.",
      },
      {
        term: "★★★",
        text: ": ★★, every main lift at its goal and rank S.",
      },
    ],
    emblemsTitle: "Rank emblems",
    emblemsText:
      "Each rank you reach unlocks its emblem (and the ones below), forever. The higher " +
      "the rank, the richer and more animated the emblem. Pick the one shown on your " +
      'license in "Titles, emblems & challenges". Animations stop if your phone asks ' +
      "for reduced motion.",
    emblems: [
      { term: "E · Raw steel", text: ": diamond, X cross and 4 gems." },
      { term: "D · Bronze", text: ": + square frame." },
      { term: "C · Silver", text: ": + silver sheen and gentle floating." },
      {
        term: "B · Azure platinum",
        text: ": + stronger cross and an orbiting cyan aura.",
      },
      {
        term: "A · Gold & ruby",
        text: ": + laurel crown, faster orbit and twinkling gems.",
      },
      {
        term: "S · Royal gold",
        text: ": + reversed double orbit and violet aura sparks.",
      },
    ],
    challengesText:
      "The 12 Association challenges unlock by themselves when you complete them, and " +
      'stay unlocked. Find them in "Titles, emblems & challenges", on your license.',
  },
  story: {
    title: "Share to Story",
    templatesLabel: "Sticker template",
    templates: {
      compact: "Compact",
      license: "Hunter Licence",
      aura: "Aura Gauge",
    },
    previewLabel:
      'Preview of the "{template}" sticker (transparent background)',
    sessionOf: "{day} session",
    pr: "★ PR",
    volume: "Volume",
    sets: "Sets",
    aura: "Aura",
    intensity: "Intensity",
    rpe: "RPE {n}",
    bodyweight: "BW",
    more: { one: "+ {n} more exercise", other: "+ {n} more exercises" },
    auraLevel: "Aura · Rank {rank}",
    summary: "{result} · {n} sets",
    distance: "Distance",
    pace: "Pace /km",
    hybrid: "Hybrid session",
    run: "Run",
    setsCount: { one: "{n} set", other: "{n} sets" },
    watermark: "Aura Training · Hunter Licence",
    watermarkShort: "Aura Training",
    platforms: {
      instagram: "Instagram",
      tiktok: "TikTok",
      facebook: "Facebook",
    },
    copy: "Copy sticker",
    close: "Close",
    working: "Creating the image…",
    copied: "Sticker copied! Paste it into your Story.",
    downloaded: "Image downloaded: add it to your Story as a sticker.",
    // On a computer, after the network opens in a new tab
    computerHint: {
      instagram:
        'Image saved ✓ Instagram opens in a new tab: click "Create" and pick the image. (Stories can only be posted from the phone app.)',
      tiktok:
        "Image saved ✓ TikTok opens in a new tab: pick the image on the upload page.",
      facebook:
        'Image saved ✓ Facebook opens in a new tab: choose "Photo story" then the image.',
    },
    failed: "Couldn't create the image. Try again.",
    shareText: "{session} done: {result} 💪",
  },
};

export default en;
