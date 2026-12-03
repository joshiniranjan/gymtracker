(() => {
  "use strict";

  const STORAGE_KEY = "gymtracker.local.v1";
  const GROUPS = ["Chest", "Back", "Legs", "Hips / glutes", "Shoulders", "Biceps", "Triceps", "Core", "Other"];
  const REP_RANGES = { main: "8–12 reps", accessory: "10–15 reps", core: "20–40 sec" };
  const STARTER_TEMPLATES = [
    { id: "chest-arms", title: "Chest + biceps", note: "Your first session template · enter your own sets and loads", exercises: [
      ["Dumbbell incline biceps curl", "Biceps"], ["Hammer curl", "Biceps"], ["Concentration curl", "Biceps"], ["Chest press", "Chest"], ["Incline chest press", "Chest"]
    ] },
    { id: "shoulders-triceps", title: "Shoulders + triceps", note: "Your second session template · enter your own sets and loads", exercises: [
      ["Seated dumbbell press", "Shoulders"], ["Dumbbell lateral raise", "Shoulders"], ["Front dumbbell raise", "Shoulders"], ["Cable triceps pushdown", "Triceps"], ["Overhead tricep extension", "Triceps"]
    ] }
  ];

  const EXERCISES = [
    { name: "Leg press", group: "Legs", cue: "Keep your whole foot on the platform; let your knees track in line with your toes. Use a comfortable depth and avoid locking your knees." },
    { name: "Goblet squat", group: "Legs", cue: "Brace gently, keep the weight close, and lower only as far as you can stay balanced and comfortable. Let knees track with toes." },
    { name: "Dumbbell split squat", group: "Legs", cue: "Start with a short, stable stance and bodyweight if needed. Keep the front foot planted and use a comfortable depth." },
    { name: "Seated leg curl", group: "Legs", cue: "Adjust the machine so the knee lines up with its pivot. Curl smoothly, pause briefly, and return the weight under control." },
    { name: "Dumbbell Romanian deadlift", group: "Hips / glutes", cue: "Use a light load while learning the hip hinge. Keep the weights near your legs, soften your knees, and stop before your back rounds." },
    { name: "Hip thrust / glute bridge", group: "Hips / glutes", cue: "Keep ribs down and finish by squeezing glutes, not arching your lower back. Use a comfortable range." },
    { name: "Chest press", group: "Chest", cue: "Set the handles so wrists stay stacked over forearms. Lower with control to a comfortable depth; don't force a painful shoulder stretch." },
    { name: "Incline chest press", group: "Chest", cue: "Use a modest bench angle and a load you can control. Keep wrists aligned and lower smoothly; avoid flaring elbows hard." },
    { name: "Incline push-up", group: "Chest", cue: "Choose a stable, higher surface to make it easier. Keep your body in one line and lower only through a comfortable range." },
    { name: "Seated cable row", group: "Back", cue: "Sit tall without rocking. Pull elbows toward your sides, pause gently, and let the arms reach forward under control." },
    { name: "Lat pulldown", group: "Back", cue: "Use a comfortable grip and bring the bar toward your upper chest. Keep the torso steady; don't pull the bar behind your neck." },
    { name: "Chest-supported row", group: "Back", cue: "Keep your chest supported and pull elbows back without shrugging. Use a weight that allows a controlled return." },
    { name: "Seated dumbbell press", group: "Shoulders", cue: "Brace gently and press through a pain-free overhead range. Use a lighter load or neutral grip if the shoulder feels uncomfortable." },
    { name: "Dumbbell lateral raise", group: "Shoulders", cue: "Use a light load, keep a soft elbow bend, and raise to a comfortable height without swinging or shrugging." },
    { name: "Front dumbbell raise", group: "Shoulders", cue: "Keep the movement small and controlled, and stop around shoulder height. Skip it if the front of the shoulder feels irritated." },
    { name: "Dumbbell incline biceps curl", group: "Biceps", cue: "Keep upper arms relaxed against the bench, use a comfortable shoulder angle, and lower the dumbbells slowly. Don't chase a stretch that hurts." },
    { name: "Hammer curl", group: "Biceps", cue: "Keep wrists neutral and elbows near your sides. Avoid leaning back or swinging to finish a repetition." },
    { name: "Concentration curl", group: "Biceps", cue: "Support the upper arm against the inner thigh and move only through a comfortable range. Lower under control." },
    { name: "Cable triceps pushdown", group: "Triceps", cue: "Keep elbows close to your sides. Extend smoothly, then let the cable return slowly without the shoulders rolling forward." },
    { name: "Overhead tricep extension", group: "Triceps", cue: "Use a light load and keep the movement pain-free. Avoid forcing a deep stretch or arching your lower back." },
    { name: "Plank", group: "Core", cue: "Keep ribs and hips gently stacked. Stop the set when you can no longer hold a comfortable, steady position." },
    { name: "Dead bug", group: "Core", cue: "Move slowly and keep your lower back comfortable. Shorten the range if your back starts to arch." }
  ];

  const PLAN_A = [
    { name: "Leg press or goblet squat", group: "Legs", sets: "2–3 sets", reps: REP_RANGES.main, note: "Choose one; steady, comfortable depth." },
    { name: "Chest press", group: "Chest", sets: "2–3 sets", reps: REP_RANGES.main, note: "Your current chest-press experience makes this a familiar starting point." },
    { name: "Seated cable row", group: "Back", sets: "2–3 sets", reps: REP_RANGES.main, note: "Balances pressing with a controlled pull." },
    { name: "Dumbbell Romanian deadlift", group: "Hips / glutes", sets: "2–3 sets", reps: REP_RANGES.main, note: "Learn the hinge with a light load first." },
    { name: "Plank", group: "Core", sets: "2 sets", reps: REP_RANGES.core, note: "Stop before your position breaks down." }
  ];
  const PLAN_B = [
    { name: "Goblet squat or leg press", group: "Legs", sets: "2–3 sets", reps: REP_RANGES.main, note: "Use the variation that feels stable today." },
    { name: "Lat pulldown", group: "Back", sets: "2–3 sets", reps: REP_RANGES.main, note: "Pull to the upper chest; don't pull behind your neck." },
    { name: "Incline chest press", group: "Chest", sets: "2–3 sets", reps: REP_RANGES.main, note: "Use a modest incline and comfortable range." },
    { name: "Hip thrust / glute bridge", group: "Hips / glutes", sets: "2–3 sets", reps: REP_RANGES.main, note: "Finish with glutes, not a back arch." },
    { name: "Dumbbell lateral raise", group: "Shoulders", sets: "2 sets", reps: REP_RANGES.accessory, note: "Light, smooth repetitions; no swinging." },
    { name: "Optional curl or pushdown", group: "Arms", sets: "1–2 sets", reps: REP_RANGES.accessory, note: "Optional. Your first sessions already had several arm exercises." }
  ];

  const PHASES = [
    { start: 1, end: 4, name: "Build the base", short: "FOUNDATION", sets: "2 working sets per movement", effort: "Leave about 3 reps in reserve", focus: "Learn comfortable ranges and repeat the sessions." },
    { start: 5, end: 8, name: "Add steady work", short: "BUILD", sets: "2–3 working sets per movement", effort: "Usually leave 2–3 reps in reserve", focus: "Add a set only when you recover well; Week 8 is lighter." },
    { start: 9, end: 12, name: "Consolidate progress", short: "PROGRESS", sets: "Mostly 3 working sets per movement", effort: "Keep 1–3 good reps in reserve", focus: "Repeat good weeks; Week 12 is a review, not a max test." }
  ];

  const app = {
    state: loadState(),
    route: location.hash.replace("#", "") || "dashboard",
    activeWeek: 1,
    editingId: null,
    toastTimer: null
  };

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (parsed && parsed.version === 1 && Array.isArray(parsed.logs)) {
        return { version: 1, logs: parsed.logs.filter(isValidLog), planStart: typeof parsed.planStart === "string" ? parsed.planStart : todayISO() };
      }
    } catch (_) { /* Use a fresh local log if storage is unavailable or corrupt. */ }
    return { version: 1, logs: [], planStart: todayISO() };
  }

  function isValidLog(log) {
    return log && typeof log.id === "string" && typeof log.date === "string" && typeof log.title === "string" && Array.isArray(log.exercises);
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(app.state)); return true; }
    catch (_) { showToast("Could not save in this browser. Export a backup or check available storage."); return false; }
  }
  function todayISO() {
    const date = new Date();
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function formatDate(value, options = { weekday: "short", month: "short", day: "numeric" }) {
    if (!value) return "—";
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, options);
  }
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  function uid() { return (globalThis.crypto && crypto.randomUUID) ? crypto.randomUUID() : `w-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`; }
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(app.toastTimer);
    app.toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }
  function routeTo(route) {
    app.route = route;
    if (location.hash !== `#${route}`) history.replaceState(null, "", `#${route}`);
    document.querySelectorAll("[data-route]").forEach((button) => button.classList.toggle("active", button.dataset.route === route));
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function weekNumber() {
    const start = new Date(`${app.state.planStart || todayISO()}T12:00:00`).getTime();
    const now = new Date(`${todayISO()}T12:00:00`).getTime();
    return Math.max(1, Math.min(12, Math.floor((now - start) / 604800000) + 1));
  }
  function phaseFor(week) { return PHASES.find((phase) => week >= phase.start && week <= phase.end) || PHASES[0]; }
  function weekTemplate(week) { return week % 2 === 1 ? ["A", "B", "A"] : ["B", "A", "B"]; }
  function recentLogs(days = 7) {
    const cutoff = new Date(`${todayISO()}T23:59:59`).getTime() - (days - 1) * 86400000;
    return app.state.logs.filter((log) => new Date(`${log.date}T12:00:00`).getTime() >= cutoff).sort((a, b) => b.date.localeCompare(a.date));
  }
  function allSets(log) { return (log.exercises || []).flatMap((exercise) => (exercise.sets || []).filter((set) => Number(set.reps) > 0)); }
  function allExercises() { return app.state.logs.flatMap((log) => (log.exercises || []).map((exercise) => ({ ...exercise, date: log.date, logId: log.id }))); }
  function totalSets(log) { return (log.exercises || []).reduce((sum, exercise) => sum + (exercise.sets || []).filter((set) => Number(set.reps) > 0).length, 0); }
  function volumeFor(log) { return allSets(log).reduce((sum, set) => sum + (Number(set.weight) || 0) * (Number(set.reps) || 0), 0); }
  function volumeLabel(value) { return value >= 1000 ? `${(value / 1000).toFixed(1)}k` : Math.round(value).toLocaleString(); }
  function safeExerciseGroup(group) { return GROUPS.includes(group) ? group : "Other"; }
  function setCountText(log) { const sets = totalSets(log); return `${sets} ${sets === 1 ? "set" : "sets"}`; }

  function render() {
    const page = document.getElementById("page-view");
    const dateLabel = document.getElementById("today-label");
    dateLabel.textContent = formatDate(todayISO(), { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    const renderers = { dashboard: renderDashboard, log: renderLog, plan: renderPlan, review: renderReview, guide: renderGuide };
    page.innerHTML = (renderers[app.route] || renderDashboard)();
    document.querySelectorAll(".nav-link[data-route],.mobile-link[data-route],.user-chip[data-route]").forEach((el) => el.classList.toggle("active", el.dataset.route === app.route));
  }

  function renderDashboard() {
    const week = weekNumber();
    const phase = phaseFor(week);
    const weekLogs = recentLogs(7);
    const weekSets = weekLogs.reduce((sum, log) => sum + totalSets(log), 0);
    const allSetsCount = app.state.logs.reduce((sum, log) => sum + totalSets(log), 0);
    const latest = [...app.state.logs].sort((a, b) => b.date.localeCompare(a.date))[0];
    const planned = weekTemplate(week);
    const dayLabels = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
    const today = new Date(`${todayISO()}T12:00:00`).getDay();
    const mondayIndex = (today + 6) % 7;
    const recentDateSet = new Set(weekLogs.map((log) => log.date));
    const weekStrip = dayLabels.map((day, index) => {
      const date = new Date();
      date.setDate(date.getDate() - mondayIndex + index);
      const iso = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      return `<div class="day-box ${iso === todayISO() ? "today" : ""} ${recentDateSet.has(iso) ? "done" : ""}"><div class="day-name">${day}</div><div class="day-mark"></div><div class="day-label">${formatDate(iso, { day: "numeric" })}</div></div>`;
    }).join("");
    const recentList = app.state.logs.length ? [...app.state.logs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map((log) => `<div class="recent-item"><div class="recent-date"><b>${formatDate(log.date, { day: "numeric" })}</b>${formatDate(log.date, { month: "short" }).toUpperCase()}</div><div><div class="recent-name">${escapeHTML(log.title)}</div><div class="recent-meta">${setCountText(log)} · ${log.exercises.length} exercises</div></div><div class="recent-actions"><button class="text-button" data-action="edit-log" data-id="${escapeHTML(log.id)}">Edit</button></div></div>`).join("") : `<div class="empty-state"><div class="empty-icon">＋</div><b>Your log starts here</b><p>Use your first two workout templates to add the exercises, then enter your actual sets and reps privately on this device.</p><button class="button small secondary section-gap" data-action="start-template" data-template="chest-arms">Add first session</button></div>`;
    const coaching = buildCoachingNotes();
    const balanceText = app.state.logs.length ? `${new Set(allExercises().map((exercise) => safeExerciseGroup(exercise.group))).size} groups logged` : "Ready to balance";
    return `
      <div class="page-heading"><div><div class="eyebrow">YOUR TRAINING SPACE</div><h1>Build strength. Keep the record.</h1><p>Small, repeatable sessions. A clear record of what you did.</p></div><button class="button" data-action="new-log">＋ Log a workout</button></div>
      <section class="hero"><img class="hero-image" src="./assets/gym-dumbbells.jpg" alt="A dimly lit gym with strength-training equipment"><div class="hero-content"><div class="hero-kicker">YOUR FIRST 12 WEEKS</div><h2>One steady rep<br>at a <span>time.</span></h2><p>Start with a simple rhythm, record the real numbers and let the next workout build on what your body can do today.</p><div class="hero-actions"><button class="button" data-action="new-log">Start today's log <span>→</span></button><button class="button secondary" data-route="plan">View the plan</button></div></div><div class="hero-stamp">TRAINING BLOCK<b>WEEK ${String(week).padStart(2, "0")} / 12</b></div></section>
      <section class="stats-grid" aria-label="Training snapshot"><div class="stat-card"><div class="stat-top"><span>Sessions · 7 days</span><span class="stat-icon">↗</span></div><div class="stat-value">${weekLogs.length}<small>/ 3 target</small></div><div class="stat-sub">Consistency before intensity</div></div><div class="stat-card"><div class="stat-top"><span>Work sets · 7 days</span><span class="stat-icon">▤</span></div><div class="stat-value">${weekSets}<small>recorded</small></div><div class="stat-sub">${allSetsCount} sets in your full log</div></div><div class="stat-card"><div class="stat-top"><span>Training coverage</span><span class="stat-icon">◎</span></div><div class="stat-value">${app.state.logs.length ? new Set(allExercises().map((exercise) => safeExerciseGroup(exercise.group))).size : 0}<small>muscle groups</small></div><div class="stat-sub">${balanceText}</div></div></section>
      <div class="dashboard-grid"><section class="panel panel-pad"><div class="panel-header"><div><h2 class="panel-title">This week's rhythm</h2><p class="panel-subtitle">Alternate A and B. Leave a rest day between lifting sessions.</p></div><button class="link-button" data-route="plan">Full plan →</button></div><div class="week-strip">${weekStrip}</div><div class="program-week-note"><span class="week-badge">WK ${week}</span><span><b>${escapeHTML(phase.name)}</b> · ${escapeHTML(phase.sets)} · ${escapeHTML(phase.effort)}</span></div><div class="split-heading"><h2>Suggested sessions</h2><small>${planned.join(" · ")}</small></div><div class="workout-tools"><button class="button small secondary" data-action="start-plan" data-session="A">Open Workout A</button><button class="button small secondary" data-action="start-plan" data-session="B">Open Workout B</button></div></section><section class="panel panel-pad"><div class="panel-header"><div><h2 class="panel-title">Recent sessions</h2><p class="panel-subtitle">Your latest saved training.</p></div><button class="link-button" data-route="log">Open log →</button></div><div class="recent-list">${recentList}</div></section></div>
      <section class="coach-card"><div class="coach-head"><span class="coach-icon">✳</span><div><b>Coach's corner</b><small>Suggestions based on what you've entered</small></div></div><div class="coach-list">${coaching.map((note) => `<div class="coach-item ${note.level || ""}"><span class="coach-dot"></span><span>${note.text}</span></div>`).join("")}</div></section>
      <div class="privacy-banner"><span class="lock">▣</span><span><b>Your log is private on this device.</b> It is saved in this browser only, not sent to the GitHub repository or a server. Use the download button in the header to keep a backup.</span></div>`;
  }

  function buildCoachingNotes() {
    const notes = [];
    if (!app.state.logs.length) {
      notes.push({ text: "Your first two sessions focused on chest, biceps, shoulders and triceps. The plan balances them with back, legs, hips and core work.", level: "warn" });
      notes.push({ text: "Numbers alone can't confirm technique. Use the movement cues, keep the lowering controlled and ask a qualified trainer to watch your form.", level: "" });
      notes.push({ text: "Begin with 2–3 lifting days per week and rest between full-body sessions. You don't need to train to failure to make progress.", level: "" });
      return notes;
    }
    const last14 = recentLogs(14);
    const groups = new Set(last14.flatMap((log) => log.exercises.map((exercise) => safeExerciseGroup(exercise.group))));
    if (!groups.has("Back") || !groups.has("Legs")) {
      const missing = [!groups.has("Back") ? "back/pulling" : "", !groups.has("Legs") ? "legs" : ""].filter(Boolean).join(" and ");
      notes.push({ text: `Your last 14 days do not show much ${missing} work. Try the next A/B session rather than adding extra arm exercises.`, level: "warn" });
    } else {
      notes.push({ text: "Your recent log includes both pulling and lower-body work. Keep alternating A/B and preserve rest days.", level: "" });
    }
    const painful = last14.some((log) => log.pain);
    if (painful) notes.push({ text: "You marked pain or unusual discomfort. Pause that movement; get qualified health advice if it persists or feels concerning.", level: "alert" });
    const sessions = recentLogs(7).length;
    if (sessions > 3) notes.push({ text: "You've logged more than three sessions this week. Protect recovery; the plan is designed around three nonconsecutive lifting days.", level: "warn" });
    else if (sessions < 2) notes.push({ text: "A steady 2–3 sessions per week is a useful starting rhythm. Add a session only if recovery is going well.", level: "" });
    const hardSets = last14.flatMap((log) => allSets(log)).filter((set) => set.rir !== "" && Number(set.rir) <= 1).length;
    if (hardSets >= 4) notes.push({ text: "Several sets were logged at 0–1 reps in reserve. Try finishing most sets with about 2–3 good reps left; frequent all-out sets aren't required.", level: "warn" });
    if (notes.length < 2) notes.push({ text: "Log your next session's load and reps so the app can compare the same exercise over time.", level: "" });
    notes.push({ text: "These are written-log checks, not a visual form assessment or diagnosis. Ask a trainer to observe new or uncertain movements.", level: "" });
    return notes;
  }

  function renderLog() {
    const log = app.editingId ? app.state.logs.find((item) => item.id === app.editingId) : null;
    return `<div class="page-heading"><div><div class="eyebrow">WRITE IT DOWN</div><h1>${log ? "Edit session" : "Log a workout"}</h1><p>Capture what you actually did. Your entries stay in this browser.</p></div><div class="workout-tools"><button class="button secondary" data-action="export-csv">Export CSV</button><button class="button secondary" data-action="import-json">Import backup</button></div></div>
      <div class="section-grid"><section class="panel form-panel"><form id="workout-form"><input type="hidden" name="logId" value="${log ? escapeHTML(log.id) : ""}"><div class="form-grid"><div class="field"><label for="workout-date">Date</label><input id="workout-date" name="date" type="date" value="${escapeHTML(log?.date || todayISO())}" required></div><div class="field"><label for="workout-title">Session name</label><input id="workout-title" name="title" type="text" maxlength="80" placeholder="e.g. Full body A" value="${escapeHTML(log?.title || "")}" required></div></div><hr class="form-divider"><div class="panel-header"><div><h2 class="panel-title">Exercises & work sets</h2><p class="panel-subtitle">Load in kg as shown on the machine or dumbbell. Bodyweight can be 0.</p></div><button type="button" class="button small secondary" data-action="add-exercise">＋ Exercise</button></div><div class="exercise-list" id="exercise-list">${(log?.exercises?.length ? log.exercises : [blankExercise()]).map(renderExerciseRow).join("")}</div><hr class="form-divider"><div class="field"><label class="check-row"><input type="checkbox" name="pain" ${log?.pain ? "checked" : ""}> I felt pain or unusual discomfort during this session.</label></div><div class="field section-gap"><label for="workout-notes">Notes (optional)</label><textarea id="workout-notes" name="notes" maxlength="500" placeholder="How did the session feel? Any exercise you want a trainer to check?">${escapeHTML(log?.notes || "")}</textarea></div><div class="form-actions"><button class="button" type="submit">${log ? "Save changes" : "Save workout"}</button><button class="button secondary" type="button" data-action="cancel-edit">Cancel</button>${log ? `<button class="button danger" type="button" data-action="delete-log" data-id="${escapeHTML(log.id)}">Delete session</button>` : ""}</div><p class="form-hint">Tip: record the equipment's displayed load. For dumbbells, note whether your weight is per hand in the session notes.</p></form></section>
        <aside class="side-stack"><section class="tip-panel"><h3>Use one of your starting templates</h3><p>These templates contain exercise names only. Enter your own dates, weights, sets and reps here; the app does not pre-fill or upload your personal history.</p><div class="template-list">${STARTER_TEMPLATES.map((template) => `<button class="template-button" data-action="start-template" data-template="${template.id}"><b>${escapeHTML(template.title)}</b><small>${template.exercises.length} exercises · add your own numbers</small></button>`).join("")}</div></section><section class="tip-panel"><h3>Simple log-based review</h3><p>The app can spot missing muscle groups, compare logged loads for the same exercise and flag reported pain. A text log cannot see your lifting technique.</p><button class="button small secondary section-gap" data-route="review">See training review</button></section><section class="tip-panel"><h3>Quick self-check</h3><p>Before saving, ask: was the movement controlled? Did the range feel comfortable? Could I repeat the next rep without changing form? If not, reduce load or stop.</p></section></aside></div>
      <div class="split-heading"><h2>Saved sessions</h2><small>${app.state.logs.length} total</small></div><div class="recent-list">${app.state.logs.length ? [...app.state.logs].sort((a, b) => b.date.localeCompare(a.date)).map(renderLogRow).join("") : `<div class="empty-state"><div class="empty-icon">▤</div><b>No sessions saved yet</b><p>Save a workout above to start your private history.</p></div>`}</div>`;
  }

  function blankExercise(name = "", group = "Other", sets = 1) {
    return { name, group, sets: Array.from({ length: sets }, () => ({ weight: "", reps: "", rir: "" })) };
  }
  function renderExerciseRow(exercise, index) {
    const group = safeExerciseGroup(exercise.group);
    const setRows = (exercise.sets?.length ? exercise.sets : [{ weight: "", reps: "", rir: "" }]).map((set, setIndex) => `<div class="set-row"><span class="set-index">${String(setIndex + 1).padStart(2, "0")}</span><input type="number" min="0" max="999" step="0.5" name="weight" aria-label="Set ${setIndex + 1} load in kilograms" placeholder="kg" value="${escapeHTML(set.weight)}"><input type="number" min="1" max="300" step="1" name="reps" aria-label="Set ${setIndex + 1} repetitions" placeholder="reps" value="${escapeHTML(set.reps)}"><select name="rir" aria-label="Set ${setIndex + 1} reps in reserve"><option value="">RIR*</option>${[0,1,2,3,4,5].map((value) => `<option value="${value}" ${String(set.rir) === String(value) ? "selected" : ""}>${value}</option>`).join("")}</select><button type="button" class="mini-icon remove-set" aria-label="Remove set">×</button></div>`).join("");
    return `<div class="exercise-row"><div class="exercise-head"><div class="field"><label>Exercise</label><input name="exerciseName" type="text" maxlength="80" placeholder="e.g. Seated cable row" value="${escapeHTML(exercise.name)}" required></div><div class="field"><label>Muscle group</label><select name="exerciseGroup">${GROUPS.map((item) => `<option value="${escapeHTML(item)}" ${group === item ? "selected" : ""}>${escapeHTML(item)}</option>`).join("")}</select></div><button type="button" class="mini-icon remove-exercise" aria-label="Remove exercise">−</button></div><div class="set-head"><span>SET</span><span>LOAD · KG</span><span>REPS</span><span>RIR*</span><span></span></div><div class="sets-list">${setRows}</div><div class="exercise-foot"><button type="button" class="link-button add-set">＋ Add set</button><span class="muted" style="font-size:8px">* Reps in reserve (optional)</span></div></div>`;
  }
  function renderLogRow(log) {
    return `<div class="recent-item"><div class="recent-date"><b>${formatDate(log.date, { day: "numeric" })}</b>${formatDate(log.date, { month: "short" }).toUpperCase()}</div><div><div class="recent-name">${escapeHTML(log.title)}</div><div class="recent-meta">${setCountText(log)} · ${log.exercises.length} exercises${log.pain ? " · discomfort noted" : ""}</div></div><div class="recent-actions"><button class="text-button" data-action="edit-log" data-id="${escapeHTML(log.id)}">Edit</button><button class="text-button" data-action="delete-log" data-id="${escapeHTML(log.id)}">Delete</button></div></div>`;
  }

  function renderPlan() {
    const week = app.activeWeek;
    const phase = phaseFor(week);
    const sessions = weekTemplate(week);
    const setText = week <= 4 ? "2 working sets" : week === 8 ? "2 easier sets" : week <= 7 ? "2–3 working sets" : "Mostly 3 working sets";
    const effort = week === 8 ? "Leave 3–4 reps in reserve" : week <= 4 ? "Leave about 3 reps in reserve" : week <= 7 ? "Leave 2–3 reps in reserve" : "Leave 1–3 good reps in reserve";
    const planCard = (letter) => {
      const movements = letter === "A" ? PLAN_A : PLAN_B;
      return `<section class="session-plan"><h3>WORKOUT ${letter}<span>${letter === "A" ? "PUSH + PULL + HINGE" : "SQUAT + PULL + PUSH"}</span></h3><p>Use ${setText.toLowerCase()} · ${effort.toLowerCase()}.</p>${movements.map((exercise) => `<div class="plan-exercise"><b>${escapeHTML(exercise.name)}</b><span>${escapeHTML(exercise.sets)} · ${escapeHTML(exercise.reps)}</span><small>${escapeHTML(exercise.group)} · ${escapeHTML(exercise.note)}</small></div>`).join("")}<button class="button small secondary section-gap" data-action="start-plan" data-session="${letter}">Log Workout ${letter}</button></section>`;
    };
    return `<div class="page-heading"><div><div class="eyebrow">12 WEEKS · BUILT FOR A BEGINNER</div><h1>Simple plan. Steady progress.</h1><p>Three nonconsecutive full-body sessions each week. Alternate A/B/A one week, then B/A/B.</p></div><button class="button secondary" data-route="log">Open workout log</button></div>
      <div class="plan-toolbar"><div class="week-picker" role="group" aria-label="Choose plan week">${Array.from({ length: 12 }, (_, index) => `<button class="week-button ${week === index + 1 ? "active" : ""}" data-action="select-week" data-week="${index + 1}">W${String(index + 1).padStart(2, "0")}</button>`).join("")}</div><span class="pill">${escapeHTML(phase.short)} · WEEKS ${phase.start}–${phase.end}</span></div>
      <section class="phase-card"><div class="phase-number">${String(week).padStart(2, "0")}</div><div><h2>${escapeHTML(phase.name)} · Week ${week}</h2><p>${escapeHTML(phase.focus)}</p></div><div class="phase-target">${escapeHTML(setText.toUpperCase())}<br>${escapeHTML(effort.toUpperCase())}</div></section>
      <div class="plan-columns">${planCard(sessions[0])}${planCard(sessions[1])}</div>
      <section class="progression-card"><h3>Your 12-week progression</h3><div class="progress-steps">${PHASES.map((item) => `<div class="progress-step"><span>WEEKS ${item.start}–${item.end}</span><b>${escapeHTML(item.name)}</b><p>${escapeHTML(item.sets)}. ${escapeHTML(item.effort)}. ${escapeHTML(item.focus)}</p></div>`).join("")}</div><div class="notice"><strong>Week 8 is deliberately lighter.</strong> Keep practicing the movements, reduce effort and let fatigue settle. The goal is to feel ready to build again—not to test a maximum.</div></section>
      <section class="panel panel-pad section-gap"><div class="panel-header"><div><h2 class="panel-title">How to add weight safely</h2><p class="panel-subtitle">Progress the same lift only when the reps stay controlled.</p></div><span class="pill">DOUBLE PROGRESSION</span></div><div class="progress-steps"><div class="progress-step"><span>01 · REPEAT</span><b>Keep the load steady</b><p>Use a comfortable weight and stay inside the rep range shown in the exercise guide.</p></div><div class="progress-step"><span>02 · EARN IT</span><b>Reach the top of the range</b><p>When every work set reaches 12 reps with stable form on two sessions, you may be ready.</p></div><div class="progress-step"><span>03 · INCREASE</span><b>Take the smallest step</b><p>Add the smallest available increment, then return toward the lower end of the rep range. If form changes, reduce it again.</p></div></div></section>
      <p class="source-note">This is general training education, not medical advice. ACSM's 2026 review emphasizes consistency and individualized training; around 10 weekly sets per muscle group can support hypertrophy, but it is not a starting requirement. <a href="https://acsm.org/resistance-training-guidelines-update-2026/" target="_blank" rel="noreferrer">Read ACSM's guidance</a>. The CDC recommends strength work for all major groups at least two days per week. <a href="https://www.cdc.gov/physical-activity-basics/guidelines/adults.html" target="_blank" rel="noreferrer">Read the CDC guidance</a>.</p>`;
  }

  function renderReview() {
    const logs = [...app.state.logs].sort((a, b) => b.date.localeCompare(a.date));
    const last14 = recentLogs(14);
    const groupCounts = Object.fromEntries(GROUPS.map((group) => [group, last14.flatMap((log) => log.exercises).filter((exercise) => safeExerciseGroup(exercise.group) === group).length]));
    const maxCount = Math.max(1, ...Object.values(groupCounts));
    const majorGroups = ["Legs", "Hips / glutes", "Back", "Chest", "Shoulders", "Biceps", "Triceps", "Core"];
    const coverage = majorGroups.map((group) => `<div class="coverage-row"><span>${escapeHTML(group)}</span><span class="coverage-track"><span class="coverage-fill" style="display:block;width:${Math.round((groupCounts[group] / maxCount) * 100)}%"></span></span><span class="coverage-count">${groupCounts[group]}</span></div>`).join("");
    const cues = (logs.slice(0, 3).flatMap((log) => log.exercises).map((exercise) => ({ exercise, cue: findCue(exercise.name) })).filter((item) => item.cue)).slice(0, 6);
    const trendItems = exerciseTrends().slice(0, 7);
    return `<div class="page-heading"><div><div class="eyebrow">THE LOG-BASED CHECK-IN</div><h1>Is your training balanced?</h1><p>Review patterns in your entries. This is not a visual technique check or a medical assessment.</p></div><button class="button secondary" data-action="export-csv">Export CSV</button></div>
      <div class="review-grid"><section class="review-card"><h3>Muscle-group coverage · 14 days</h3><p>Counts are logged exercise entries, not exact training volume. Include the whole body rather than chasing one area.</p><div class="coverage-list">${coverage}</div>${logs.length ? "" : `<div class="notice">The chart is empty until you log a session. Your first two workouts leaned toward chest/arms/shoulders; the plan adds back, legs, hips and core.</div>`}</section>
      <section class="review-card"><h3>Progression check</h3><p>Compare the same exercise with itself. Machine and dumbbell loads aren't comparable to each other.</p>${trendItems.length ? `<div class="history-list">${trendItems.map((item) => `<div class="history-row"><div><b>${escapeHTML(item.name)}</b><small>${item.sessions} ${item.sessions === 1 ? "session" : "sessions"} logged · latest ${formatDate(item.latest.date)}</small></div><span class="history-best">${item.latest.weight > 0 ? `${item.latest.weight} kg × ${item.latest.reps}` : `${item.latest.reps} reps`}</span></div>`).join("")}</div>` : `<div class="empty-state section-gap"><b>No lift trends yet</b><p>Enter at least one set with weight and reps to begin comparing.</p></div>`}</section>
      <section class="review-card"><h3>Coach's review</h3><p>What to consider next, based on the last two weeks of log data.</p><div class="cue-list">${buildCoachingNotes().map((note) => `<div class="cue-row"><b>${note.level === "alert" ? "Pause and review" : note.level === "warn" ? "Worth balancing" : "Next step"}</b><span>${note.text}</span></div>`).join("")}</div></section>
      <section class="review-card"><h3>Movement cues for your recent lifts</h3><p>Short reminders, not individualized form coaching. Ask a qualified trainer to observe a new movement.</p><div class="cue-list">${cues.length ? cues.map((item) => `<div class="cue-row"><b>${escapeHTML(item.exercise.name)}</b><span>${escapeHTML(item.cue)}</span></div>`).join("") : `<div class="cue-row"><b>Starting cue</b><span>Move smoothly, use a comfortable range, and stop a set before you have to change your form to finish.</span></div>`}</div></section></div>
      <section class="panel panel-pad section-gap"><div class="panel-header"><div><h2 class="panel-title">Data tools</h2><p class="panel-subtitle">Your training history never leaves this browser unless you export it.</p></div></div><div class="workout-tools"><button class="button secondary" data-action="export-json">Download JSON backup</button><button class="button secondary" data-action="import-json">Import JSON backup</button><button class="button secondary" data-action="export-csv">Download CSV</button><button class="button danger" data-action="clear-data">Clear this browser's data</button></div></section>
      <p class="source-note">The <a href="https://acsm.org/resistance-training-guidelines-update-2026/" target="_blank" rel="noreferrer">2026 ACSM overview</a> notes that consistent training and individualized volume matter more than a complicated routine. The <a href="https://www.cdc.gov/physical-activity-basics/guidelines/adults.html" target="_blank" rel="noreferrer">CDC adult guidance</a> identifies legs, hips, back, abdomen, chest, shoulders and arms among the major muscle groups. This tool cannot verify exercise form from text or diagnose pain.</p>`;
  }

  function findCue(name) {
    const normalized = String(name || "").toLowerCase();
    const match = EXERCISES.find((exercise) => normalized.includes(exercise.name.toLowerCase()) || exercise.name.toLowerCase().includes(normalized));
    return match?.cue || "Keep a comfortable range and a controlled lowering phase. If unsure, ask a qualified trainer to demonstrate the movement.";
  }
  function exerciseTrends() {
    const map = new Map();
    [...app.state.logs].sort((a, b) => a.date.localeCompare(b.date)).forEach((log) => {
      log.exercises.forEach((exercise) => {
        const name = String(exercise.name || "").trim();
        if (!name) return;
        const sets = (exercise.sets || []).filter((set) => Number(set.reps) > 0);
        if (!sets.length) return;
        const best = sets.reduce((top, set) => Number(set.weight || 0) > Number(top.weight || 0) || (Number(set.weight || 0) === Number(top.weight || 0) && Number(set.reps) > Number(top.reps)) ? set : top, sets[0]);
        const key = name.toLowerCase();
        if (!map.has(key)) map.set(key, { name, points: [] });
        map.get(key).points.push({ date: log.date, weight: Number(best.weight) || 0, reps: Number(best.reps) || 0 });
      });
    });
    return Array.from(map.values()).map((item) => ({ name: item.name, sessions: item.points.length, latest: item.points[item.points.length - 1], points: item.points })).sort((a, b) => b.latest.date.localeCompare(a.latest.date));
  }

  function renderGuide() {
    const query = (document.getElementById("guide-search")?.value || "").trim().toLowerCase();
    const list = EXERCISES.filter((exercise) => !query || `${exercise.name} ${exercise.group} ${exercise.cue}`.toLowerCase().includes(query));
    return `<div class="page-heading"><div><div class="eyebrow">MOVEMENT NOTES</div><h1>Exercise guide</h1><p>Use a comfortable range and ask a trainer for a live demonstration when you need one.</p></div><input id="guide-search" class="guide-search" type="search" placeholder="Find an exercise or muscle group" value="${escapeHTML(query)}" aria-label="Search exercise guide"></div>
      <div class="guide-grid">${list.map((exercise) => `<article class="guide-card"><div class="guide-card-top"><h3>${escapeHTML(exercise.name)}</h3><span class="group-tag">${escapeHTML(exercise.group)}</span></div><p>${escapeHTML(exercise.cue)}</p><button class="link-button section-gap" data-action="add-guide-exercise" data-name="${escapeHTML(exercise.name)}" data-group="${escapeHTML(exercise.group)}">＋ Add to a workout</button></article>`).join("") || `<div class="empty-state"><b>No guide entries match</b><p>Try another exercise name or muscle group.</p></div>`}</div>
      <div class="privacy-banner"><span class="lock">i</span><span><b>Form safety note.</b> These written cues are general reminders. They cannot verify your technique; ask a qualified trainer to check your movement. Stop if a movement causes sharp pain, dizziness or unusual symptoms.</span></div>`;
  }

  function startTemplate(templateId) {
    const template = STARTER_TEMPLATES.find((item) => item.id === templateId);
    if (!template) return;
    app.editingId = null;
    app.pendingExercises = template.exercises.map(([name, group]) => blankExercise(name, group, 3));
    app.pendingTitle = template.title;
    routeTo("log");
  }
  function startPlanSession(letter) {
    const exercises = letter === "A" ? PLAN_A : PLAN_B;
    app.editingId = null;
    app.pendingExercises = exercises.map((exercise) => blankExercise(exercise.name, GROUPS.includes(exercise.group) ? exercise.group : "Other", 2));
    app.pendingTitle = `Workout ${letter}`;
    routeTo("log");
  }

  function delegatedClick(event) {
    const routeButton = event.target.closest("[data-route]");
    if (routeButton) { routeTo(routeButton.dataset.route); return; }
    const button = event.target.closest("[data-action],.add-set,.remove-set,.remove-exercise");
    if (!button) return;
    if (button.matches(".add-set")) {
      const list = button.closest(".exercise-row").querySelector(".sets-list");
      list.insertAdjacentHTML("beforeend", `<div class="set-row"><span class="set-index">${String(list.children.length + 1).padStart(2, "0")}</span><input type="number" min="0" max="999" step="0.5" name="weight" placeholder="kg" aria-label="Set ${list.children.length + 1} load in kilograms"><input type="number" min="1" max="300" step="1" name="reps" placeholder="reps" aria-label="Set ${list.children.length + 1} repetitions"><select name="rir" aria-label="Set ${list.children.length + 1} reps in reserve"><option value="">RIR*</option>${[0,1,2,3,4,5].map((n) => `<option value="${n}">${n}</option>`).join("")}</select><button type="button" class="mini-icon remove-set" aria-label="Remove set">×</button></div>`);
      return;
    }
    if (button.matches(".remove-set")) {
      const list = button.closest(".sets-list");
      if (list.children.length <= 1) { showToast("Keep at least one set row for this exercise."); return; }
      button.closest(".set-row").remove();
      Array.from(list.children).forEach((row, index) => { row.querySelector(".set-index").textContent = String(index + 1).padStart(2, "0"); });
      return;
    }
    if (button.matches(".remove-exercise")) {
      const list = document.getElementById("exercise-list");
      if (list.children.length <= 1) { showToast("Keep at least one exercise row. Remove it only after adding another."); return; }
      button.closest(".exercise-row").remove(); return;
    }
    switch (button.dataset.action) {
      case "new-log": app.editingId = null; app.pendingExercises = [blankExercise()]; app.pendingTitle = ""; routeTo("log"); break;
      case "start-template": startTemplate(button.dataset.template); break;
      case "start-plan": startPlanSession(button.dataset.session); break;
      case "add-exercise": document.getElementById("exercise-list").insertAdjacentHTML("beforeend", renderExerciseRow(blankExercise())); break;
      case "cancel-edit": app.editingId = null; app.pendingExercises = null; app.pendingTitle = null; routeTo("log"); break;
      case "edit-log": app.editingId = button.dataset.id; app.pendingExercises = null; app.pendingTitle = null; routeTo("log"); break;
      case "delete-log": deleteLog(button.dataset.id); break;
      case "select-week": app.activeWeek = Number(button.dataset.week); render(); break;
      case "add-guide-exercise": app.pendingExercises = [blankExercise(button.dataset.name, button.dataset.group)]; app.pendingTitle = "Workout"; app.editingId = null; routeTo("log"); break;
      case "export-json": exportJSON(); break;
      case "import-json": document.getElementById("import-file").click(); break;
      case "export-csv": exportCSV(); break;
      case "clear-data": clearData(); break;
      default: break;
    }
  }

  function handleSubmit(event) {
    if (event.target.id !== "workout-form") return;
    event.preventDefault();
    const form = event.target;
    const title = form.elements.title.value.trim();
    const date = form.elements.date.value;
    if (!title || !date) { showToast("Add a session name and date first."); return; }
    const exercises = Array.from(form.querySelectorAll(".exercise-row")).map((row) => {
      const name = row.querySelector('[name="exerciseName"]').value.trim();
      const group = row.querySelector('[name="exerciseGroup"]').value;
      const rows = Array.from(row.querySelectorAll(".set-row"));
      const sets = rows.map((setRow) => ({
        weight: setRow.querySelector('[name="weight"]').value.trim(),
        reps: setRow.querySelector('[name="reps"]').value.trim(),
        rir: setRow.querySelector('[name="rir"]').value
      })).filter((set) => set.reps !== "");
      return { name, group, sets };
    }).filter((exercise) => exercise.name && exercise.sets.length);
    if (!exercises.length) { showToast("Add an exercise with at least one set and repetition count."); return; }
    const id = form.elements.logId.value || uid();
    const log = { id, date, title, exercises, pain: form.elements.pain.checked, notes: form.elements.notes.value.trim(), updatedAt: new Date().toISOString() };
    const existing = app.state.logs.findIndex((item) => item.id === id);
    if (existing >= 0) app.state.logs[existing] = log; else app.state.logs.push(log);
    app.state.logs.sort((a, b) => b.date.localeCompare(a.date));
    if (date < app.state.planStart) app.state.planStart = date;
    saveState();
    app.editingId = null; app.pendingExercises = null; app.pendingTitle = null; app.route = "dashboard"; app.activeWeek = weekNumber();
    history.replaceState(null, "", "#dashboard");
    render(); showToast("Workout saved on this device.");
  }

  function deleteLog(id) {
    const log = app.state.logs.find((item) => item.id === id);
    if (!log || !confirm(`Delete “${log.title}” from this browser? This cannot be undone unless you have a backup.`)) return;
    app.state.logs = app.state.logs.filter((item) => item.id !== id);
    saveState(); app.editingId = null; routeTo("log"); showToast("Session deleted from this browser.");
  }
  function clearData() {
    if (!app.state.logs.length) { showToast("There is no workout data to clear."); return; }
    if (!confirm("Delete all workout logs from this browser? Export a backup first if you might need them. This cannot be undone.")) return;
    app.state.logs = []; app.state.planStart = todayISO(); saveState(); render(); showToast("Local workout history cleared.");
  }
  function downloadFile(name, text, type) {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a"); link.href = url; link.download = name; document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function exportJSON() {
    downloadFile(`gymtracker-backup-${todayISO()}.json`, JSON.stringify({ app: "GymTracker", version: 1, exportedAt: new Date().toISOString(), logs: app.state.logs, planStart: app.state.planStart }, null, 2), "application/json");
    showToast("JSON backup downloaded. Keep it somewhere private.");
  }
  function csvCell(value) { return `"${String(value ?? "").replace(/"/g, '""')}"`; }
  function exportCSV() {
    const rows = [["date", "workout", "exercise", "muscle_group", "set_number", "load_kg", "reps", "rir", "pain_flag", "notes"]];
    [...app.state.logs].sort((a, b) => a.date.localeCompare(b.date)).forEach((log) => log.exercises.forEach((exercise) => exercise.sets.forEach((set, index) => rows.push([log.date, log.title, exercise.name, exercise.group, index + 1, set.weight, set.reps, set.rir, log.pain ? "yes" : "no", log.notes]))));
    downloadFile(`gymtracker-export-${todayISO()}.csv`, rows.map((row) => row.map(csvCell).join(",")).join("\n"), "text/csv;charset=utf-8");
    showToast("CSV export downloaded. Keep it somewhere private.");
  }
  async function importJSONFile(file) {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const logs = Array.isArray(parsed) ? parsed : parsed.logs;
      if (!Array.isArray(logs) || !logs.every(isValidLog)) throw new Error("not a workout backup");
      const merge = confirm(`This file contains ${logs.length} workout(s). OK = merge with current history. Cancel = replace current history.`);
      const clean = logs.map((log) => ({ ...log, exercises: log.exercises.map((exercise) => ({ name: String(exercise.name || "").slice(0, 80), group: safeExerciseGroup(exercise.group), sets: (exercise.sets || []).filter((set) => Number(set.reps) > 0).map((set) => ({ weight: String(set.weight ?? ""), reps: String(set.reps), rir: String(set.rir ?? "") })) })) }));
      if (merge) {
        const byId = new Map(app.state.logs.map((log) => [log.id, log])); clean.forEach((log) => byId.set(log.id, log)); app.state.logs = Array.from(byId.values());
      } else app.state.logs = clean;
      app.state.logs.sort((a, b) => b.date.localeCompare(a.date));
      if (parsed.planStart) app.state.planStart = parsed.planStart;
      saveState(); render(); showToast("Workout backup restored in this browser.");
    } catch (_) { showToast("That file does not look like a GymTracker JSON backup."); }
    document.getElementById("import-file").value = "";
  }

  document.addEventListener("click", delegatedClick);
  document.addEventListener("submit", handleSubmit);
  document.addEventListener("input", (event) => {
    if (event.target.id === "guide-search") {
      const cursor = event.target.selectionStart; const value = event.target.value; render(); const newInput = document.getElementById("guide-search"); newInput.focus(); newInput.setSelectionRange(cursor, cursor);
    }
  });
  document.getElementById("export-json").addEventListener("click", exportJSON);
  document.getElementById("import-file").addEventListener("change", (event) => importJSONFile(event.target.files?.[0]));
  window.addEventListener("hashchange", () => { app.route = location.hash.replace("#", "") || "dashboard"; render(); });
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) { app.state = loadState(); render(); showToast("Local workout data refreshed in another tab."); }
  });

  // Pre-fill a selected template only after the log view has been built.
  const originalRender = render;
  render = function renderWithPendingTemplate() {
    originalRender();
    if (app.route === "log" && app.pendingExercises) {
      const list = document.getElementById("exercise-list");
      if (list) list.innerHTML = app.pendingExercises.map(renderExerciseRow).join("");
      const title = document.querySelector('#workout-form [name="title"]');
      if (title && app.pendingTitle) title.value = app.pendingTitle;
      app.pendingExercises = null;
    }
  };
  render();
})();
