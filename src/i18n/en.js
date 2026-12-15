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
    dashboard: "Dashboard",
    training: "Training",
    account: "Account",
    login: "Log in",
    menu: "Menu",
  },
  // Account (optional): log in, sign up, forgotten password
  account: {
    title: "My account",
    intro:
      "An account is optional: without one, the app works as before and everything stays saved on this device.",
    modeLabel: "Log in or create an account",
    loginTab: "Log in",
    signupTab: "Create an account",
    email: "Email",
    didYouMean: "Did you mean {email}?",
    password: "Password",
    confirmPassword: "Confirm password",
    passwordHint:
      "At least 8 characters. A short sentence that's easy to remember works great.",
    show: "Show password",
    hide: "Hide password",
    loginSubmit: "Log in",
    signupSubmit: "Create my account",
    sending: "Sending…",
    waking:
      "The server is waking up (it sleeps when nobody uses it): this can take up to 30 seconds…",
    forgotLink: "Forgot your password?",
    backToLogin: "Back to log in",
    signedInAs: "Logged in as",
    localNote: "Your planning and your license stay saved on this device.",
    logout: "Log out",
    passwordChanged: "Password changed: you're logged in.",
    // What an account brings ("Soon" = still being built)
    benefits: {
      title: "With an account",
      ranking: "Show up in the ranking and compare yourself with other Hunters",
      sync: "Find your profile and planning on any device",
      monthlyChallenge: "Take on the monthly challenge to earn experience",
      monthlyRanking: "Climb the monthly ranking with your experience",
      faceId: "Log in with a glance using Face ID or your fingerprint",
      soon: "Soon",
    },
    // Face ID / fingerprint / Windows Hello (passkeys)
    passkey: {
      loginButton: "Log in with Face ID / fingerprint",
      toggle: "Turn on Face ID / fingerprint on this device",
      toggleHint:
        "To log in without a password next time. Your face and fingerprint never leave your phone.",
      activating: "Turning on Face ID…",
      activated:
        "Face ID is on: next time, log in with a glance or your fingerprint.",
      notActivated:
        "You're logged in, but Face ID wasn't turned on. You can try again with the switch next time you log in.",
      sectionTitle: "Face ID / fingerprint",
      activeHere: "On for this device.",
      devices: "Registered devices",
      unnamedDevice: "Device",
      addedOn: "added on {date}",
      remove: "Remove",
      confirmRemove:
        "Remove this device? It won't be able to log in with Face ID anymore.",
    },
    deleted:
      "Your account has been deleted from the server. Your data stays on this device.",
    delete: {
      title: "Delete my account",
      intro:
        "Your account (email, password, Face ID devices) will be erased from the server for good. Your planning and your license stay on this device.",
      submit: "Delete for good",
      confirm: "Delete your account for good? This can't be undone.",
    },
    forgot: {
      title: "Forgotten password",
      intro:
        "Enter your account's email: you'll get a link to choose a new password.",
      submit: "Send me the link",
      sent: "If an account exists for {email}, an email is on its way. The link is valid for 1 hour. Remember to check your spam folder.",
    },
    reset: {
      title: "New password",
      intro: "Choose your new password. You'll be logged in right after.",
      newPassword: "New password",
      submit: "Change password",
      missing:
        "This link is incomplete. Open the link from the email, or ask for a new one.",
      newLink: "Ask for a new link",
    },
    errors: {
      offline: "You're offline. Reconnect to the internet, then try again.",
      network: "Can't reach the server. Try again in a moment.",
      timeout:
        "The server is taking too long to answer. Try again in a moment.",
      invalidEmail: "This email isn't valid.",
      passwordTooShort: "The password must be at least 8 characters long.",
      passwordTooLong:
        "The password is too long (72 characters max, fewer with accents or emojis).",
      passwordsDiffer: "The two passwords don't match.",
      emailTaken:
        "An account already exists with this email. Log in, or use “Forgot your password?”.",
      invalidCredentials: "Wrong email or password.",
      wrongPassword: "Wrong password.",
      invalidResetLink:
        "This link is no longer valid (expired or already used). Ask for a new link.",
      tooManyAttempts:
        "Too many attempts. Wait 15 minutes before trying again.",
      emailUnavailable: "Sending emails isn't available yet. Try again later.",
      unauthorized: "Your session has expired. Log in again.",
      serverError: "The server ran into a problem. Try again in a moment.",
      unknown: "Something went wrong. Try again.",
      passkeyCancelled: "Face ID was cancelled.",
      passkeyExists: "Face ID is already on for this device.",
      passkeyFailed: "Face ID didn't work on this device.",
      passkeyRejected: "The server refused this Face ID key. Try again.",
      passkeyTaken: "This Face ID key is already linked to another account.",
      unknownPasskey:
        "This Face ID key doesn't match any account (deleted?). Log in with your email and password.",
      tooManyPasskeys:
        "Too many registered devices (10 max). Remove one first.",
    },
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
    legalNav: "Legal information",
    aboutLink: "About",
    legalLink: "Legal notice",
    privacyLink: "Privacy (GDPR)",
    reportIssue: "Report a problem",
    newTab: "(opens GitHub in a new tab)",
  },
  // Problem report (pre-filled GitHub issue)
  issue: {
    title: "[Bug] ",
    // Trame du message, une ligne par élément (jointes avec des retours à la ligne)
    body: [
      "**What happens:**",
      "",
      "",
      "**What I expected:**",
      "",
      "",
      "**How to reproduce it (steps):**",
      "1. ",
      "2. ",
      "",
      "---",
      "Page: {page}",
      "Device: {device}",
    ],
  },
  // "Legal notice" and "Privacy (GDPR)" pages, opened from the footer
  about: {
    title: "About",
    intro:
      "Aura Training is a free training log for streetlifting, powerlifting and bodybuilding, inspired by hunter licenses and Nen.",
    creatorTitle: "The creator",
    creatorText:
      "This emblem and title are reserved for the creator of Aura Training: they can't be unlocked with challenges.",
    projectTitle: "The project",
    project: [
      "Aura Training is a personal, ad-free and non-commercial project. It is designed for phones first and can be installed like an app.",
      "Your data (profile, planning, photo) stays in your browser. An account is optional and only keeps your email and encrypted password.",
    ],
    contactTitle: "An idea, a bug?",
    contact:
      "Your feedback helps improve the site. You can report a problem or suggest an idea on GitHub (free account).",
  },
  legalPages: {
    back: "Back to the app",
    updated: "Last updated: December 15, 2026",
    // Privacy page checkbox
    analytics: {
      title: "Your choice for statistics",
      label: "Take part in anonymous usage statistics",
      on: "Thanks! Your actions are counted anonymously to improve the app.",
      off: "No statistics are sent from this browser.",
    },
    otherPages: "Other legal information",
    legal: {
      title: "Legal notice",
      sections: [
        {
          title: "Publisher",
          paragraphs: [
            "Aura Training is a personal, non-commercial project published by a private individual under the pseudonym “Moldu77”.",
            "As allowed by article 6, III, 2 of French law no. 2004-575 of June 21, 2004 (LCEN), the publisher, who does not act professionally, does not publish their identity. Their contact details are known to the host.",
            "Publication director: the publisher (Moldu77).",
          ],
        },
        {
          title: "Contact",
          paragraphs: [
            "For any question, report or request, open an issue on the project repository: https://github.com/Moldu77/Aura-Training/issues",
          ],
        },
        {
          title: "Host",
          paragraphs: [
            "The site is hosted by GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA: https://github.com",
            "Accounts (optional) are handled by the Aura Training server, hosted by Render Services, Inc., San Francisco, USA (https://render.com), with a MongoDB Atlas database from MongoDB, Inc., New York, USA (https://www.mongodb.com).",
          ],
        },
        {
          title: "Intellectual property",
          paragraphs: [
            "The source code of the site is public on GitHub. The texts, design, logo and emblems of Aura Training belong to the publisher: copying them without permission is not allowed.",
            "Rank references come from public rankings: Official Streetlifting (https://rankings.officialstreetlifting.com/) and OpenIPF (https://www.openipf.org/). This data remains the property of its authors.",
            "The photos and content you add in the app remain yours. They only leave your device to be synced with your account, if you have one.",
          ],
        },
        {
          title: "Liability",
          paragraphs: [
            "Stats, ranks and titles are given for information and motivation only. They do not replace the advice of a doctor or a coach. You train at your own risk: listen to your body and get support when needed.",
            "The publisher does their best to keep the site working and its information accurate, without being able to guarantee it, and is not responsible for the content of external sites linked from here.",
            'If you create an account, keep your password to yourself and choose one you do not use anywhere else. Features marked "Soon" (ranking, monthly challenges) are in progress: no release date is guaranteed.',
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy and personal data (GDPR)",
      intro:
        "In short: without an account, your training data stays on your device. An account is optional: if you create one, a copy of your data is kept on the Aura Training server so you can find it on all your devices. The publisher does not sell any of your information. Only anonymous usage statistics are counted, and you can refuse them (at the bottom of this page).",
      sections: [
        {
          title: "Data controller",
          paragraphs: [
            "The publisher of the site (see the legal notice), reachable at https://github.com/Moldu77/Aura-Training/issues",
          ],
        },
        {
          title: "Data used by the app",
          paragraphs: [
            "Profile: nickname, age, height, weight, sex, discipline, photo and records (PRs).",
            "Training: schedule, sessions, loads, RPE, runs, unlocked challenges and titles.",
            "Settings: language, theme, displayed day, Google Sheets link and automatic import option.",
            "Sex and weight are only used to pick your class when computing your ranks (see the ⓘ button in the profile). Nothing is sent anywhere.",
          ],
        },
        {
          title: "Where is it stored?",
          paragraphs: [
            "Your profile, photo and training are stored only in your browser's local storage (localStorage), on your device. They are never sent to the publisher, and they are specific to each device and browser.",
            'If you have an account, a copy is also kept on the server for syncing (see "Account" below).',
            "This storage is needed for the app to work, so it does not require consent (article 82 of the French Data Protection Act).",
          ],
        },
        {
          title: "Account (optional)",
          paragraphs: [
            "If you create an account, the Aura Training server saves: your email, your password encrypted with bcrypt (nobody can read it back, not even the publisher), the account creation date and the date of your last password change.",
            'If you turn on Face ID or fingerprint, it also keeps, for each device: its public key, its name (for example "iPhone"), the date it was added and the date of its last login. Your face and fingerprint never leave your phone: the phone checks them itself.',
            'Temporary data: the encrypted fingerprint of a "Forgot your password?" link (erased once used or after 1 hour) and the one-time Face ID codes (erased after 5 minutes).',
            "Security: to block hacking attempts, the server counts login attempts per IP address. This counter stays in memory for 15 minutes at most and is not saved in the database.",
            'Your email is only used to log you in and to send you the "Forgot your password?" link. No newsletter, no ads.',
            "Sync: so you can find your data on all your devices, the server keeps a copy of your profile, your photo, your planning, your progress (challenges, titles, emblems) and your settings (theme, language, Google Sheets link and automatic import). The photo is re-encoded by the server, without its metadata (GPS location, phone model).",
            "Sync only works while you are logged in: once logged out, nothing is sent anymore, and your data stays on this device.",
            "Legal basis: providing the service you ask for by creating an account (article 6.1.b of the GDPR). On your device, the login is kept in local storage for 30 days at most.",
          ],
        },
        {
          title: "Cookies and analytics",
          paragraphs: [
            "No cookies, no ads, no advertising trackers.",
            'Anonymous analytics with Umami (https://umami.is), an open-source, cookie-free tool. It counts page views and a few actions to learn what is useful in the app: guide steps, ticked sets, "Done" sessions, Google Sheets, PDF or photo imports (successful or failed, never their content), shared stories, opened ⓘ bubbles, installed app.',
            "Never sent: your nickname, photo, age, weight, sex, records, plan or sheet link. Umami does not keep your IP address and cannot recognize you.",
            'Your browser\'s "Do Not Track" setting is respected. You can also refuse these statistics at any time with the checkbox at the bottom of this page.',
          ],
        },
        {
          title: "Third-party services",
          paragraphs: [
            "Statistics: Umami Software, Inc. (Umami Cloud service) receives the anonymous counters described above. See its policy: https://umami.is/privacy",
            'Problem report (only if you use it): the "Report a problem" link opens GitHub, where you write your own message with your GitHub account. The message is pre-filled with the page and browser type, which you can delete before sending.',
            "Account (only if you create one): the server is hosted by Render (Render Services, Inc., Frankfurt data center, Germany) and the database by MongoDB Atlas (MongoDB, Inc., data center in Europe). Both companies are American: they commit to protecting data under European rules (the European Commission's standard contractual clauses). See their policies: https://render.com/privacy and https://www.mongodb.com/legal/privacy/privacy-policy",
            '"Forgot your password?" email (only if you ask for it): it is sent by Brevo (Sendinblue SAS, France), which receives your email address to do so. See its policy: https://www.brevo.com/legal/privacypolicy/',
            "Hosting: like any website, GitHub Pages receives technical data (IP address, browser) to serve pages and keep them secure. See GitHub's policy: https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement",
            "Google Sheets import (only if you use it): your browser downloads your sheet directly from Google, which then receives your IP address. See Google's policy: https://policies.google.com/privacy",
            "PDF or photo import (only if you use it): the file is read on your device and never sent anywhere. The first time, the photo reading tool (Tesseract) is downloaded from jsDelivr, which then receives your IP address. See its policy: https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net",
            "Story sharing (only if you use it): the image is created on your device and only sent to the social network you choose (Instagram, TikTok, Facebook), under its own rules.",
          ],
        },
        {
          title: "Retention",
          paragraphs: [
            "Your data stays on your device until you delete it. Safari may delete the data of a site that is not installed after 7 days without a visit.",
            'Account: kept on the server until you delete it. A "Forgot your password?" link expires after 1 hour. On your device, the login expires after 30 days, and changing your password logs out all your other devices.',
          ],
        },
        {
          title: "Your rights",
          paragraphs: [
            "The GDPR gives you the right to access, correct, delete and retrieve your data. Since it is on your device, you do it yourself: “Edit profile” to correct it, “Reset all data” at the bottom of the page (or your browser settings) to delete it.",
            'Account: the Account page shows your email and your Face ID / fingerprint devices; "Remove" deletes a device, and "Delete my account" erases the account from the server for good, with everything it holds (synced data, photo and devices included).',
            "For any question, contact the publisher (see above). You can also file a complaint with the CNIL, the French data protection authority: https://www.cnil.fr",
          ],
        },
      ],
    },
  },
  // Secret code of the "Chairman of the Order" status
  adminCode: {
    title: "Secret code",
    label: "Architect code",
    submit: "Confirm",
    errors: {
      wrong: "Wrong code.",
      notSet: "No code has been set for this version of the app.",
      unavailable:
        "This browser cannot check the code here (an https address is needed).",
    },
  },
  // Sync with the account (hooks/useSync.js)
  sync: {
    status: {
      idle: "Sync ready",
      syncing: "Syncing…",
      synced: "Your data is up to date on your account",
      offline: "Offline: your changes will be sent when you're back online",
      error: "Sync failed, trying again in 30 seconds",
      choice: "Sync paused: choose which data to keep",
    },
    at: "(at {time})",
    now: "Sync now",
    choose: "Choose",
    choice: {
      title: "This account already has data",
      intro:
        "This device and your account each have a profile and a schedule. Which ones do you want to keep? The others will be replaced.",
      remoteTitle: "On your account",
      localTitle: "On this device",
      pseudo: "Nickname: {pseudo}",
      weeks: { one: "{n} week of schedule", other: "{n} weeks of schedule" },
      sessions: { one: "{n} session done", other: "{n} sessions done" },
      keepRemote: "Keep the account's",
      keepLocal: "Keep this device's",
      note: "Either way, unlocked challenges, titles and emblems are added together: nothing is lost.",
    },
  },
  // Welcome modal (first time the app is opened)
  welcome: {
    title: "Welcome to the Order!",
    haveAccount: "Already have an account?",
    login: "Log in to get your card and schedule back",
    stepCount: "Step {n} of {total}",
    stepsLabel: "Guide steps",
    goToStep: "Go to step {n}",
    previous: "← Previous",
    next: "Next →",
    finish: "Done",
    // "Install the app" line of the 1st slide, with its "i" bubble
    install: {
      text: "Install the app on your phone: it opens full screen and even works offline.",
      button: "How to install the app on iPhone or Android",
      title: "Install the app on your phone",
      iphoneTitle: "iPhone (Safari)",
      iphone: [
        "Open the site in Safari.",
        "Tap the Share button (the square with an arrow pointing up).",
        'Choose "Add to Home Screen", then "Add".',
      ],
      androidTitle: "Android (Chrome)",
      android: [
        "Open the site in Chrome.",
        'Tap "Install app" at the top of the page, or the ⋮ menu then "Install app" (or "Add to Home screen").',
        'Confirm with "Install".',
      ],
      after:
        "The Aura Training icon appears on your home screen. Your data stays the same, and on iPhone the installed app keeps it even after a long time without a visit.",
    },
    steps: {
      app: {
        title: "1. What is Aura Training?",
        points: [
          "Your training log, character-sheet style: streetlifting, powerlifting or bodybuilding, and running.",
          "Your license gathers your photo, info, records and rank.",
          "Your data stays on your device. An account is optional: sign in with one touch using Face ID or your fingerprint. It also keeps your data on all your devices. Coming soon: the ranking and monthly challenges.",
          "On a phone, the ☰ menu at the top of the screen leads to the Training and Dashboard pages, and to your account login.",
        ],
      },
      planning: {
        title: "2. Follow your schedule (Training page)",
        points: [
          "Pick your week, then your day with the Mon… Sun tabs. Nothing changes on its own.",
          "For each exercise: planned sets, reps, load and RPE, then your actual reps, load and RPE.",
          "Tick each finished set, then “Done” when the session is over. You can share it as a story.",
          "You can also import your program from Google Sheets, a PDF or a photo.",
        ],
      },
      hunter: {
        title: "3. Rank up (Dashboard page)",
        points: [
          "Your sessions compute your aura stats (Flow, Stillness, Surge, Signature) and your type.",
          "Your PRs are compared with the world rankings of your class: your rank goes from E to S.",
          "Your progress unlocks titles, emblems and 12 challenges: what you earn stays yours.",
          "Last step: create your profile card!",
        ],
      },
    },
    card: {
      title: "4. Create your profile card",
      intro:
        "Here is your license: tap a field to fill it in. You can change everything later from the dashboard.",
      missing: "Still to fill in: {fields}.",
      ready: "Your card is ready! Tap “Done” to open your dashboard.",
      chooseDiscipline: "Choose your discipline to enter your records.",
    },
  },

  // Unités qui changent au pluriel
  units: {
    session: { one: "{n} session", other: "{n} sessions" },
    set: { one: "{n} set", other: "{n} sets" },
    rep: { one: "{n} rep", other: "{n} reps" },
    exercise: { one: "{n} exercise", other: "{n} exercises" },
    years: { one: "{n} year", other: "{n} years" },
    yearsShort: "yrs",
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
      name: "Might",
      alt: "Puissance",
      divination: "Raw power: your loads lead the way.",
    },
    transmutation: {
      name: "Versatility",
      alt: "Polyvalence",
      divination: "You train with lots of different exercises.",
    },
    conjuration: {
      name: "Discipline",
      alt: "Discipline",
      divination: "You do everything planned, at the planned load.",
    },
    specialization: {
      name: "Transcendence",
      alt: "Transcendance",
      divination: "Something unique: you are strong everywhere.",
    },
    manipulation: {
      name: "Control",
      alt: "Contrôle",
      divination:
        "You stick to the planned RPE: your effort matches the program.",
    },
    emission: {
      name: "Stamina",
      alt: "Endurance",
      divination: "Your aura reaches far, like your runs.",
    },
  },

  profileCard: {
    title: "Tracker profile",
    pseudo: "Nickname",
    age: "Age",
    height: "Height",
    weight: "Weight",
    discipline: "Discipline",
    photoOf: "Profile photo of {name}",
    photo: "Profile photo",
    badge: "Discipline: {name}",
    rank: "Tracker rank",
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
    reframePicture: "Reframe the picture",
    cropTitle: "Position your picture",
    cropConfirm: "Confirm",
    wrongFile: "Please choose a picture (JPEG, PNG, WebP…).",
    photoFormat:
      "This picture format can't be read here. Please choose a JPEG or PNG picture " +
      "(on iPhone: Settings → Camera → Formats → Most Compatible).",
    pseudo: "Nickname",
    age: "Age",
    height: "Height (cm)",
    weight: "Weight (kg)",
    sport: "What's your sport?",
    recordsLegend: "Personal records (kg)",
    referenceClass:
      "Weight to reach for each rank ({sex} {weightClass} kg). Only the PR can be filled in.",
    ladder: {
      you: "You: {value}",
      gauge: "{movement} gauge",
      noPr: "Enter your PR to see your rank.",
      next: "Rank {rank} · next: {next} at {value} ({diff} to go)",
      top: "Rank S: world top 10 level of your class!",
    },
    referenceMissing:
      "Enter your sex and weight to see the weight to reach for each rank.",
    fixedGoal: "No official ranking: fixed goal of {goal}.",
    sex: "Sex",
    sexes: { male: "Male", female: "Female" },
    sexesPlural: { male: "men", female: "women" },
    sexInfo: {
      button: "Why enter your sex? Explanation and sources",
      title: "Why sex and bodyweight?",
      why:
        "Your PRs are compared with the official world rankings. In competition, men and " +
        "women are ranked separately, and by weight class: the same lift is not worth " +
        "the same depending on sex and bodyweight.",
      how:
        "Your sex and weight pick the right class (for example men -80 kg). They are " +
        "only used for this and stay on your device.",
      levels:
        "Rank S: world top 10 of your class. A: top 10% of ranked athletes. B: top 25%. " +
        "C: half of them. D: an athlete starting in competition.",
      sources: "Sources",
      streetlifting: "Streetlifting: Official Streetlifting rankings",
      powerlifting: "Powerlifting: OpenIPF (IPF, drug-tested, raw)",
      bodybuilding:
        "Bodybuilding: no strength ranking, so OpenIPF is used for squat, bench press " +
        "and deadlift; the overhead press keeps your own goal.",
    },
    hintNoDiscipline: "Choose a discipline to enter your records.",
    hintWeighted: "Weighted movements: enter the added weight (10 = +10 kg).",
    hintBest: "Enter your best lift for each movement.",
    pr: "PR",
    prAria: "{movement} PR",
    sessionsGoal: "Sessions per week goal (Flow)",
    distanceGoal: "Weekly running distance goal, km (Stamina, 0 = no running)",
    repsGoal: "Weekly reps goal (Stamina when there is no running)",
    save: "Save",
    errors: {
      sex: "Enter your sex (it picks the reference rankings).",
      pseudo: "Please enter your nickname.",
      discipline: "Please choose a discipline.",
      negative: "Age, height, weight and goals cannot be negative.",
      notNumbers: "PRs must be numbers (for example 37.5 or 37,5).",
    },
  },

  sessions: {
    title: "Training sessions",
    previousWeek: "Previous week",
    nextWeek: "Next week",
    chooseWeek: "Choose a week",
    weekOption: "Week {n} / {total}",
    addWeek: "+ Add a week",
    copyWeek: "Copy current week",
    deleteWeek: "Delete current week",
    confirmDelete: "Delete week {week} and all its sessions?",
    confirmDeleteRenumber:
      "Delete week {week} and all its sessions? The following weeks move up one " +
      "number (week {next} becomes week {week}).",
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
    actualReps: "Actual reps",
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
    loadSign: "{field}: switch to a negative (band) or positive load",
    loadSignHint:
      "Negative load = band assistance (e.g. -15 kg). Tap to switch the sign.",
    // "i" bubble and example for dips, pull-ups and muscle-ups
    loadAssist: {
      placeholder: "e.g. -15",
      button: "Why a negative load?",
      title: "Negative load = band",
      what: "On dips, pull-ups (overhand or chin-ups) and muscle-ups, a band can help you: write it as a negative load. -15 = the band takes about 15 kg of bodyweight off.",
      how: 'The ± button switches the load sign (15 ↔ -15), handy if your keyboard has no "−".',
      stats:
        "Going from -15 to -10 means less help: it counts as progress. A negative load counts as 0 kg in the lifted volume.",
    },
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
    toRun: "{name}: strength exercise. Change it into a run",
    toStrength: "{name}: run. Change it into a strength exercise",
    // Explanation window for the 🏋️ ⇄ / 🏃 ⇄ button (shown until the box is ticked)
    kindHelp: {
      title: "Strength or run?",
      button:
        "The 🏋️ ⇄ or 🏃 ⇄ button shows the exercise type: strength or running. It lets you change it.",
      toRun:
        "“{name}” will become a run: the fields become distance, pace and RPE.",
      toStrength:
        "“{name}” will become a strength exercise again: sets, reps, load and RPE.",
      kept: "Nothing is lost: the values of the other type are kept, and tapping again brings them back. Ticked sets start over.",
      hide: "Don't show this again",
      cancel: "Cancel",
      confirmRun: "🏃 Change into a run",
      confirmStrength: "🏋️ Change into strength",
    },
  },

  import: {
    button: "Import my session",
    chooseTitle: "Import my session",
    chooseIntro: "Where is your session from?",
    sheets: "Google Sheets",
    sheetsText:
      "Your program in a Google spreadsheet, to re-import when it changes.",
    pdf: "PDF",
    pdfText: "A program as a PDF: sent by your coach, exported from a website…",
    photo: "Photo",
    photoText:
      "A photo or screenshot of your session (sharp text, good lighting).",
    privacy:
      "The PDF or photo is read on your device: it is never sent anywhere.",
    readingPdf: "Reading the PDF…",
    loadingTools: "Getting ready to read… (the first time can take a moment)",
    readingPhoto: "Reading the photo… {percent}%",
    previewTitle: "Check the import",
    previewIntro:
      "{exercises} found. Check before importing: you can edit everything afterwards.",
    weekLabel: "Import into",
    currentWeek: "The current week (week {n})",
    newWeek: "A new week",
    dayLabel: "Day for these exercises",
    ignored: {
      one: "{n} line not recognized",
      other: "{n} lines not recognized",
    },
    editLater:
      "Tip: one exercise per line, for example “Squat 4x8 100kg RPE 8”, is recognized best.",
    cancel: "Cancel",
    submit: "Import",
    confirmReplace:
      "The sessions already written on those days will be replaced ({days}). Continue?",
    done: "Imported: {exercises} into week {week} ({days}).",
    errors: {
      noText:
        "This PDF only contains images (it is a scan). Take a screenshot and choose Photo.",
      noExercise:
        "No exercise found. Best: one exercise per line, for example “Squat 4x8 100kg RPE 8”.",
      offline:
        "No connection: the reading tool has to be downloaded the first time.",
      failed: "This file cannot be read. Try another one.",
    },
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
    title: "Tracker stats",
    auraType: "Aura type",
    // Stats block tabs on phones
    tabs: {
      label: "Stats sections",
      aura: "Aura",
      pillars: "Pillars",
      lifts: "Lifts",
    },
    typesDetail: "All 6 types in detail",
    auraLevel: "Aura level {n} · rank {rank}",
    efficiency: "eff. {n}%",
    principles: "The 4 Pillars of Aura",
    // Names of the 4 pillars (gauges, "Aura Gauge" sticker)
    principleNames: {
      ten: "Flow",
      zetsu: "Stillness",
      ren: "Surge",
      hatsu: "Signature",
    },
    smoothed: {
      one: "Flow, Stillness and Surge: shown week only (no history yet).",
      other:
        "Flow, Stillness and Surge: smoothed over {n} weeks (40% this week, 60% the previous ones).",
    },
    tenDetail: "{done} session(s) done / {goal}",
    zetsuDetail: "{mastered}/{total} sets under control",
    renDetail: "load {load}% of PR · RPE {rpe}%",
    mainLifts: "Main lifts",
    prGoal: "(PR / S level of your class)",
    refClass: "ref. {weightClass} kg",
    help: "How is the aura calculated?",
    gaugeValue: "{n}%, rank {rank}",
    hexagon: "Aura hexagon",
    tooltip: "{name} ({alt}): {score}% · efficiency {efficiency}%",
  },

  titles: {
    main: {
      floorMaster: "Arena Sovereign",
      nenMaster: "Aura Master",
      licensed: "Certified Tracker",
      provisional: "Iron Initiate",
      candidate: "Guild Aspirant",
    },
    // Same titles for a "Female" profile (English titles are already neutral)
    mainFemale: {
      floorMaster: "Arena Sovereign",
      nenMaster: "Aura Master",
      licensed: "Certified Tracker",
      provisional: "Iron Initiate",
      candidate: "Guild Aspirant",
    },
    stars: { one: "{n} star", other: "{n} stars" },
    // Creator's secret status (license)
    admin: {
      title: "Supreme Architect",
      titleFemale: "Supreme Architect",
      specialty: "Creator & Founder",
      specialtyFemale: "Creator & Founder",
      rank: "Status: Supreme Architect of the Order of Trackers",
      rankFemale: "Status: Supreme Architect of the Order of Trackers",
    },
    // Condition to unlock each title ("Titles, emblems & challenges" modal)
    conditions: {
      candidate: "To start with.",
      provisional: 'At least 2 complete weeks (every session "Done").',
      licensed: "Flow ≥ 50 and Stillness ≥ 50.",
      nenMaster: "Aura level ≥ 75, Surge ≥ 70 and Signature ≥ 70.",
      floorMaster: "Rank A or S and Signature ≥ 90.",
    },
  },

  titlesModal: {
    title: "Titles, emblems & challenges",
    titlesLegend: "Your Tracker title",
    titlesHint:
      "Choose the title shown on your license. A title reached once stays unlocked, even if your stats drop.",
    auto: "Automatic",
    autoDesc: "Your best title right now: {title}.",
    current: "current",
    emblemsLegend: "Your emblem",
    emblemsHint:
      "Choose the emblem shown on your license. Each rank you reach unlocks its emblem (and the ones below), forever.",
    autoEmblemDesc: "The one of your current rank: {rank}.",
    autoLegendDesc: "The Crown of the Twelve, all 12 challenges completed.",
    adminEmblem: "Shown on your license while the Architect status is on.",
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
      admin: "Architect's heart",
      legend: "Crown of the Twelve",
    },
    start: "From the start.",
    condition: "Reach rank {rank}.",
    legendCondition: "Complete the {n} Order challenges.",
  },
  // "i" bubble next to "Your emblem"
  emblemsInfo: {
    button: "How to unlock emblems",
    title: "How do you get an emblem?",
    ranks:
      "Rank emblems (E to S): your rank depends on your level, computed from your stats. Reaching a rank unlocks its emblem and all the ones below. E is given from the start.",
    forever:
      "An unlocked emblem stays unlocked forever, even if your rank drops later.",
    legend:
      "Crown of the Twelve: the special emblem, only for those who complete the 12 Order challenges (list below).",
    auto: '"Automatic" shows the emblem of your current rank, or the Crown of the Twelve as soon as it is unlocked.',
  },

  challengesPanel: {
    title: "Order challenges",
    count: "({n} / {total})",
    unlocked: "unlocked",
    locked: "locked",
  },

  challenges: {
    week_perfect: {
      name: "Endurance Trial",
      text: 'Every planned session of a week ticked "Done".',
    },
    streak_4w: {
      name: "Arena Ascension",
      text: '4 weeks in a row with at least 3 "Done" sessions.',
    },
    zetsu_master: {
      name: "Master of Stillness",
      text: 'Stillness at 90% or more over a week with at least 3 "Done" sessions.',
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
      name: "Training Grounds",
      text: 'A "Done" session with at least 20 ticked sets.',
    },
    vow_condition: {
      name: "Oath of Strength",
      text: 'A "Done" session with an average actual RPE of 8.5 or more.',
    },
    new_pr: {
      name: "New Personal Record",
      text: 'Beat a previous PR on a main lift (in "Edit profile").',
    },
    nen_versatility: {
      name: "Aura Versatility",
      text: "At least 3 main lifts at rank A (75%).",
    },
    hatsu_awakening: {
      name: "Signature Awakening",
      text: "One main lift at S level: the world top 10 of your class.",
    },
    chimera_force: {
      name: "Titan Force",
      text: '10,000 kg lifted (reps × actual load) in a single "Done" session.',
    },
  },

  // Modale « How is the aura calculated? » : term en gras, puis le texte
  nenHelp: {
    title: "How is the aura calculated?",
    dataText:
      'Calculations use the ticked sets. Empty "actual" reps, load or RPE count as the ' +
      'planned value. A session is "closed" when its day is ticked "Done".',
    typeTitle: "Aura type",
    typeText:
      "Each aura type matches a quality of your training. Your type is the highest one. " +
      "As on the aura hexagon, you are 100% efficient in your type, 80% in the two " +
      "neighbours, 60% in the next two and 40% in the opposite one. Transcendence " +
      "stays at 0% unless it is your type.",
    types: [
      {
        term: "Might",
        text: ": average of your main lift gauges (PR compared with the world rankings of your class).",
      },
      {
        term: "Stamina",
        text: ": distance run this week ÷ your running goal. With a running goal of 0: ticked reps this week ÷ your reps goal (150 by default).",
      },
      {
        term: "Versatility",
        text: " (variety): how many different exercises you did over the last 2 weeks (at least one ticked set). An exercise repeated several times counts once. 20 different exercises = 100%, 10 = 50%.",
      },
      {
        term: "Discipline",
        text: " (sticking to your program): an exercise counts as done when all its planned sets are ticked and you lifted at least the planned load (empty actual load = planned load). Score = exercises done ÷ exercises planned this week. Example: 8 done out of 10 = 80%.",
      },
      {
        term: "Control",
        text: ' (sticking to the planned RPE): RPE rates how hard an exercise was, from 1 to 10 (10 = not one more rep possible). For each exercise done with a planned RPE, your actual RPE is compared to it. It is respected when it is within the planned range ("6-7" = 6 to 7) or within half a point ("8" = 7.5 to 8.5). Empty actual RPE = respected. Up to 3 misses in the week, you stay at 100%. From the 4th, the drop doubles with each miss: 4 misses = 95%, 5 = 90%, 6 = 80%, 7 = 60%, 8 = 20%, 9 or more = 0%. No exercise done with a planned RPE = 0%.',
      },
      {
        term: "Transcendence",
        text: ": your lowest score among the other five. It only becomes your type if all five reach 80%.",
      },
    ],
    principlesTitle: "The 4 Pillars of Aura",
    smoothingText:
      "Flow, Stillness and Surge are smoothed so they don't drop to 0 every Monday: 40% for the " +
      "shown week + 60% for the average of the 3 previous active weeks (or those that exist).",
    principles: [
      {
        term: "Flow",
        text: ' (keeping your aura, consistency): "Done" sessions ÷ your weekly sessions goal.',
      },
      {
        term: "Stillness",
        text: ' (holding your aura, fatigue management): share of ticked sets "under control", i.e. with an actual RPE no higher than the planned RPE + 0.5 (empty planned RPE = 8). No ticked set = 0.',
      },
      {
        term: "Surge",
        text: " (releasing your aura, intensity): the higher of max actual load ÷ PR (average of the main lifts done) and average actual RPE ÷ 10.",
      },
      {
        term: "Signature",
        text: " (personal ability): the gauge of your best lift, your signature technique.",
      },
    ],
    rankTitle: "Aura level and rank",
    rankText:
      "The aura level is the average of the four pillars. It gives your rank: S from " +
      "90, A from 75, B from 60, C from 40, D from 20, E below.",
    titlesTitle: "Tracker title",
    titlesText:
      'Shown on your license with your stars. By default, it is the first title whose conditions you meet. A title you reach stays unlocked, and you can pick the one to show in "Titles, emblems & challenges":',
    titles: [
      { term: "Arena Sovereign", text: ": rank A or S and Signature ≥ 90." },
      {
        term: "Aura Master",
        text: ": aura level ≥ 75, Surge ≥ 70 and Signature ≥ 70.",
      },
      { term: "Certified Tracker", text: ": Flow ≥ 50 and Stillness ≥ 50." },
      {
        term: "Iron Initiate",
        text: ': at least 2 complete weeks (every session "Done").',
      },
      { term: "Guild Aspirant", text: ": to start with." },
    ],
    starsTitle: "Stars",
    stars: [
      { term: "★", text: ": one main lift at S level and rank C or higher." },
      {
        term: "★★",
        text: ": ★, Flow ≥ 80, 8 complete weeks and 3 unlocked challenges.",
      },
      {
        term: "★★★",
        text: ": ★★, every main lift at S level and rank S.",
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
      {
        term: "XII · Crown of the Twelve",
        text: ": special emblem for completing all 12 challenges. Aurora colors and a crown of 12 gems twinkling in turn, one per challenge.",
      },
    ],
    challengesText:
      "The 12 Order challenges unlock by themselves when you complete them, and " +
      'stay unlocked. Find them in "Titles, emblems & challenges", on your license.',
  },
  story: {
    title: "Share to Story",
    templatesLabel: "Sticker template",
    templates: {
      compact: "Compact",
      license: "Tracker License",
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
    anonymous: "Tracker", // name shown when the profile has no nickname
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
