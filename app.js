(() => {
  "use strict";

  const STORAGE_KEY = "gymtracker.local.v2";
  const GROUPS = ["Chest", "Back", "Legs", "Hips / glutes", "Shoulders", "Biceps", "Triceps", "Core", "Other"];
  const WORKOUTS = {
    A: [
      { name: "Leg press", group: "Legs", reps: "8–12", cue: "Whole foot planted; comfortable depth." },
      { name: "Chest press", group: "Chest", reps: "8–12", cue: "Lower under control through a comfortable range." },
      { name: "Seated cable row", group: "Back", reps: "8–12", cue: "Stay tall and avoid rocking your torso." },
      { name: "Dumbbell Romanian deadlift", group: "Hips / glutes", reps: "8–12", cue: "Learn the hip hinge with light dumbbells; keep them near your legs." },
      { name: "Plank", group: "Core", reps: "20–40 sec", cue: "Stop while you can still keep a steady position." },
      { name: "Dumbbell incline biceps curl", group: "Biceps", reps: "10–15", cue: "Start very light and lower each rep slowly." }
    ],
    B: [
      { name: "Goblet squat", group: "Legs", reps: "8–12", cue: "Use a stable stance and a comfortable range." },
      { name: "Lat pulldown", group: "Back", reps: "8–12", cue: "Pull toward upper chest, not behind your neck." },
      { name: "Incline chest press", group: "Chest", reps: "8–12", cue: "Choose a modest incline and a controlled load." },
      { name: "Hip thrust / glute bridge", group: "Hips / glutes", reps: "8–12", cue: "Finish with glutes; don't arch your lower back." },
      { name: "Seated dumbbell press", group: "Shoulders", reps: "8–12", cue: "Use a light load and press only through a comfortable range." },
      { name: "Dumbbell lateral raise", group: "Shoulders", reps: "10–15", cue: "Use a light load and avoid swinging." },
      { name: "Cable triceps pushdown", group: "Triceps", reps: "10–15", cue: "Keep elbows near your sides and return slowly." }
    ]
  };

  const GAIN_SPLIT = {
    A: { title: "Chest + biceps", focus: "CHEST + BICEPS", offset: 0, exercises: [
      { name: "Chest press", group: "Chest", reps: "8–12", cue: "Use a comfortable range and keep 2–3 good reps in reserve." },
      { name: "Incline chest press", group: "Chest", reps: "8–12", cue: "Choose a modest incline; stop if the shoulder pinches." },
      { name: "Pec-deck chest fly", group: "Chest", reps: "10–15", cue: "Use a light load and stop at a comfortable chest stretch." },
      { name: "Incline dumbbell curl", group: "Biceps", reps: "10–15", cue: "Use light dumbbells and lower each rep slowly." },
      { name: "Hammer curl", group: "Biceps", reps: "10–15", cue: "Keep palms facing each other and elbows near your sides." },
      { name: "Concentration curl", group: "Biceps", reps: "10–15", cue: "Brace your upper arm gently on your thigh and avoid swinging." }
    ] },
    B: { title: "Back + triceps", focus: "BACK + TRICEPS", offset: 1, exercises: [
      { name: "Lat pulldown", group: "Back", reps: "8–12", cue: "Pull in front toward your upper chest; never behind your neck." },
      { name: "Seated cable row", group: "Back", reps: "8–12", cue: "Stay tall and avoid rocking your torso." },
      { name: "Chest-supported dumbbell row", group: "Back", reps: "8–12", cue: "Keep your chest on the bench and pull without shrugging." },
      { name: "Triceps pushdown", group: "Triceps", reps: "10–15", cue: "Keep elbows still and finish without locking hard." },
      { name: "Overhead triceps extension", group: "Triceps", reps: "10–15", cue: "Use a light load and a pain-free range." },
      { name: "Close-grip push-up", group: "Triceps", reps: "8–12", cue: "Use a high, stable bench to make the movement easier; keep elbows close." }
    ] },
    C: { title: "Legs + core", focus: "LEGS + CORE", offset: 3, exercises: [
      { name: "Leg press", group: "Legs", reps: "8–12", cue: "Whole foot planted; use a comfortable depth." },
      { name: "Dumbbell Romanian deadlift", group: "Legs", reps: "8–12", cue: "Keep dumbbells close and hinge with a long, neutral back; feel the hamstrings and glutes working." },
      { name: "Seated leg curl", group: "Legs", reps: "10–15", cue: "Align your knees with the machine pivot and return the weight slowly." },
      { name: "Plank", group: "Core", reps: "20–40 sec", cue: "Start from knees if needed; stop when you can no longer hold a steady position." },
      { name: "Dead bug", group: "Core", reps: "8–12 / side", cue: "Move opposite arm and leg only while your back stays steady." },
      { name: "Pallof press", group: "Core", reps: "10–12 / side", cue: "Stand side-on to the cable and resist rotation as you press." }
    ] },
    D: { title: "Shoulders", focus: "SHOULDERS", offset: 5, exercises: [
      { name: "Seated dumbbell press", group: "Shoulders", reps: "8–12", cue: "Use a light load and a comfortable range." },
      { name: "Dumbbell lateral raise", group: "Shoulders", reps: "10–15", cue: "Use very light dumbbells and avoid swinging or shrugging." },
      { name: "Face pull", group: "Shoulders", reps: "12–15", cue: "Pull the rope toward your face with elbows out and shoulders relaxed." }
    ] }
  };
  const EXERCISE_PHOTOS = {
    "Chest press": "chest-press.jpg",
    "Leg press": "leg-press.jpg",
    "Lat pulldown": "lat-pulldown.jpg",
    "Dumbbell Romanian deadlift": "dumbbell-romanian-deadlift.jpg",
    "Plank": "plank.jpg",
    "Dumbbell lateral raise": "dumbbell-lateral-raise.jpg",
    "Seated dumbbell press": "seated-dumbbell-press.jpg",
    "Incline chest press": "incline-chest-press.jpg",
    "Pec-deck chest fly": "pec-deck-chest-fly.jpg",
    "Close-grip push-up": "close-grip-push-up.jpg",
    "Chest-supported dumbbell row": "chest-supported-dumbbell-row.jpg",
    "Dumbbell incline biceps curl": "incline-dumbbell-curl.jpg",
    "Incline dumbbell curl": "incline-dumbbell-curl.jpg",
    "Hammer curl": "hammer-curl.jpg",
    "Concentration curl": "concentration-curl.jpg",
    "Seated cable row": "seated-cable-row.jpg",
    "Seated leg curl": "seated-leg-curl.jpg",
    "Dead bug": "dead-bug.jpg",
    "Pallof press": "pallof-core-press.jpg",
    "Face pull": "face-pull.jpg",
    "Cable triceps pushdown": "triceps-pushdown.jpg",
    "Triceps pushdown": "triceps-pushdown.jpg",
    "Overhead tricep extension": "overhead-triceps-extension.jpg",
    "Overhead triceps extension": "overhead-triceps-extension.jpg"
  };
  function exercisesForSession(session, profile = activeProfile()) {
    return profile.goal === "gain" ? (GAIN_SPLIT[session]?.exercises || []) : (WORKOUTS[session] || []);
  }
  function sessionTitle(session, profile = activeProfile()) {
    return profile.goal === "gain" ? (GAIN_SPLIT[session]?.title || `Workout ${session}`) : `Workout ${session}`;
  }

  const EXERCISE_STEPS = {
    "Leg press": ["Adjust the seat and start with a light load; place your whole foot on the platform, about hip-width apart.", "Brace gently and lower the platform until your knees bend comfortably while your hips and back stay against the pad.", "Push through the middle of your feet and straighten your legs without locking your knees.", "Return slowly; stop before the weight stack rests between reps."],
    "Standing calf raise": ["Stand on a flat floor or stable step with feet about hip-width apart; hold a rail or machine for balance.", "Keep knees soft and rise by pressing through the balls of both feet.", "Pause briefly near the top without rolling your ankles outward.", "Lower slowly until you feel a gentle calf stretch; use a flat floor if a step feels unstable."],
    "Face pull": ["Set a cable rope around upper-chest or face height and choose a light load.", "Stand tall, hold the rope ends, and step back until the cable is gently taut.", "Pull toward your face with elbows out and thumbs moving back; avoid shrugging or arching.", "Return slowly with control. Ask a trainer to check the setup if unsure."],
    "Pec-deck chest fly": ["Adjust the seat so the handles or pads line up around mid-chest; sit back and plant your feet.", "Hold the handles with a soft bend in your elbows and keep your shoulders relaxed.", "Bring the handles together in front of your chest without leaning or forcing a deep stretch.", "Open slowly until you feel a comfortable chest stretch; stop if the shoulder pinches."],
    "Close-grip push-up": ["Use a stable bench or fixed bar high enough that you can keep good form; place hands a little narrower than shoulder-width.", "Make a straight line from head to heels and brace gently; use a higher support or wall if needed.", "Lower your chest toward the support with elbows close to your sides and wrists comfortable.", "Press away smoothly without sagging or locking hard; stop if your wrist or shoulder hurts."],
    "Chest-supported dumbbell row": ["Set an incline bench to a modest angle and brace your chest against the pad with feet stable.", "Hold light dumbbells beneath your shoulders with arms comfortably long and neck relaxed.", "Pull elbows toward your lower ribs without lifting your chest or shrugging.", "Lower the dumbbells slowly until arms are long again; avoid swinging."],
    "Seated leg curl": ["Adjust the seat so your knees line up with the machine's pivot and the ankle pad sits just above your heels.", "Secure the thigh pad comfortably and sit with your back supported; start with a light load.", "Bend your knees to curl the pad down and back without lifting your hips.", "Return slowly to a comfortable start position and keep the weight stack controlled."],
    "Dead bug": ["Lie on your back with knees above hips and arms reaching up; gently brace so your lower back stays steady.", "Slowly extend one arm and the opposite leg only as far as you can without your back arching.", "Return to the start and alternate sides while breathing normally.", "Shorten the range or tap one heel down if you cannot keep a steady trunk position."],
    "Pallof press": ["Set a cable handle around chest height with light resistance; stand side-on with feet stable.", "Hold the handle with both hands at your chest and brace gently without holding your breath.", "Press your hands forward while keeping your chest and hips facing ahead; resist being pulled around.", "Bring hands back slowly and complete the same reps facing the other direction."],
    "Chest press": ["Set the seat so the handles line up around mid-chest; plant your feet and keep your back on the pad.", "Hold the handles with wrists straight and shoulders relaxed down.", "Press forward smoothly; stop just before your elbows lock.", "Bring the handles back slowly until your elbows reach a comfortable position beside your torso."],
    "Seated cable row": ["Sit tall with feet supported and knees slightly bent; take the handle with arms extended comfortably.", "Brace your middle and pull your elbows toward your hips without leaning back.", "Pause briefly with shoulder blades gently drawn back.", "Let the cable pull your arms forward slowly without rounding or rocking."],
    "Dumbbell Romanian deadlift": ["Stand with feet about hip-width apart, soft knees, and light dumbbells close to your thighs.", "Keep your back long; push your hips backward as the dumbbells slide down your legs.", "Stop when you feel a gentle hamstring stretch—do not chase the floor or round your back.", "Push the floor away and bring your hips forward to stand tall; do not lean back."],
    "Plank": ["Place forearms on the floor with elbows under shoulders; begin from knees if needed.", "Make a straight line from shoulders through hips; gently tighten your abdomen and glutes.", "Breathe normally and hold only while you can keep that position.", "Lower with control when your hips sag, your back arches, or you cannot breathe comfortably."],
    "Dumbbell incline biceps curl": ["Set an incline bench to a comfortable modest angle and sit back with a light dumbbell in each hand.", "Let your arms hang beside you; keep wrists neutral and shoulders relaxed.", "Bend your elbows to curl the weights without swinging or moving your upper arms forward.", "Lower slowly until your arms are comfortably straight; do not force a deep stretch."],
    "Goblet squat": ["Hold one light dumbbell close to your chest; stand with feet around shoulder-width and toes slightly turned out.", "Brace gently and sit your hips down between your feet while your knees follow the direction of your toes.", "Descend only as far as you can keep your heels down and torso steady.", "Stand by pressing through the whole foot; do not bounce at the bottom."],
    "Lat pulldown": ["Set the thigh pad snugly and hold the bar just wider than shoulder-width.", "Sit tall with a slight lean back and shoulders down; brace your abdomen.", "Pull the bar toward your upper chest by driving elbows down; never pull it behind your neck.", "Let the bar rise slowly until your arms are comfortably long, keeping control of the stack."],
    "Incline chest press": ["Set the bench or machine to a modest incline; adjust so the handles begin near upper-chest level.", "Plant your feet, keep your back supported, and set shoulders gently down and back.", "Press upward/forward smoothly along the machine's path without shrugging or locking elbows.", "Lower slowly to a comfortable stretch; stop if the shoulder pinches."],
    "Hip thrust / glute bridge": ["For a floor bridge, lie on your back with knees bent and feet hip-width apart; for a hip thrust, use a stable bench and light load.", "Brace gently and keep your ribs down before lifting.", "Press through your feet and raise your hips by squeezing your glutes.", "Stop when your body is roughly straight from shoulders to knees; lower slowly without arching your lower back."],
    "Seated dumbbell press": ["Sit with your back supported and feet planted; start with light dumbbells at shoulder height.", "Keep wrists stacked over elbows and ribs gently down.", "Press the dumbbells upward in a comfortable path without shrugging or arching your back.", "Lower under control to shoulder height or a pain-free range; ask a trainer to check setup if unsure."],
    "Dumbbell lateral raise": ["Stand or sit tall with very light dumbbells at your sides and elbows softly bent.", "Raise your arms out to the sides, leading with elbows, only as high as comfortable.", "Keep your neck relaxed; do not swing, shrug, or use momentum.", "Lower slowly to your sides."],
    "Cable triceps pushdown": ["Set the cable high and choose a light load; stand close with elbows tucked beside your ribs.", "Hold the handle with wrists straight and shoulders relaxed.", "Straighten your elbows to press the handle down without moving your upper arms.", "Return slowly until your forearms are near parallel to the floor; do not let the stack slam."],
    "Hammer curl": ["Stand or sit tall holding light dumbbells at your sides with palms facing each other.", "Keep elbows near your ribs and curl the weights toward your shoulders without swinging.", "Pause briefly while keeping wrists neutral.", "Lower slowly until arms are comfortably straight."],
    "Concentration curl": ["Sit securely with feet planted; hold a light dumbbell and brace the back of your upper arm gently against your inner thigh.", "Keep your torso still and curl the weight toward your shoulder by bending your elbow.", "Pause without twisting your wrist or shoulder.", "Lower slowly; stop before the elbow is forced into a hard lock."],
    "Front dumbbell raise": ["Stand tall with very light dumbbells in front of your thighs and elbows softly bent.", "Raise one or both arms forward only to a comfortable height, usually no higher than shoulders.", "Keep ribs down and avoid swinging or shrugging.", "Lower slowly; skip this movement if it causes shoulder discomfort or if pressing has already tired your shoulders."],
    "Overhead tricep extension": ["Use a very light dumbbell or cable; stand or sit securely with ribs down.", "Hold the weight overhead with elbows pointing mostly forward and upper arms near your ears, only as comfortable.", "Bend your elbows to lower the weight behind your head through a pain-free range.", "Straighten your elbows smoothly without flaring your ribs; stop if your shoulder or elbow hurts."]
  };
  EXERCISE_STEPS["Incline dumbbell curl"] = EXERCISE_STEPS["Dumbbell incline biceps curl"];
  EXERCISE_STEPS["Triceps pushdown"] = EXERCISE_STEPS["Cable triceps pushdown"];
  EXERCISE_STEPS["Overhead triceps extension"] = EXERCISE_STEPS["Overhead tricep extension"];

  const MEALS = {
    gain: {
      breakfast: ["2 eggs + roti + dahi or milk", "Dahi + chiura + banana + roasted chana or soy", "Milk porridge/oats + fruit + eggs or tofu"],
      lunch: ["Dal-bhat-tarkari + chicken/fish, or soy/paneer", "Rice + rajma/black-eyed peas + tarkari + dahi", "Dal-bhat + eggs or tofu + leafy saag"],
      snack: ["Banana + milk/curd + roasted chana", "Fruit + dahi + a small handful of nuts", "Boiled eggs or soybeans + fruit"],
      dinner: ["Roti or rice + dal + tarkari + eggs/tofu", "Rice + chicken/fish or soy + vegetables", "Roti + paneer/beans + saag + curd"]
    },
    loss: {
      breakfast: ["Egg and vegetable omelette + 1 roti, or tofu bhurji", "Dahi + a smaller chiura serving + fruit + roasted chana", "Chana/bean soup + fruit, or eggs with vegetables"],
      lunch: ["Dal-bhat-tarkari: more vegetables, moderate rice, plus egg/chicken/tofu", "Rajma or beans + a moderate rice serving + plenty of tarkari", "Roti + dal + leafy saag + fish/chicken or soy"],
      snack: ["One fruit + unsweetened tea", "Plain dahi or roasted chana", "Cucumber/carrot + a small handful of nuts"],
      dinner: ["Dal or soup + tarkari + egg/tofu/chicken + small rice/roti serving", "Vegetable-heavy tarkari + beans or fish + 1 roti", "Saag + dal + eggs/paneer/tofu + a modest rice serving"]
    }
  };

  const PHASES = [
    { start: 1, end: 4, name: "Learn the movements", sets: "2 working sets", effort: "Finish with about 3 good reps left" },
    { start: 5, end: 7, name: "Build gradually", sets: "2–3 working sets", effort: "Usually leave 2–3 good reps left" },
    { start: 8, end: 8, name: "Easy week", sets: "2 lighter sets", effort: "Leave 3–4 good reps left" },
    { start: 9, end: 12, name: "Keep progressing", sets: "2–3 working sets", effort: "Leave 1–3 good reps left; no max tests" }
  ];

  const app = {
    state: loadState(),
    route: location.hash.replace("#", "") || "dashboard",
    activeWeek: 1,
    checklistDate: yesterdayISO(),
    editingId: null,
    pendingExercises: null,
    pendingTitle: "",
    toastTimer: null,
    reminderTimer: null
  };

  function todayISO() {
    const date = new Date();
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function yesterdayISO() {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function mondayISO(value) {
    const date = new Date(`${value}T12:00:00`);
    if (Number.isNaN(date.getTime())) return todayISO();
    date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function tomorrowISO() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function defaultProfiles() {
    return [
      { id: "muscle", label: "Muscle gain", goal: "gain", weightKg: "", heightCm: "", startDate: tomorrowISO() },
      { id: "fatloss", label: "Weight loss", goal: "loss", weightKg: "", heightCm: "", startDate: tomorrowISO() }
    ];
  }
  function cleanProfile(profile, fallback) {
    const id = fallback.id;
    return {
      id,
      label: fallback.label,
      goal: fallback.goal,
      weightKg: String(profile?.weightKg ?? profile?.weight ?? fallback.weightKg ?? ""),
      heightCm: String(profile?.heightCm ?? profile?.height ?? fallback.heightCm ?? ""),
      startDate: mondayISO(typeof profile?.startDate === "string" ? profile.startDate : (fallback.startDate || todayISO()))
    };
  }
  function validLog(log) {
    return log && typeof log.id === "string" && typeof log.date === "string" && typeof log.title === "string" && Array.isArray(log.exercises);
  }
  function loadState() {
    const defaults = defaultProfiles();
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem("gymtracker.local.v1") || "null");
      const old = parsed || {};
      const profilesIn = Array.isArray(old.profiles) ? old.profiles : [];
      const profiles = defaults.map((fallback) => cleanProfile(profilesIn.find((item) => item.id === fallback.id), fallback));
      const logs = Array.isArray(old.logs) ? old.logs.filter(validLog).map((log) => ({ ...log, profileId: log.profileId === "fatloss" ? "fatloss" : (log.profileId === "muscle" ? "muscle" : "muscle") })) : [];
      const reminders = old.reminders || {};
      return {
        version: 2,
        profiles,
        activeProfileId: old.activeProfileId === "fatloss" ? "fatloss" : "muscle",
        logs,
        checklists: old.checklists && typeof old.checklists === "object" ? old.checklists : {},
        reminders: { enabled: reminders.enabled === true, time: /^\d{2}:\d{2}$/.test(reminders.time || "") ? reminders.time : "20:00", lastAlertDate: reminders.lastAlertDate || "" }
      };
    } catch (_) {
      return { version: 2, profiles: defaults, activeProfileId: "muscle", logs: [], checklists: {}, reminders: { enabled: false, time: "20:00", lastAlertDate: "" } };
    }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(app.state)); return true; }
    catch (_) { showToast("This browser could not save. Download a backup and check its storage settings."); return false; }
  }
  function activeProfile() { return app.state.profiles.find((profile) => profile.id === app.state.activeProfileId) || app.state.profiles[0]; }
  function profileById(id) { return app.state.profiles.find((profile) => profile.id === id) || activeProfile(); }
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  }
  function uid() { return (globalThis.crypto && crypto.randomUUID) ? crypto.randomUUID() : `w-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`; }
  function formatDate(value, options = { weekday: "short", month: "short", day: "numeric" }) {
    if (!value) return "—";
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, options);
  }
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(app.toastTimer);
    app.toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
  }
  function routeTo(route) {
    app.route = route;
    if (location.hash !== `#${route}`) history.replaceState(null, "", `#${route}`);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function dayOffset(date, startDate) {
    const [year, month, day] = String(date).split("-").map(Number);
    const [startYear, startMonth, startDay] = String(startDate).split("-").map(Number);
    if (![year, month, day, startYear, startMonth, startDay].every(Number.isFinite)) return 0;
    return Math.round((Date.UTC(year, month - 1, day) - Date.UTC(startYear, startMonth - 1, startDay)) / 86400000);
  }
  function addDaysISO(date, days) {
    const value = new Date(`${date}T12:00:00`);
    value.setDate(value.getDate() + days);
    return new Date(value.getTime() - value.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function currentWeek(profile = activeProfile(), date = todayISO()) {
    const elapsed = Math.max(0, dayOffset(date, profile.startDate || todayISO()));
    return Math.max(1, Math.min(12, Math.floor(elapsed / 7) + 1));
  }
  function weekTemplate(week) { return week % 2 === 1 ? ["A", "B", "A"] : ["B", "A", "B"]; }
  function phaseFor(week) { return PHASES.find((phase) => week >= phase.start && week <= phase.end) || PHASES[0]; }
  function setsFor(week, exercise, profile = activeProfile()) {
    if (week === 8) return 2;
    if (profile.goal === "gain") return 3;
    if (["Biceps", "Triceps", "Core"].includes(exercise.group)) return week >= 5 && week < 8 ? 2 : 2;
    return week >= 9 ? 3 : (week >= 5 ? 2 : 2);
  }
  function setPrescription(profile, week) {
    return profile.goal === "gain" ? (week === 8 ? "2 lighter sets" : "3 working sets") : phaseFor(week).sets;
  }
  function sessionForDate(date, profile = activeProfile()) {
    const elapsed = dayOffset(date, profile.startDate || todayISO());
    if (elapsed < 0) return null;
    const dayInWeek = elapsed % 7;
    if (profile.goal === "gain") {
      return Object.keys(GAIN_SPLIT).find((key) => GAIN_SPLIT[key].offset === dayInWeek) || null;
    }
    if (![0, 2, 4].includes(dayInWeek)) return null;
    return weekTemplate(currentWeek(profile, date))[dayInWeek / 2];
  }
  function movementForDate(date, profile = activeProfile()) {
    const elapsed = dayOffset(date, profile.startDate || todayISO());
    if (elapsed < 0) return false;
    return profile.goal === "gain" ? [2, 4].includes(elapsed % 7) : [1, 3, 5].includes(elapsed % 7);
  }
  function menuForDate(profile, date) {
    const weekday = new Date(`${date}T12:00:00`).getDay();
    const menu = MEALS[profile.goal] || MEALS.gain;
    return Object.fromEntries(Object.entries(menu).map(([meal, options]) => [meal, options[(weekday + (meal.length % options.length)) % options.length]]));
  }
  function tasksFor(date = todayISO(), profile = activeProfile()) {
    if (dayOffset(date, profile.startDate || todayISO()) < 0) return [];
    const menu = menuForDate(profile, date);
    const tasks = [];
    const session = sessionForDate(date, profile);
    if (session) {
      tasks.push({ id: `workout-${session}`, type: "workout", label: sessionTitle(session, profile), detail: `${exercisesForSession(session, profile).length} movements · about 45–60 min including rests`, session });
    } else if (movementForDate(date, profile)) {
      tasks.push(profile.goal === "loss"
        ? { id: "walk", type: "activity", label: "Brisk walk", detail: "15–25 min at a pace you can sustain; you should still be able to talk." }
        : { id: "recovery", type: "activity", label: "Easy recovery walk or mobility", detail: "10–20 min gently; if tired or sore, take extra rest instead." });
    } else {
      tasks.push({ id: "rest", type: "activity", label: "Planned rest day", detail: "No workout today—recovery is part of the plan. Check this off as your planned rest." });
    }
    tasks.push({ id: "breakfast", type: "meal", label: "Breakfast", detail: menu.breakfast });
    tasks.push({ id: "lunch", type: "meal", label: "Lunch", detail: menu.lunch });
    tasks.push({ id: "snack", type: "meal", label: "Planned snack", detail: menu.snack });
    tasks.push({ id: "dinner", type: "meal", label: "Dinner", detail: menu.dinner });
    return tasks;
  }
  function checkState(date, profileId) {
    if (!app.state.checklists[date]) app.state.checklists[date] = {};
    if (!app.state.checklists[date][profileId]) app.state.checklists[date][profileId] = {};
    return app.state.checklists[date][profileId];
  }
  function checkedCount(tasks, date, profileId) {
    const checks = checkState(date, profileId);
    return tasks.filter((task) => checks[task.id]).length;
  }
  function reminderIsDue(date = todayISO(), profile = activeProfile()) {
    if (date !== todayISO()) return false;
    const [hours, minutes] = app.state.reminders.time.split(":").map(Number);
    const now = new Date();
    const afterTime = now.getHours() * 60 + now.getMinutes() >= hours * 60 + minutes;
    const tasks = tasksFor(date, profile);
    return afterTime && checkedCount(tasks, date, profile.id) < tasks.length;
  }
  function reminderBanner(date, profile) {
    const tasks = tasksFor(date, profile);
    const done = checkedCount(tasks, date, profile.id);
    if (!reminderIsDue(date, profile)) return "";
    const remaining = tasks.length - done;
    return `<div class="alert-banner"><span class="alert-mark">!</span><span><b>${remaining} item${remaining === 1 ? "" : "s"} still unchecked.</b> Your reminder time is ${escapeHTML(app.state.reminders.time)}. Tick off what you did; no need to make up a missed workout.</span></div>`;
  }
  function checkReminder() {
    const profile = activeProfile();
    if (!reminderIsDue(todayISO(), profile) || !app.state.reminders.enabled || app.state.reminders.lastAlertDate === todayISO()) return;
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const tasks = tasksFor(todayISO(), profile);
    const remaining = tasks.length - checkedCount(tasks, todayISO(), profile.id);
    if (remaining <= 0) return;
    try {
      new Notification(`${remaining} GymTracker check${remaining === 1 ? "" : "s"} left`, { body: `Open GymTracker to review today's ${profile.label.toLowerCase()} plan.` });
      app.state.reminders.lastAlertDate = todayISO();
      saveState();
    } catch (_) { /* The in-app banner remains available if notifications are unavailable. */ }
  }
  function startReminderChecks() {
    if (app.reminderTimer) clearInterval(app.reminderTimer);
    checkReminder();
    app.reminderTimer = setInterval(checkReminder, 60000);
    document.addEventListener("visibilitychange", checkReminder);
  }

  function render() {
    const dateLabel = document.getElementById("today-label");
    dateLabel.textContent = formatDate(todayISO(), { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    const selector = document.getElementById("profile-select");
    selector.value = app.state.activeProfileId;
    const routes = { dashboard: renderDashboard, plan: renderPlan, checklist: renderChecklist, log: renderLog, review: renderReview };
    document.getElementById("page-view").innerHTML = (routes[app.route] || renderDashboard)();
    document.querySelectorAll("[data-route]").forEach((element) => element.classList.toggle("active", element.dataset.route === app.route));
  }

  function profileButtons() {
    return `<div class="goal-switcher"><button class="goal-tab ${app.state.activeProfileId === "muscle" ? "active" : ""}" data-action="switch-profile" data-profile="muscle">Muscle gain</button><button class="goal-tab ${app.state.activeProfileId === "fatloss" ? "active" : ""}" data-action="switch-profile" data-profile="fatloss">Weight loss</button></div>`;
  }
  function renderTaskCards(tasks, date, profileId) {
    if (!tasks.length) {
      const profile = profileById(profileId);
      return `<div class="empty-state"><b>Your plan starts ${formatDate(profile.startDate, { month: "long", day: "numeric" })}</b><p>There are no plan check-offs scheduled before then. Your saved workouts remain in History.</p></div>`;
    }
    const checks = checkState(date, profileId);
    return tasks.map((task) => `<label class="task-card ${checks[task.id] ? "done" : ""}"><input type="checkbox" data-task-id="${escapeHTML(task.id)}" data-task-date="${escapeHTML(date)}" data-task-profile="${escapeHTML(profileId)}" ${checks[task.id] ? "checked" : ""}><span class="task-check" aria-hidden="true">✓</span><span class="task-copy"><b>${escapeHTML(task.label)}</b><small>${escapeHTML(task.detail)}</small></span><span class="task-tag ${task.type}">${task.type === "workout" ? "LIFT" : task.type === "activity" ? "MOVE" : "MEAL"}</span></label>`).join("");
  }
  function renderDashboard() {
    const profile = activeProfile();
    const date = todayISO();
    const tasks = tasksFor(date, profile);
    const done = checkedCount(tasks, date, profile.id);
    const week = currentWeek(profile, date);
    const phase = phaseFor(week);
    const setLabel = setPrescription(profile, week);
    const nextSession = sessionForDate(date, profile);
    const startsIn = dayOffset(date, profile.startDate || todayISO());
    const startsBeforeToday = startsIn < 0;
    const movementToday = movementForDate(date, profile);
    const weightText = profile.weightKg ? `${escapeHTML(profile.weightKg)} kg` : "Add your weight in Plans";
    const heightText = profile.heightCm ? `${escapeHTML(profile.heightCm)} cm` : "Add your height in Plans";
    const alert = reminderBanner(date, profile);
    const checkText = tasks.length ? `${done} of ${tasks.length} checked off` : `Starts ${formatDate(profile.startDate, { month: "short", day: "numeric" })}`;
    const dayTitle = startsBeforeToday ? (startsIn === -1 ? "Your plan starts tomorrow" : `Your plan starts ${formatDate(profile.startDate, { month: "short", day: "numeric" })}`) : (nextSession ? sessionTitle(nextSession, profile) : (movementToday ? (profile.goal === "loss" ? "A brisk walk today" : "Easy recovery movement") : "Full rest day"));
    const dayDetails = startsBeforeToday ? "Use today to get ready. Your first planned session is on the selected start date." : `${phase.name} · ${setLabel} · ${phase.effort}.`;
    return `<div class="page-heading"><div><div class="eyebrow">${formatDate(date, { weekday: "long", month: "long", day: "numeric" }).toUpperCase()}</div><h1>Today, keep it simple.</h1><p>${profile.goal === "gain" ? "Build muscle with steady lifts and regular meals." : "Build strength while making food and movement habits easier to repeat."}</p></div><div class="heading-actions"><button class="button secondary" data-route="checklist">Open checklist</button><button class="button" data-action="new-log">＋ Log workout</button></div></div>
      ${profileButtons()}
      ${alert}
      <section class="today-hero"><div><span class="week-badge">WEEK ${week} / 12</span><h2>${escapeHTML(dayTitle)}</h2><p>${escapeHTML(dayDetails)}</p></div><div class="today-hero-side"><span>${escapeHTML(profile.label)}</span><b>${escapeHTML(checkText)}</b><div class="progress-track"><i style="width:${tasks.length ? Math.round(done / tasks.length * 100) : 0}%"></i></div></div></section>
      <div class="today-columns"><section class="panel panel-pad"><div class="panel-header"><div><h2 class="panel-title">Your checklist</h2><p class="panel-subtitle">Tap the box when you’ve done an item.</p></div><button class="link-button" data-route="checklist">See full list →</button></div><div class="task-list">${renderTaskCards(tasks, date, profile.id)}</div><div class="checklist-summary"><b>${checkText}</b><span>Saved privately in this browser</span></div></section><aside class="panel panel-pad today-side"><div class="panel-header"><div><h2 class="panel-title">Your starting point</h2><p class="panel-subtitle">Measurements stay on this device.</p></div></div><div class="measure-pair"><div><small>WEIGHT</small><b>${weightText}</b></div><div><small>HEIGHT</small><b>${heightText}</b></div></div><p class="small-copy">Change your measurements or reminder time in Plans & meals.</p><button class="button small secondary section-gap" data-route="plan">Open my plan</button><div class="tip-divider"></div><b class="mini-heading">One useful reminder</b><p class="small-copy">A missed checkbox is information, not a failure. Resume with the next planned meal or session—don’t double up to catch up.</p></aside></div>
      <div class="privacy-banner"><span class="lock">▣</span><span><b>Private by default.</b> This public site does not contain your measurements or workout history. Your entries are stored only in local browser storage.</span></div>`;
  }

  function renderChecklist() {
    const profile = activeProfile();
    const date = app.checklistDate || yesterdayISO();
    const tasks = tasksFor(date, profile);
    const done = checkedCount(tasks, date, profile.id);
    const percent = tasks.length ? Math.round(done / tasks.length * 100) : 0;
    return `<div class="page-heading"><div><div class="eyebrow">DAILY CHECK-IN</div><h1>Done? Tick it off.</h1><p>Choose the date, then check off the workout, movement and meals you actually completed.</p></div><button class="button secondary" data-route="plan">See routines & meals</button></div>${profileButtons()}${reminderBanner(date, profile)}
      <section class="panel panel-pad checklist-panel"><div class="checklist-top"><div class="field"><label for="checklist-date">Checklist date</label><input id="checklist-date" type="date" value="${escapeHTML(date)}"></div><div class="check-progress"><b>${done} / ${tasks.length}</b><span>completed</span><div class="progress-track"><i style="width:${percent}%"></i></div></div></div><div class="task-list full-task-list">${renderTaskCards(tasks, date, profile.id)}</div><div class="checklist-foot"><span>Check-offs save immediately on this device and stay checked when you reopen GymTracker.</span><button class="link-button" data-action="reset-day" data-date="${escapeHTML(date)}">Clear this day's check-offs</button></div></section>
      <section class="reminder-card"><div><span class="eyebrow">REMINDERS</span><h2>Want an alert if tasks are still open?</h2><p>Set a time in Plans & meals. If this page is open and you allow browser notifications, GymTracker can remind you. If it’s closed, unfinished items will show as an alert the next time you visit; this static site cannot promise background alerts while closed.</p></div><button class="button secondary" data-action="request-notifications">${app.state.reminders.enabled ? "Browser alerts enabled" : "Allow browser alerts"}</button></section>`;
  }

  function menuPreview(profile, date = todayISO()) {
    const menu = menuForDate(profile, date);
    const labels = { breakfast: "Breakfast", lunch: "Lunch", snack: "Snack", dinner: "Dinner" };
    return `<div class="meal-grid">${Object.entries(menu).map(([key, value]) => `<article class="meal-card"><span>${labels[key].toUpperCase()}</span><p>${escapeHTML(value)}</p></article>`).join("")}</div>`;
  }
  function renderPlanExercise(exercise, letter, week, profile) {
    const sets = setsFor(week, exercise, profile);
    return `<div class="routine-row"><span class="routine-dot"></span><div><b>${escapeHTML(exercise.name)}</b>${renderExercisePhoto(exercise.name)}<small>${escapeHTML(exercise.group)} · ${sets} sets × ${escapeHTML(exercise.reps)} reps</small><small class="routine-cue">${escapeHTML(exercise.cue)}</small>${renderExerciseSteps(exercise.name)}</div></div>`;
  }
  function renderExercisePhoto(name) {
    const photo = EXERCISE_PHOTOS[name];
    if (!photo) return "";
    const alt = name === "Plank" ? "Modified knee plank and standard forearm plank positions" : `Start and finish positions for ${name}`;
    const caption = name === "Plank" ? "Modified and standard plank positions" : "Start and finish positions";
    return `<figure class="exercise-visual"><img class="exercise-photo" src="./assets/exercises/${photo}" alt="${escapeHTML(alt)}" loading="lazy" decoding="async" width="1152" height="768"><figcaption>${caption}</figcaption></figure>`;
  }
  function renderExerciseSteps(name) {
    const steps = EXERCISE_STEPS[name] || [];
    return `<details class="exercise-steps"><summary>Step-by-step instructions</summary><ol>${steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}</ol></details>`;
  }
  function renderActivityGuide(gain) {
    const walkSteps = gain
      ? ["Start with a relaxed 3–5 minute stroll.", "If you feel good, continue with 7–15 minutes at an easy pace; you should be able to talk comfortably.", "Finish gently. Skip the walk or shorten it if soreness or fatigue says you need rest."]
      : ["Walk easily for 3–5 minutes to warm up.", "Walk briskly for 10–20 minutes at a pace where you can still talk; slow down if you cannot.", "Cool down easily for 2–3 minutes. Add time gradually only when this feels comfortable."];
    return `<div class="activity-guide-grid"><article><b>${gain ? "Easy movement days" : "Brisk-walk days"}</b><ol>${walkSteps.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}</ol></article><article><b>Full rest day</b><p>No planned workout or brisk walk. Normal daily movement is fine; rest is intentional, not a missed session. On an easy mobility day, use comfortable gentle ranges and stop if anything hurts.</p></article></div>`;
  }
  function renderPlan() {
    const profile = activeProfile();
    const week = Math.max(1, Math.min(12, app.activeWeek || currentWeek(profile)));
    const phase = phaseFor(week);
    const gain = profile.goal === "gain";
    const setLabel = setPrescription(profile, week);
    const summary = gain ? "Start Monday with Chest + biceps, then Back + triceps Tuesday, Legs + core Thursday and Shoulders Saturday. Keep recovery days between sessions." : "Start the week Monday with three nonconsecutive full-body lifting days and add brisk walks gradually. Use a modest portion change rather than skipping meals or crash dieting.";
    const trainingDays = weekTemplate(week);
    const weekStart = addDaysISO(profile.startDate || todayISO(), (week - 1) * 7);
    const schedule = Array.from({ length: 7 }, (_, offset) => {
      const date = addDaysISO(weekStart, offset);
      let activity;
      if (gain) {
        const session = Object.keys(GAIN_SPLIT).find((key) => GAIN_SPLIT[key].offset === offset);
        activity = session ? sessionTitle(session, profile) : ([2, 4].includes(offset) ? "Easy recovery walk / mobility" : "Full rest");
      } else {
        activity = [0, 2, 4].includes(offset) ? `Workout ${trainingDays[offset / 2]}` : ([1, 3, 5].includes(offset) ? "Brisk walk 15–25 min" : "Full rest");
      }
      return `<div><b>${formatDate(date, { weekday: "short" }).toUpperCase()}</b><span>${escapeHTML(activity)}</span></div>`;
    }).join("");
    const profileForm = `<form id="profile-form" class="profile-form"><div><h3>Your private starting point</h3><p>Optional measurements stay in this browser. A selected plan date is aligned to the Monday of that week.</p></div><label class="field"><span>Weight · kg</span><input type="number" name="weightKg" min="30" max="300" step="0.1" value="${escapeHTML(profile.weightKg)}" placeholder="kg"></label><label class="field"><span>Height · cm</span><input type="number" name="heightCm" min="100" max="240" step="1" value="${escapeHTML(profile.heightCm)}" placeholder="cm"></label><label class="field"><span>Plan start date (week begins Monday)</span><input type="date" name="startDate" value="${escapeHTML(profile.startDate || todayISO())}"></label><label class="field"><span>Daily reminder time</span><input type="time" name="reminderTime" value="${escapeHTML(app.state.reminders.time)}"></label><button class="button small" type="submit">Save settings</button></form>`;
    const routine = (letter) => {
      const split = gain ? GAIN_SPLIT[letter] : null;
      const title = split ? split.title : `Workout ${letter}`;
      const exercises = exercisesForSession(letter, profile);
      return `<section class="routine-card"><div class="routine-heading"><div><span class="eyebrow">${split ? split.focus : "FULL BODY"}</span><h3>${escapeHTML(title)}</h3></div><button class="button small secondary" data-action="start-plan" data-session="${letter}">${gain ? "Log after workout" : "Log this workout"}</button></div><p class="routine-note">${escapeHTML(setLabel)} · ${escapeHTML(phase.effort)}.</p>${exercises.map((exercise) => renderPlanExercise(exercise, letter, week, profile)).join("")}</section>`;
    };
    return `<div class="page-heading"><div><div class="eyebrow">YOUR TWO 12-WEEK GOALS</div><h1>Plans & Nepalese meals</h1><p>Switch goals any time. The strength routine is balanced for beginners; food and walking emphasis changes by goal.</p></div><button class="button secondary" data-action="import-json">Import your starting data</button></div>${profileButtons()}
      <section class="goal-summary"><div><span class="week-badge">WEEK ${week} / 12</span><h2>${gain ? "Muscle gain" : "Weight loss"}</h2><p>${escapeHTML(summary)}</p></div><div class="goal-summary-stat"><b>${gain ? "BUILD" : "BUILD + MOVE"}</b><small>${escapeHTML(profile.label)}</small></div></section>
      ${profileForm}
      <section class="panel panel-pad plan-week-panel"><div class="panel-header"><div><h2 class="panel-title">Your seven-day routine</h2><p class="panel-subtitle">${gain ? "Starts Monday: Chest + biceps, Back + triceps, Legs + core, then Shoulders on Saturday, with recovery between sessions." : "Starts Monday: three nonconsecutive full-body lifting days, three brisk-walk days and one full rest day."}</p></div><span class="pill">${escapeHTML(phase.name.toUpperCase())}</span></div><div class="week-picker">${Array.from({ length: 12 }, (_, index) => `<button class="week-button ${week === index + 1 ? "active" : ""}" data-action="select-week" data-week="${index + 1}">W${String(index + 1).padStart(2, "0")}</button>`).join("")}</div><div class="schedule-strip">${schedule}</div>${renderActivityGuide(gain)}<div class="notice"><b>Week ${week}: ${escapeHTML(phase.name)}.</b> ${escapeHTML(setLabel)}; ${escapeHTML(phase.effort)}. If a movement hurts, your form changes, or recovery is poor, reduce the load or stop and ask a qualified trainer to check it.</div></section>
      <div class="routine-grid">${gain ? ["A", "B", "C", "D"].map(routine).join("") : `${routine("A")}${routine("B")}`}</div>
      <section class="panel panel-pad plan-section"><div class="panel-header"><div><h2 class="panel-title">Simple Nepalese meal rotation</h2><p class="panel-subtitle">Example day-one menu from your plan start; rotate familiar choices and swap protein sources to match preference and budget.</p></div><span class="pill">${gain ? "SUPPORT TRAINING" : "STEADY PORTIONS"}</span></div>${menuPreview(profile, profile.startDate)}<div class="meal-guidance"><div><b>${gain ? "For muscle gain" : "For gradual fat loss"}</b><p>${gain ? "Include a protein source at each meal. Keep dal-bhat, roti, chiura, fruit and dairy in the mix; add an extra snack if you need more energy to train and recover." : "Keep dal-bhat in the menu. Start with more tarkari/saag, a regular serving of dal or another protein, and a moderate rice/roti portion. Reduce sugary drinks and frequent fried snacks rather than banning foods."}</p></div><div><b>Easy protein swaps</b><p>Eggs, dal, chana, rajma, soybeans, tofu, paneer, dahi, milk, chicken or fish. Choose the options that fit your diet.</p></div></div></section>
      <section class="simple-progress"><h2>How to progress over 12 weeks</h2><div class="progress-steps">${PHASES.map((item) => `<div class="progress-step ${week >= item.start && week <= item.end ? "current" : ""}"><span>WEEKS ${item.start}${item.end !== item.start ? `–${item.end}` : ""}</span><b>${escapeHTML(item.name)}</b><p>${escapeHTML(setPrescription(profile, item.start))}. ${escapeHTML(item.effort)}.</p></div>`).join("")}</div></section>
      <p class="source-note">This is general guidance for healthy adults, not a medical diet prescription. Nepal's dietary guidance encourages variety, whole grains, vegetables, fruits, pulses, eggs/fish/poultry and dairy. Adults can build toward 150 minutes of moderate activity and at least two strength days weekly. <a href="https://www.fao.org/nutrition/education/food-dietary-guidelines/regions/countries/nepal/en/" target="_blank" rel="noreferrer">Nepal food guidance</a> · <a href="https://www.cdc.gov/physical-activity-basics/guidelines/adults.html" target="_blank" rel="noreferrer">CDC activity guidance</a> · <a href="https://acsm.org/resistance-training-guidelines-update-2026/" target="_blank" rel="noreferrer">ACSM resistance training guidance</a>.</p>
      <div class="notice">If either person is under 18, pregnant, managing a medical condition, recovering from an eating disorder, or has a history of injury, consult a qualified clinician before using a weight-loss or exercise plan. No exact calorie target is given because age, activity and health context are not known.</div>`;
  }

  function renderLog() {
    const log = app.editingId ? app.state.logs.find((item) => item.id === app.editingId) : null;
    const profile = log ? profileById(log.profileId) : activeProfile();
    const startingExercises = log?.exercises?.length ? log.exercises : (app.pendingExercises?.length ? app.pendingExercises : [blankExercise()]);
    const startingTitle = log?.title || app.pendingTitle || "";
    const templates = profile.goal === "gain"
      ? Object.entries(GAIN_SPLIT).map(([id, split]) => ({ id, title: split.title, exercises: split.exercises }))
      : Object.entries(WORKOUTS).map(([id, exercises]) => ({ id, title: `Workout ${id}`, exercises }));
    return `<div class="page-heading"><div><div class="eyebrow">WORKOUT HISTORY</div><h1>${log ? "Edit workout" : "Log a workout"}</h1><p>${profile.goal === "gain" ? "Add the exercises and sets/reps you actually completed; the entry starts blank so you can record your real session." : `Current plan: ${escapeHTML(profile.label)}. Enter the loads, sets and reps you actually did.`}</p></div><div class="workout-tools"><button class="button secondary" data-action="export-csv">Export CSV</button><button class="button secondary" data-action="import-json">Import backup</button></div></div>
      <section class="panel form-panel"><form id="workout-form"><input type="hidden" name="logId" value="${log ? escapeHTML(log.id) : ""}"><input type="hidden" name="profileId" value="${escapeHTML(log?.profileId || profile.id)}"><div class="form-grid"><div class="field"><label for="workout-date">Date</label><input id="workout-date" name="date" type="date" value="${escapeHTML(log?.date || todayISO())}" required></div><div class="field"><label for="workout-title">Session name</label><input id="workout-title" name="title" type="text" maxlength="80" placeholder="e.g. Chest + triceps" value="${escapeHTML(startingTitle)}" required></div></div><hr class="form-divider"><div class="panel-header"><div><h2 class="panel-title">Exercises and sets</h2><p class="panel-subtitle">Load in kg. For dumbbells, add “per hand” in notes if that is how you record them.</p></div><button type="button" class="button small secondary" data-action="add-exercise">＋ Exercise</button></div><div class="exercise-list" id="exercise-list">${startingExercises.map(renderExerciseRow).join("")}</div><hr class="form-divider"><label class="check-row"><input type="checkbox" name="pain" ${log?.pain ? "checked" : ""}> I felt pain or unusual discomfort during this session.</label><div class="field section-gap"><label for="workout-notes">Notes (optional)</label><textarea id="workout-notes" name="notes" maxlength="500" placeholder="How did it feel? What do you want to remember?">${escapeHTML(log?.notes || "")}</textarea></div><div class="form-actions"><button class="button" type="submit">${log ? "Save changes" : "Save workout"}</button><button class="button secondary" type="button" data-action="cancel-edit">Cancel</button>${log ? `<button class="button danger" type="button" data-action="delete-log" data-id="${escapeHTML(log.id)}">Delete workout</button>` : ""}</div><p class="form-hint">The log cannot see your form. Stop a movement that causes sharp pain and ask a trainer for a live check.</p></form></section>
      ${profile.goal === "gain" ? `<p class="form-hint section-gap">Tip: choose the muscle group for each exercise, then add one row per set. For the selected plan day, you can use the routine cards as optional exercise references—only log what you actually did.</p>` : `<section class="panel panel-pad section-gap"><div class="panel-header"><div><h2 class="panel-title">Templates from this plan</h2><p class="panel-subtitle">Choose a routine to prefill its planned exercises, then enter the sets and reps you completed.</p></div></div><div class="template-list">${templates.map((template) => `<button class="template-button" data-action="start-template" data-template="${template.id}"><b>${escapeHTML(template.title)}</b><small>${template.exercises.map((exercise) => escapeHTML(exercise.name)).join(" · ")}</small></button>`).join("")}</div></section>`}`;
  }
  function blankExercise(name = "", group = "Other", setCount = 1) { return { name, group, sets: Array.from({ length: setCount }, () => ({ weight: "", reps: "", rir: "" })) }; }
  function renderExerciseRow(exercise) {
    const group = GROUPS.includes(exercise.group) ? exercise.group : "Other";
    const sets = (exercise.sets?.length ? exercise.sets : [{ weight: "", reps: "", rir: "" }]).map((set, index) => `<div class="set-row"><span class="set-index">${index + 1}</span><input type="number" min="0" max="999" step="0.5" name="weight" aria-label="Set ${index + 1} load in kilograms" placeholder="kg" value="${escapeHTML(set.weight)}"><input type="number" min="1" max="300" name="reps" aria-label="Set ${index + 1} repetitions" placeholder="reps" value="${escapeHTML(set.reps)}"><select name="rir" aria-label="Set ${index + 1} reps in reserve"><option value="">RIR*</option>${[0,1,2,3,4,5].map((n) => `<option value="${n}" ${String(set.rir) === String(n) ? "selected" : ""}>${n}</option>`).join("")}</select><button type="button" class="mini-icon remove-set" aria-label="Remove set">×</button></div>`).join("");
    return `<div class="exercise-row"><div class="exercise-head"><div class="field"><label>Exercise</label><input name="exerciseName" type="text" maxlength="80" placeholder="e.g. Seated cable row" value="${escapeHTML(exercise.name)}" required></div><div class="field"><label>Muscle group</label><select name="exerciseGroup">${GROUPS.map((item) => `<option value="${escapeHTML(item)}" ${item === group ? "selected" : ""}>${escapeHTML(item)}</option>`).join("")}</select></div><button type="button" class="mini-icon remove-exercise" aria-label="Remove exercise">−</button></div><div class="set-head"><span>SET</span><span>LOAD · KG</span><span>REPS</span><span>RIR*</span><span></span></div><div class="sets-list">${sets}</div><div class="exercise-foot"><button type="button" class="link-button add-set">＋ Add set</button><span class="muted" style="font-size:8px">* Optional reps in reserve</span></div></div>`;
  }

  function renderReview() {
    const profile = activeProfile();
    const logs = [...app.state.logs].filter((log) => (log.profileId || "muscle") === profile.id).sort((a, b) => b.date.localeCompare(a.date));
    const totalSets = logs.reduce((total, log) => total + log.exercises.reduce((sum, exercise) => sum + (exercise.sets || []).length, 0), 0);
    const rows = logs.length ? logs.map((log) => `<div class="recent-item"><div class="recent-date"><b>${formatDate(log.date, { day: "numeric" })}</b>${formatDate(log.date, { month: "short" }).toUpperCase()}</div><div><div class="recent-name">${escapeHTML(log.title)}</div><div class="recent-meta">${log.exercises.length} exercises · ${log.exercises.reduce((sum, exercise) => sum + (exercise.sets || []).length, 0)} sets${log.pain ? " · discomfort noted" : ""}</div></div><div class="recent-actions"><button class="text-button" data-action="edit-log" data-id="${escapeHTML(log.id)}">Edit</button><button class="text-button" data-action="delete-log" data-id="${escapeHTML(log.id)}">Delete</button></div></div>`).join("") : `<div class="empty-state"><div class="empty-icon">▤</div><b>No workouts in this plan yet</b><p>Import your private starter data file or log a session to begin.</p><button class="button small secondary section-gap" data-action="import-json">Import starting data</button></div>`;
    return `<div class="page-heading"><div><div class="eyebrow">YOUR TRAINING RECORD</div><h1>History & progress</h1><p>${escapeHTML(profile.label)} · ${logs.length} workouts · ${totalSets} sets logged.</p></div><div class="workout-tools"><button class="button secondary" data-action="export-json">Download backup</button><button class="button secondary" data-action="import-json">Import backup</button><button class="button secondary" data-action="export-csv">Export CSV</button></div></div>${profileButtons()}<div class="recent-list history-list-full">${rows}</div><section class="privacy-banner"><span class="lock">▣</span><span><b>Data stays local.</b> Workout history and check-offs are held by this browser. Export a backup before changing phones or browsers. A text log cannot verify lifting technique.</span></section>`;
  }

  function renderTaskListForDate(date, profileId) {
    const checks = checkState(date, profileId);
    return checks;
  }
  function startTemplate(id) {
    startPlanSession(id);
  }
  function startPlanSession(letter) {
    app.editingId = null;
    const profile = activeProfile();
    const exercises = exercisesForSession(letter, profile);
    app.pendingExercises = profile.goal === "gain"
      ? [blankExercise()]
      : exercises.map((exercise) => blankExercise(exercise.name, exercise.group, setsFor(app.activeWeek || currentWeek(profile), exercise, profile)));
    app.pendingTitle = sessionTitle(letter, profile);
    routeTo("log");
  }
  function switchProfile(id) {
    if (!app.state.profiles.some((profile) => profile.id === id)) return;
    app.state.activeProfileId = id;
    app.activeWeek = currentWeek(profileById(id));
    saveState();
    render();
  }
  function toggleTask(input) {
    const date = input.dataset.taskDate;
    const profileId = input.dataset.taskProfile;
    const checks = checkState(date, profileId);
    checks[input.dataset.taskId] = input.checked;
    saveState();
    render();
    checkReminder();
  }

  function delegatedClick(event) {
    const routeButton = event.target.closest("[data-route]");
    if (routeButton) { routeTo(routeButton.dataset.route); return; }
    const button = event.target.closest("[data-action],.add-set,.remove-set,.remove-exercise");
    if (!button) return;
    if (button.matches(".add-set")) {
      const list = button.closest(".exercise-row").querySelector(".sets-list");
      const n = list.children.length + 1;
      list.insertAdjacentHTML("beforeend", `<div class="set-row"><span class="set-index">${n}</span><input type="number" min="0" max="999" step="0.5" name="weight" placeholder="kg"><input type="number" min="1" max="300" name="reps" placeholder="reps"><select name="rir"><option value="">RIR*</option>${[0,1,2,3,4,5].map((x) => `<option value="${x}">${x}</option>`).join("")}</select><button type="button" class="mini-icon remove-set" aria-label="Remove set">×</button></div>`);
      return;
    }
    if (button.matches(".remove-set")) {
      const list = button.closest(".sets-list");
      if (list.children.length <= 1) { showToast("Keep one set row for this exercise."); return; }
      button.closest(".set-row").remove();
      Array.from(list.children).forEach((row, index) => { row.querySelector(".set-index").textContent = index + 1; });
      return;
    }
    if (button.matches(".remove-exercise")) {
      const list = document.getElementById("exercise-list");
      if (list.children.length <= 1) { showToast("Add another exercise before removing this one."); return; }
      button.closest(".exercise-row").remove();
      return;
    }
    switch (button.dataset.action) {
      case "new-log": app.editingId = null; app.pendingExercises = [blankExercise()]; app.pendingTitle = ""; routeTo("log"); break;
      case "start-template": startTemplate(button.dataset.template); break;
      case "start-plan": startPlanSession(button.dataset.session); break;
      case "add-exercise": document.getElementById("exercise-list").insertAdjacentHTML("beforeend", renderExerciseRow(blankExercise())); break;
      case "cancel-edit": app.editingId = null; app.pendingExercises = null; routeTo("log"); break;
      case "edit-log": app.editingId = button.dataset.id; app.pendingExercises = null; routeTo("log"); break;
      case "delete-log": deleteLog(button.dataset.id); break;
      case "switch-profile": switchProfile(button.dataset.profile); break;
      case "select-week": app.activeWeek = Number(button.dataset.week); render(); break;
      case "reset-day": clearDay(button.dataset.date); break;
      case "request-notifications": requestNotifications(); break;
      case "export-json": exportJSON(); break;
      case "import-json": document.getElementById("import-file").click(); break;
      case "export-csv": exportCSV(); break;
      case "clear-data": clearAllData(); break;
      default: break;
    }
  }

  function handleSubmit(event) {
    if (event.target.id === "profile-form") {
      event.preventDefault();
      const profile = activeProfile();
      const form = event.target;
      profile.weightKg = form.elements.weightKg.value.trim();
      profile.heightCm = form.elements.heightCm.value.trim();
      profile.startDate = mondayISO(form.elements.startDate.value || todayISO());
      const time = form.elements.reminderTime.value;
      if (time) app.state.reminders.time = time;
      saveState(); app.activeWeek = currentWeek(profile); render(); showToast("Plan settings saved on this device.");
      return;
    }
    if (event.target.id !== "workout-form") return;
    event.preventDefault();
    const form = event.target;
    const title = form.elements.title.value.trim();
    const date = form.elements.date.value;
    if (!title || !date) { showToast("Add a session name and date first."); return; }
    const exercises = Array.from(form.querySelectorAll(".exercise-row")).map((row) => {
      const name = row.querySelector('[name="exerciseName"]').value.trim();
      const group = row.querySelector('[name="exerciseGroup"]').value;
      const sets = Array.from(row.querySelectorAll(".set-row")).map((setRow) => ({
        weight: setRow.querySelector('[name="weight"]').value.trim(),
        reps: setRow.querySelector('[name="reps"]').value.trim(),
        rir: setRow.querySelector('[name="rir"]').value
      })).filter((set) => set.reps !== "");
      return { name, group, sets };
    }).filter((exercise) => exercise.name && exercise.sets.length);
    if (!exercises.length) { showToast("Add an exercise with at least one set and repetitions."); return; }
    const id = form.elements.logId.value || uid();
    const old = app.state.logs.find((item) => item.id === id);
    const log = { id, date, title, profileId: old?.profileId || form.elements.profileId.value || activeProfile().id, exercises, pain: form.elements.pain.checked, notes: form.elements.notes.value.trim(), updatedAt: new Date().toISOString() };
    const existing = app.state.logs.findIndex((item) => item.id === id);
    if (existing >= 0) app.state.logs[existing] = log; else app.state.logs.push(log);
    app.state.logs.sort((a, b) => b.date.localeCompare(a.date));
    saveState();
    app.editingId = null; app.pendingExercises = null; app.route = "dashboard"; history.replaceState(null, "", "#dashboard");
    render(); showToast("Workout saved privately on this device.");
  }

  function deleteLog(id) {
    const log = app.state.logs.find((item) => item.id === id);
    if (!log || !confirm(`Delete “${log.title}” from this browser? This cannot be undone unless you have a backup.`)) return;
    app.state.logs = app.state.logs.filter((item) => item.id !== id);
    saveState(); app.editingId = null; routeTo("review"); showToast("Workout deleted from this browser.");
  }
  function clearDay(date) {
    const profile = activeProfile();
    if (!confirm(`Clear ${profile.label.toLowerCase()} check-offs for ${formatDate(date)}?`)) return;
    if (app.state.checklists[date]) delete app.state.checklists[date][profile.id];
    saveState(); render(); showToast("Daily check-offs cleared.");
  }
  function clearAllData() {
    if (!confirm("Delete all workout history, profile measurements and daily check-offs from this browser? Export a backup first if you may need them.")) return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem("gymtracker.local.v1");
    app.state = loadState(); app.editingId = null; routeTo("dashboard"); showToast("Local GymTracker data cleared.");
  }
  function requestNotifications() {
    if (!("Notification" in window)) { showToast("This browser does not support notifications. In-app alerts still appear when you reopen the app."); return; }
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        app.state.reminders.enabled = true; saveState(); render(); checkReminder(); showToast("Browser reminders are allowed while GymTracker is open.");
      } else {
        app.state.reminders.enabled = false; saveState(); render(); showToast("Notifications were not enabled. In-app missed-task alerts still work.");
      }
    }).catch(() => showToast("Could not request notification permission. In-app alerts remain available."));
  }
  function downloadFile(name, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a"); link.href = url; link.download = name; document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function exportJSON() {
    downloadFile(`gymtracker-backup-${todayISO()}.json`, JSON.stringify({ app: "GymTracker", version: 2, exportedAt: new Date().toISOString(), activeProfileId: app.state.activeProfileId, profiles: app.state.profiles, logs: app.state.logs, checklists: app.state.checklists, reminders: app.state.reminders }, null, 2), "application/json");
    showToast("Private backup downloaded. Keep the file somewhere safe.");
  }
  function csvCell(value) {
    let text = String(value ?? "");
    if (/^[\s]*[=+@\-\t\r]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  }
  function exportCSV() {
    const rows = [["date", "plan", "workout", "exercise", "muscle_group", "set_number", "load_kg", "reps", "rir", "pain_flag", "notes"]];
    [...app.state.logs].sort((a, b) => a.date.localeCompare(b.date)).forEach((log) => log.exercises.forEach((exercise) => (exercise.sets || []).forEach((set, index) => rows.push([log.date, profileById(log.profileId).label, log.title, exercise.name, exercise.group, index + 1, set.weight, set.reps, set.rir, log.pain ? "yes" : "no", log.notes]))));
    downloadFile(`gymtracker-export-${todayISO()}.csv`, rows.map((row) => row.map(csvCell).join(",")).join("\n"), "text/csv;charset=utf-8");
    showToast("Private CSV export downloaded.");
  }
  async function importJSONFile(file) {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const incomingLogs = Array.isArray(parsed) ? parsed : parsed.logs;
      const incomingProfiles = Array.isArray(parsed.profiles) ? parsed.profiles : [];
      if ((!Array.isArray(incomingLogs) || !incomingLogs.every(validLog)) && !incomingProfiles.length) throw new Error("invalid backup");
      const logs = Array.isArray(incomingLogs) ? incomingLogs : [];
      const merge = confirm(`This file has ${logs.length} workout(s) and ${incomingProfiles.length} plan profile(s). OK = merge logs; Cancel = replace logs. Profiles in the file will be restored.`);
      const clean = logs.filter(validLog).map((log) => ({
        ...log,
        profileId: log.profileId === "fatloss" ? "fatloss" : (log.profileId === "muscle" ? "muscle" : "muscle"),
        title: String(log.title || "Workout").slice(0, 80),
        notes: String(log.notes || "").slice(0, 500),
        exercises: log.exercises.map((exercise) => ({
          name: String(exercise.name || "").slice(0, 80),
          group: GROUPS.includes(exercise.group) ? exercise.group : "Other",
          sets: Array.isArray(exercise.sets) ? exercise.sets.filter((set) => Number(set.reps) > 0).map((set) => ({ weight: String(set.weight ?? ""), reps: String(set.reps), rir: String(set.rir ?? "") })) : []
        })).filter((exercise) => exercise.name)
      }));
      if (merge) {
        const byId = new Map(app.state.logs.map((log) => [log.id, log])); clean.forEach((log) => byId.set(log.id, log)); app.state.logs = Array.from(byId.values());
      } else app.state.logs = clean;
      if (incomingProfiles.length) {
        app.state.profiles = app.state.profiles.map((current) => {
          const imported = incomingProfiles.find((profile) => profile.id === current.id);
          return imported ? cleanProfile(imported, current) : current;
        });
      }
      if (parsed.activeProfileId === "muscle" || parsed.activeProfileId === "fatloss") app.state.activeProfileId = parsed.activeProfileId;
      if (parsed.checklists && typeof parsed.checklists === "object") app.state.checklists = { ...app.state.checklists, ...parsed.checklists };
      if (parsed.reminders && /^\d{2}:\d{2}$/.test(parsed.reminders.time || "")) app.state.reminders.time = parsed.reminders.time;
      app.state.logs.sort((a, b) => b.date.localeCompare(a.date));
      saveState(); render(); showToast("Starting data restored in this browser only.");
    } catch (_) { showToast("This file is not a valid GymTracker backup."); }
    document.getElementById("import-file").value = "";
  }

  document.addEventListener("click", delegatedClick);
  document.addEventListener("change", (event) => {
    if (event.target.id === "profile-select") { switchProfile(event.target.value); return; }
    if (event.target.id === "checklist-date") { app.checklistDate = event.target.value || todayISO(); render(); return; }
    if (event.target.matches("input[data-task-id]")) { toggleTask(event.target); }
  });
  document.addEventListener("submit", handleSubmit);
  document.getElementById("export-json").addEventListener("click", exportJSON);
  document.getElementById("import-file").addEventListener("change", (event) => importJSONFile(event.target.files?.[0]));
  window.addEventListener("hashchange", () => { app.route = location.hash.replace("#", "") || "dashboard"; render(); });
  window.addEventListener("storage", (event) => { if (event.key === STORAGE_KEY) { app.state = loadState(); render(); } });
  if (!localStorage.getItem(STORAGE_KEY) && localStorage.getItem("gymtracker.local.v1")) saveState();
  app.activeWeek = currentWeek(activeProfile());
  startReminderChecks();
  render();
})();
