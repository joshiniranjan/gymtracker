(() => {
  "use strict";
  const STORAGE_KEY = "gymtracker.daily-plan.v1";
  const DATA_URLS = { muscle: "./data/muscle_gain.json", fatloss: "./data/fat_loss.json" };
  const photoFiles = {
    "Chest press": "chest-press.jpg", "Incline chest press": "incline-chest-press.jpg", "Cable or pec-deck chest fly": "pec-deck-chest-fly.jpg", "Pec-deck chest fly": "pec-deck-chest-fly.jpg",
    "Incline dumbbell curl": "incline-dumbbell-curl.jpg", "Hammer curl": "hammer-curl.jpg", "Concentration curl": "concentration-curl.jpg", "Lat pulldown": "lat-pulldown.jpg", "Seated cable row": "seated-cable-row.jpg", "Chest-supported dumbbell row": "chest-supported-dumbbell-row.jpg",
    "Triceps pushdown": "triceps-pushdown.jpg", "Cable triceps pushdown": "triceps-pushdown.jpg", "Overhead triceps extension (cable or dumbbell)": "overhead-triceps-extension.jpg", "Overhead triceps extension": "overhead-triceps-extension.jpg", "Close-grip chest press (light, controlled)": "chest-press.jpg",
    "Leg press": "leg-press.jpg", "Dumbbell Romanian deadlift": "dumbbell-romanian-deadlift.jpg", "Seated or lying leg curl": "seated-leg-curl.jpg", "Seated leg curl": "seated-leg-curl.jpg", "Plank": "plank.jpg", "Dead bug": "dead-bug.jpg", "Bird dog": "dead-bug.jpg", "Seated dumbbell press": "seated-dumbbell-press.jpg", "Dumbbell lateral raise": "dumbbell-lateral-raise.jpg", "Cable or reverse pec-deck rear-delt fly": "face-pull.jpg",
    "Chair squat or bodyweight squat": "leg-press.jpg", "Incline push-up (wall, counter, or sturdy bench)": "close-grip-push-up.jpg", "Backpack or band row": "seated-cable-row.jpg", "Glute bridge": "dumbbell-romanian-deadlift.jpg", "Dead bug, alternating heel tap": "dead-bug.jpg", "Hip hinge / Romanian deadlift with backpack": "dumbbell-romanian-deadlift.jpg", "Supported reverse lunge or low step-up": "leg-press.jpg", "Overhead press with light bottles or band": "seated-dumbbell-press.jpg", "Calf raise holding support": "leg-press.jpg"
  };
  const cues = {
    "Chest press": "Set handles at mid-chest, keep shoulders relaxed, and press smoothly through a comfortable range.",
    "Incline chest press": "Use a modest incline, keep feet planted, and lower slowly without pinching the shoulder.",
    "Cable or pec-deck chest fly": "Keep a soft bend in the elbows and use a light, comfortable chest stretch.",
    "Incline dumbbell curl": "Keep shoulders relaxed and upper arms steady; lower each rep slowly.",
    "Hammer curl": "Keep palms facing inward and elbows near your sides; avoid swinging.",
    "Concentration curl": "Brace the upper arm gently against the inner thigh and avoid torso movement.",
    "Lat pulldown": "Pull in front toward the upper chest; keep shoulders down and never pull behind the neck.",
    "Seated cable row": "Sit tall, pull elbows toward hips, and avoid rocking your torso.",
    "Chest-supported dumbbell row": "Keep chest supported and neck relaxed; pull without shrugging.",
    "Triceps pushdown": "Keep elbows near your sides and return the handle slowly.",
    "Overhead triceps extension": "Use a light load and pain-free range; keep ribs comfortably stacked.",
    "Close-grip chest press": "Use a light, controlled press; keep wrists comfortable and elbows close.",
    "Leg press": "Keep your whole foot planted and lower only as far as your hips stay against the pad.",
    "Dumbbell Romanian deadlift": "Keep weights close and hinge at the hips with a long, comfortable back.",
    "Seated or lying leg curl": "Align knees with the machine pivot and return the weight slowly.",
    "Plank": "Keep a steady line through shoulders and hips; stop when you can no longer hold position.",
    "Dead bug": "Move opposite arm and leg only while your back stays steady.",
    "Bird dog": "Reach opposite arm and leg without twisting or arching.",
    "Seated dumbbell press": "Use a light load, supported back, and comfortable pain-free range.",
    "Dumbbell lateral raise": "Use very light weights and avoid swinging or shrugging.",
    "Cable or reverse pec-deck rear-delt fly": "Keep shoulders relaxed and use a light controlled pull.",
    "Chair squat or bodyweight squat": "Sit back to a chair, stand smoothly, and keep knees tracking with toes.",
    "Incline push-up (wall, counter, or sturdy bench)": "Keep body in a straight line and lower under control; raise the support to make it easier.",
    "Backpack or band row": "Pull the elbow toward the hip; keep the shoulder relaxed and torso steady.",
    "Glute bridge": "Lift hips by squeezing glutes; avoid arching the lower back.",
    "Dead bug, alternating heel tap": "Brace gently and use a small range that keeps the back comfortable.",
    "Hip hinge / Romanian deadlift with backpack": "Push hips back with soft knees and a comfortable, steady spine.",
    "Supported reverse lunge or low step-up": "Hold a stable support and use a shallow, pain-free range.",
    "Overhead press with light bottles or band": "Press through a comfortable range and keep ribs stacked over hips.",
    "Bird dog": "Reach opposite arm and leg without twisting; shorten the reach as needed.",
    "Calf raise holding support": "Rise and lower slowly while holding a stable support."
  };
  const steps = {
    "Chest press": ["Set the seat so handles begin around mid-chest; plant your feet and keep your back supported.", "Hold the handles with wrists straight and shoulders relaxed.", "Press smoothly and stop just before your elbows lock.", "Return slowly to a comfortable starting position."],
    "Incline chest press": ["Set the bench or machine to a modest incline and handles near upper-chest level.", "Plant your feet and keep your back supported.", "Press smoothly without shrugging or locking your elbows.", "Lower slowly to a comfortable stretch; stop if the shoulder pinches."],
    "Cable or pec-deck chest fly": ["Adjust the handles or pads around mid-chest height and sit with feet planted.", "Keep a soft bend in your elbows and shoulders relaxed.", "Bring the handles together without leaning or forcing a deep stretch.", "Open slowly to a comfortable range."],
    "Incline dumbbell curl": ["Sit back on a modestly inclined bench with light dumbbells.", "Let arms hang comfortably and keep shoulders relaxed.", "Curl without swinging or moving upper arms forward.", "Lower slowly; do not force a deep stretch."],
    "Hammer curl": ["Stand or sit tall with light dumbbells and palms facing each other.", "Keep elbows near your sides and wrists neutral.", "Curl without swinging; pause briefly near the top.", "Lower slowly to a comfortable start."],
    "Concentration curl": ["Sit securely and brace the back of your upper arm gently against your inner thigh.", "Curl by bending the elbow; keep your torso still.", "Pause briefly without twisting your wrist or shoulder.", "Lower slowly without forcing a hard lock."],
    "Lat pulldown": ["Set the thigh pad snugly and take a comfortable grip just wider than shoulder-width.", "Sit tall with a slight lean back, shoulders down, and abdomen gently braced.", "Pull the bar toward your upper chest by driving elbows down; never pull behind your neck.", "Let the bar rise slowly until arms are comfortably long."],
    "Seated cable row": ["Sit tall with feet supported and knees slightly bent; hold the handle with arms comfortably extended.", "Brace gently and pull elbows toward hips without leaning back.", "Pause briefly with shoulder blades gently drawn back.", "Let the cable pull your arms forward slowly without rounding or rocking."],
    "Chest-supported dumbbell row": ["Set an incline bench to a modest angle and brace your chest against the pad.", "Hold light dumbbells beneath your shoulders with your neck relaxed.", "Pull elbows toward your lower ribs without lifting your chest or shrugging.", "Lower slowly until arms are long again; avoid swinging."],
    "Triceps pushdown": ["Set the cable high and choose a light load; stand close with elbows beside your ribs.", "Hold the handle with wrists straight and shoulders relaxed.", "Press the handle down by straightening elbows without moving upper arms.", "Return slowly; do not let the weight stack slam."],
    "Overhead triceps extension": ["Use a very light dumbbell or cable and stand or sit securely with ribs relaxed.", "Hold the weight overhead only as comfortably as you can, elbows mostly forward.", "Bend elbows to lower through a pain-free range.", "Straighten smoothly without flaring ribs; stop if shoulder or elbow hurts."],
    "Close-grip chest press": ["Set machine handles around mid-chest and use a light load.", "Keep wrists comfortable and elbows nearer your sides than in a wide press.", "Press smoothly without locking elbows hard.", "Lower under control and stop if shoulder, wrist, or elbow hurts."],
    "Seated or lying leg curl": ["Adjust the seat or pad so knees line up with the machine pivot.", "Start light and keep your hips and back supported.", "Curl the pad by bending knees without lifting hips.", "Return slowly and keep the weight stack controlled."],
    "Leg press": ["Adjust the seat and start light; place your whole foot on the platform about hip-width apart.", "Brace gently and lower until knees bend comfortably while hips and back stay against the pad.", "Push through the middle of your feet and straighten without locking knees.", "Return slowly; stop before the weight stack rests between reps."],
    "Dumbbell Romanian deadlift": ["Stand hip-width with soft knees and light dumbbells close to your thighs.", "Keep your back long and push hips backward as weights slide down your legs.", "Stop at a gentle hamstring stretch; do not chase the floor or round your back.", "Bring hips forward to stand tall without leaning back."],
    "Plank": ["Place forearms down with elbows under shoulders; start from knees if needed.", "Make a steady line through shoulders and hips; brace abdomen and glutes gently.", "Breathe normally and hold only while position stays steady.", "Lower with control when hips sag or breathing becomes difficult."],
    "Dead bug": ["Lie on your back with knees above hips and arms reaching up; brace gently.", "Extend one arm and the opposite leg only as far as you can keep your back steady.", "Return to start and alternate sides while breathing normally.", "Shorten the reach or tap one heel if your back arches."],
    "Bird dog": ["Start on hands and knees with hands under shoulders and knees under hips.", "Brace gently and reach one arm with the opposite leg.", "Keep hips level; do not twist or arch.", "Return slowly and alternate sides."],
    "Seated dumbbell press": ["Sit with back supported and feet planted; start with light dumbbells at shoulder height.", "Keep wrists over elbows and ribs comfortably stacked.", "Press in a comfortable path without shrugging or arching.", "Lower under control to a pain-free range."],
    "Dumbbell lateral raise": ["Stand or sit tall with very light dumbbells and elbows softly bent.", "Raise arms out to the sides only as high as comfortable.", "Keep neck relaxed; do not swing or shrug.", "Lower slowly to your sides."],
    "Cable or reverse pec-deck rear-delt fly": ["Set a cable or reverse-fly machine so handles start around chest height; choose a light load.", "Keep chest supported or torso steady, with shoulders relaxed.", "Move arms outward using control without shrugging or arching.", "Return slowly to the start position."],
    "Chair squat or bodyweight squat": ["Stand in front of a sturdy chair with feet about hip-width apart.", "Push hips back and bend knees to sit or lightly touch the chair.", "Keep feet planted and knees following the toes.", "Stand smoothly; use a higher seat or smaller range if needed."],
    "Incline push-up (wall, counter, or sturdy bench)": ["Place hands on a secure wall, counter or fixed bench, slightly wider than shoulders.", "Step back and brace so head, hips and heels make a steady line.", "Bend elbows and lower chest toward the support under control.", "Press away smoothly; use a higher support if form changes."],
    "Backpack or band row": ["Use a securely packed light backpack or an anchored band.", "Hinge slightly at the hips and keep your torso steady.", "Pull elbows toward your hips without shrugging.", "Return slowly until arms are comfortably long."],
    "Glute bridge": ["Lie on your back with knees bent and feet planted hip-width apart.", "Brace gently and keep ribs relaxed over your hips.", "Press through feet and lift hips by squeezing glutes.", "Lower slowly before your lower back arches."],
    "Dead bug, alternating heel tap": ["Lie on your back with knees bent or lifted to a comfortable tabletop position.", "Gently brace so your back stays steady and breathe normally.", "Tap one heel away, then return and alternate sides.", "Use a smaller reach if your back arches or feels uncomfortable."],
    "Hip hinge / Romanian deadlift with backpack": ["Hold a light backpack close to your body; soften your knees.", "Push hips backward while keeping your spine comfortable and long.", "Stop at a gentle hamstring stretch; do not chase the floor.", "Stand tall by bringing hips forward without leaning back."],
    "Supported reverse lunge or low step-up": ["Stand beside a sturdy support and hold it lightly.", "Step back or onto a low stable step using a comfortable range.", "Keep the front foot planted and move with control.", "Return to standing; use a chair squat instead if balance or knees require."],
    "Overhead press with light bottles or band": ["Stand or sit tall with light bottles at shoulder height.", "Keep ribs comfortably stacked and shoulders relaxed.", "Press upward only through a pain-free range.", "Lower slowly to the starting position."],
    "Bird dog": ["Start on hands and knees with hands below shoulders.", "Brace gently and reach one arm and the opposite leg.", "Keep hips level and avoid twisting or arching.", "Return slowly and alternate sides."],
    "Calf raise holding support": ["Stand with feet hip-width apart and hold a stable support.", "Rise by pressing through the balls of your feet.", "Pause briefly without rolling ankles outward.", "Lower slowly through a comfortable range."]
  };
  Object.assign(photoFiles, {
    "Cable chest fly": "pec-deck-chest-fly.jpg",
    "Lat pulldown": "lat-pulldown.jpg",
    "Seated cable row": "seated-cable-row.jpg",
    "Rope triceps pushdown": "triceps-pushdown.jpg",
    "Cable face pull": "face-pull.jpg",
    "Pallof press": "pallof-core-press.jpg",
    "Bird dog": "dead-bug.jpg",
    "Cable goblet squat to bench": "leg-press.jpg",
    "Supported reverse lunge or low step-up": "leg-press.jpg",
    "Calf raise holding support": "leg-press.jpg"
  });
  delete photoFiles["Bird dog"];
  delete photoFiles["Cable goblet squat to bench"];
  delete photoFiles["Supported reverse lunge or low step-up"];
  delete photoFiles["Calf raise holding support"];
  Object.assign(cues, {
    "Cable chest press": "Set the pulleys around chest height, use a staggered stance, and press smoothly without twisting; choose a light load.",
    "Incline cable chest press": "Use a modest incline bench between low pulleys; keep feet planted and lower only through a comfortable shoulder range.",
    "Cable chest fly": "Set pulleys around chest height, keep a soft bend in the elbows, and bring hands together without forcing a deep stretch.",
    "Cable biceps curl": "Face the low pulley, keep elbows near your sides, and curl without swinging; lower slowly.",
    "Rope hammer curl": "Use a low pulley rope with palms facing inward; keep upper arms still and return under control.",
    "Single-arm cable curl": "Face away or sideways from a low pulley as comfortable; keep the elbow steady and use a light, controlled range.",
    "Single-arm cable row": "Use a single handle, brace in a stable stance, and row elbow toward hip without rotating your torso.",
    "Rope triceps pushdown": "Set the pulley high, keep elbows beside your ribs, press down smoothly, and return slowly.",
    "Overhead cable triceps extension": "Use a light rope and comfortable overhead range; keep ribs relaxed and elbows steady.",
    "Cable cross-body triceps extension": "Use a light single handle at shoulder height, keep the upper arm comfortable, and extend across the body without twisting.",
    "Cable pull-through": "Set the pulley low behind you, hold a rope between your legs, and hinge at the hips with a comfortable back.",
    "Cable crunch": "Kneel facing a high pulley, hold the rope by your temples, and curl ribs toward hips without pulling with your arms.",
    "Pallof press": "Stand side-on to a chest-height pulley and press hands forward while resisting trunk rotation.",
    "Seated cable shoulder press": "Sit securely facing away from low pulleys, start light, keep ribs stacked, and press only through a pain-free range.",
    "Cable lateral raise": "Use a low pulley and very light load; raise the arm slightly forward of your side without shrugging.",
    "Cable rear-delt fly": "Use light handles around chest height and move arms outward with shoulders relaxed and torso steady.",
    "Cable goblet squat to bench": "Hold a light low-pulley rope at chest height, sit toward a sturdy bench, and keep knees tracking with toes; use a chair squat if setup feels awkward.",
    "Standing cable chest press": "Set handles around chest height, use a staggered stance, and press without twisting; substitute a wall or counter incline push-up if needed.",
    "Cable Romanian deadlift": "Use low handles or a rope, keep the cable close, soften knees, and push hips back with a comfortable spine.",
    "Cable face pull": "Set the rope around face height, pull toward your upper chest/face, and avoid shrugging or arching."
  });
  Object.assign(steps, {
    "Cable chest press": ["Set both pulleys around chest height and attach handles; start with a light load.", "Stand in a staggered stance, brace gently, and keep shoulders relaxed.", "Press hands forward without twisting or locking elbows hard.", "Return slowly until elbows are comfortably behind your torso; stop sooner if the shoulder pinches."],
    "Incline cable chest press": ["Place a modest-incline bench between low pulleys and attach handles.", "Sit back with feet planted and handles near upper chest; begin very light.", "Press upward and forward smoothly without shrugging or arching.", "Lower slowly to a comfortable stretch; stop if the shoulder feels pinched."],
    "Cable chest fly": ["Set pulleys around chest height and choose a light load.", "Stand centered with a soft bend in elbows and shoulders relaxed.", "Bring hands together in a gentle arc without leaning or forcing a stretch.", "Open slowly until you feel a comfortable chest stretch."],
    "Cable biceps curl": ["Attach a straight bar or single handle to a low pulley and stand close.", "Keep elbows beside your ribs and wrists straight.", "Curl smoothly without swinging your body.", "Lower slowly until arms are comfortably long."],
    "Rope hammer curl": ["Attach a rope to a low pulley and hold the ends with palms facing inward.", "Stand tall with elbows beside your body.", "Curl without swinging; keep wrists neutral.", "Lower slowly and keep the weight stack controlled."],
    "Single-arm cable curl": ["Attach a single handle to a low pulley and stand in a balanced position.", "Keep the working elbow close to your side and shoulders relaxed.", "Curl smoothly through a comfortable range without turning your torso.", "Lower slowly; repeat on the other side."],
    "Single-arm cable row": ["Attach one handle around waist height and stand or sit securely.", "Brace gently with a long, comfortable spine.", "Pull the elbow toward your hip without rotating your trunk.", "Reach forward slowly; repeat on the other side."],
    "Rope triceps pushdown": ["Set a rope at a high pulley and stand close with a light load.", "Keep elbows beside your ribs and wrists neutral.", "Press down by straightening elbows; separate rope ends only comfortably.", "Return slowly without letting the stack slam."],
    "Overhead cable triceps extension": ["Attach a rope to a low pulley and face away, or use a high pulley setup that feels stable.", "Hold the rope with elbows pointing comfortably forward and ribs relaxed.", "Straighten elbows through a pain-free range without flaring your back.", "Bend elbows slowly; stop if shoulder or elbow discomfort appears."],
    "Cable cross-body triceps extension": ["Attach a single handle around shoulder height and use a light load.", "Stand securely with the working upper arm comfortable and close to your side.", "Straighten the elbow, moving the hand gently across the body without trunk rotation.", "Return slowly and switch sides."],
    "Cable pull-through": ["Set the pulley at its lowest position and attach a rope; stand facing away with cable between your legs.", "Step forward until the cable is gently tensioned; hold rope ends and soften knees.", "Push hips back, then stand by driving hips forward while keeping your spine comfortable.", "Let hips move back again under control; stop if the low back feels uncomfortable."],
    "Cable crunch": ["Attach a rope to a high pulley and kneel facing the machine at a comfortable distance.", "Hold the rope beside your temples; keep hips mostly still.", "Exhale and curl ribs toward hips without pulling with your arms.", "Return slowly until abdomen is gently lengthened."],
    "Pallof press": ["Set a single handle at chest height and stand side-on, far enough away for light tension.", "Hold handle at your chest with feet stable and knees soft.", "Press hands forward while keeping your trunk facing ahead.", "Bring hands back slowly; repeat on the other side."],
    "Seated cable shoulder press": ["Place a stable bench facing away from low pulleys; attach handles and start very light.", "Sit with feet planted, handles at shoulder level, and ribs comfortably stacked.", "Press upward through a pain-free range without shrugging or arching.", "Lower slowly; stop if the shoulder pinches."],
    "Cable lateral raise": ["Attach a single handle to a low pulley and stand side-on with a light load.", "Keep a soft elbow bend and shoulder relaxed.", "Raise the arm slightly forward of your side only as high as comfortable.", "Lower slowly and repeat on the other side."],
    "Cable rear-delt fly": ["Set two pulleys around chest height and use very light handles.", "Stand centered with knees soft and shoulders relaxed.", "Move hands outward in a controlled arc without shrugging or arching.", "Return slowly to the starting position."],
    "Cable goblet squat to bench": ["Attach a rope to a low pulley and hold the ends close to your chest; start light.", "Stand facing the pulley with a sturdy bench behind you and feet about hip-width.", "Sit back toward the bench, keeping feet planted and knees tracking with toes.", "Stand smoothly; use a chair squat without the cable if setup or balance feels uncertain."],
    "Standing cable chest press": ["Set handles around chest height and choose a light resistance.", "Stand in a staggered stance with hands near chest and trunk steady.", "Press forward without twisting; stop before elbows lock hard.", "Return slowly; use an incline wall/counter push-up if cable setup is unavailable."],
    "Cable Romanian deadlift": ["Attach two handles or a rope to low pulleys and stand securely facing the machine.", "Hold the cable close, soften knees, and keep shoulders relaxed.", "Push hips backward with a comfortable spine and a gentle hamstring stretch.", "Stand tall by bringing hips forward; use a backpack hinge if cable setup is unavailable."],
    "Cable face pull": ["Set a rope around face height and take a light, comfortable grip.", "Stand tall with ribs relaxed and elbows soft.", "Pull rope toward upper chest/face with elbows out comfortably; avoid shrugging.", "Return slowly until arms are long without leaning forward."],
    "Seated cable row": ["Sit tall with feet supported and knees slightly bent; take a comfortable handle.", "Brace gently and pull elbows toward hips without leaning back.", "Pause briefly with shoulder blades gently drawn back.", "Let the cable pull your arms forward slowly without rounding or rocking."]
  });
  let programs = {};
  let state = { profile: "muscle", week: 1, day: new Date().getDay() === 0 ? 6 : new Date().getDay() - 1, checks: {} };
  let toastTimer;
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const app = document.getElementById("app");
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function loadState() {
    try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); return { ...state, ...saved, week: Math.min(18, Math.max(1, Number(saved.week) || 1)), day: Math.min(6, Math.max(0, Number(saved.day) || 0)), checks: saved.checks && typeof saved.checks === "object" ? saved.checks : {} }; }
    catch (_) { return state; }
  }
  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) { toast("Couldn't save on this device. Check browser storage settings."); } }
  const isGain = () => state.profile === "muscle";
  const plan = () => programs[state.profile];
  const weekday = () => days[state.day];
  function weekInfo() {
    if (isGain()) {
      if (state.week <= 2) return { phase: "Learn the movements", summary: "2 work sets per exercise · practise technique and leave about 2–3 good reps in reserve." };
      if (state.week <= 6) return { phase: "Build your base", summary: "3 work sets per exercise · add reps gradually while keeping every rep controlled." };
      if (state.week <= 11) return { phase: "Progress steadily", summary: "3 work sets · when every set reaches the top of its rep range with good form, add the smallest practical load." };
      if (state.week === 12 || state.week === 18) return { phase: "Consolidate", summary: "Easier week · use 2 sets and comfortable loads, then recover well." };
      return { phase: "Optional extension", summary: "Repeat the steady progression approach from weeks 7–11. Take an easier week sooner if tired or stalled." };
    }
    const items = plan().training.progression;
    const item = state.week <= 2 ? items[0] : state.week <= 4 ? items[1] : state.week <= 8 ? items[2] : state.week <= 12 ? items[3] : items[4];
    return { phase: state.week <= 12 ? "Gradual fat-loss plan" : "Optional extension", summary: `${item.strength} ${item.walking}` };
  }
  function daySchedule() {
    if (isGain()) return plan().plan.schedule.find(x => x.day === weekday()) || { day: weekday(), session: "Rest" };
    return plan().training.week_schedule.find(x => x.day === weekday()) || { day: weekday(), session: "Rest" };
  }
  function workoutsForDay() {
    const schedule = daySchedule();
    if (isGain()) return plan().plan.sessions.find(x => x.day === weekday())?.exercises || [];
    if (schedule.session === "Strength A") return plan().training.strength_A.map(x => ({ exercise: x.movement, muscle: "Strength", reps: x.sets_reps, cue: x.cues }));
    if (schedule.session === "Strength B") return plan().training.strength_B.map(x => ({ exercise: x.movement, muscle: "Strength", reps: x.sets_reps, cue: x.cues }));
    return [];
  }
  function mealsForDay() {
    const data = isGain() ? plan().meal_examples.days : plan().meal_plan.days;
    return data.find(x => x.day === weekday())?.meals || [];
  }
  function entryKey(kind, index) { return `${state.profile}-w${state.week}-d${state.day}-${kind}-${index}`; }
  function completion() {
    const tasks = workoutsForDay().length + mealsForDay().length + (workoutsForDay().length ? 0 : 1);
    const done = Array.from({ length: tasks }, (_, i) => state.checks[entryKey("task", i)]).filter(Boolean).length;
    return { done, tasks, pct: tasks ? Math.round(done / tasks * 100) : 0 };
  }
  function renderExercise(ex, index) {
    const name = ex.exercise || ex.movement;
    const baseName = name.replace(/\s*\([^)]*\)/g, "");
    const lookupName = Object.keys(cues).find(key => baseName.toLowerCase().startsWith(key.toLowerCase())) || baseName;
    const repText = ex.reps || ex.sets_reps || "";
    const prescription = isGain() ? `${state.week <= 2 || state.week === 12 || state.week === 18 ? 2 : 3} sets × ${repText}` : `${state.week <= 2 ? "1–2" : state.week >= 9 ? "2–3" : 2} sets × ${repText}`;
    const photo = photoFiles[name] || photoFiles[lookupName];
    const img = photo ? `<img class="exercise-img" src="./assets/exercises/${esc(photo)}" alt="Exercise reference: ${esc(name)}" loading="lazy">` : "";
    const stepsList = steps[name] || steps[lookupName] || ["Set up in a stable, comfortable position and begin with an easy practice repetition.", "Move through a controlled, pain-free range and breathe normally.", "Stop the set when your form starts to change; rest before the next set."];
    const cue = ex.cue || cues[name] || cues[lookupName] || "Move smoothly, use a comfortable range, and stop if you feel sharp or unusual pain.";
    const checked = state.checks[entryKey("task", index)] ? "checked" : "";
    return `<article class="exercise-card"><div class="exercise-main"><label class="check-label"><input type="checkbox" data-check="${index}" ${checked}><span class="check-box" aria-hidden="true">✓</span><span class="exercise-number">${String(index + 1).padStart(2, "0")}</span></label><div class="exercise-copy"><div class="exercise-meta">${esc(ex.muscle || "STRENGTH")} <span>·</span> ${esc(prescription)}</div><h3>${esc(name)}</h3><p>${esc(cue)}</p></div></div>${img}<details class="steps"><summary>How to do it</summary><ol>${stepsList.map(s => `<li>${esc(s)}</li>`).join("")}</ol></details></article>`;
  }
  function renderMeal(meal, index) {
    const name = meal.name || meal.meal || "Meal";
    const food = meal.ingredients || meal.foods || "";
    const method = meal.method;
    return `<article class="meal-card"><div class="meal-time">${esc(meal.time || "")} <span>${esc(meal.name ? "RECIPE" : "MEAL")}</span></div><label class="meal-check"><input type="checkbox" data-check="${workoutsForDay().length + (workoutsForDay().length ? 0 : 1) + index}" ${state.checks[entryKey("task", workoutsForDay().length + (workoutsForDay().length ? 0 : 1) + index)] ? "checked" : ""}><span class="check-box" aria-hidden="true">✓</span></label><h3>${esc(name)}</h3><p>${esc(food)}</p>${method ? `<details class="recipe"><summary>Recipe & method</summary><div><b>Ingredients</b><p>${esc(meal.ingredients)}</p><b>Method</b><p>${esc(method)}</p></div></details>` : ""}</article>`;
  }
  function render() {
    if (!programs.muscle || !programs.fatloss) return;
    const data = plan();
    const schedule = daySchedule();
    const exercises = workoutsForDay();
    const meals = mealsForDay();
    const info = weekInfo();
    const done = completion();
    const dayLabel = `${weekday()} · WEEK ${state.week}`;
    const isRestDay = schedule.session.toLowerCase().includes("rest") || schedule.duration === "Rest";
    const timeLabel = isRestDay ? "REST DAY" : exercises.length ? "WORKOUT · 8:00 AM" : "ACTIVITY · 8:00 AM";
    document.getElementById("profile-select").value = state.profile;
    const title = isGain() ? "Build muscle, one day at a time." : "A steady, supportive routine.";
    const subtitle = isGain() ? "A clear training rhythm, progressive strength work, and Nepali-inspired meals." : "Strength, walking, and satisfying Nepali meals—with no crash dieting or rigid calorie target.";
    let workoutMarkup;
    if (exercises.length) workoutMarkup = `<div class="exercise-list">${exercises.map(renderExercise).join("")}</div>`;
    else workoutMarkup = `<div class="rest-card"><span class="rest-icon">${schedule.session.toLowerCase().includes("walk") ? "↗" : "○"}</span><div><h3>${esc(schedule.session)}</h3><p>${esc(schedule.details || (schedule.session === "Rest" ? "Take a full rest day. Light everyday movement is fine; recovery is part of the plan." : schedule.session))}</p></div><label class="check-label rest-check"><input type="checkbox" data-check="0" ${state.checks[entryKey("task", 0)] ? "checked" : ""}><span class="check-box" aria-hidden="true">✓</span><span class="sr-only">Mark activity complete</span></label></div>`;
    const profileNote = isGain() ? "MUSCLE GAIN · 70 KG" : "WOMEN’S WEIGHT LOSS · 72 KG";
    app.innerHTML = `<section class="hero"><div class="hero-copy"><div class="eyebrow"><span class="live-dot"></span>${esc(dayLabel)} <span class="dot-sep">/</span> ${esc(profileNote)}</div><h1>${title}</h1><p>${subtitle}</p></div><div class="hero-side"><span>WEEK ${state.week} <i>/ 18</i></span><b>${esc(info.phase)}</b><div class="progress"><i style="width:${done.pct}%"></i></div><small>${done.done} of ${done.tasks} items checked</small></div></section>
      <section class="controls panel"><div class="control-group week-control"><label for="week-select">PROGRAM WEEK</label><select id="week-select">${Array.from({length:18},(_,i)=>`<option value="${i+1}" ${state.week===i+1?"selected":""}>Week ${i+1}${i===12?" · optional":i>12?" · extension":""}</option>`).join("")}</select></div><div class="day-control"><span class="control-label">CHOOSE A DAY · MONDAY FIRST</span><div class="day-picker">${days.map((d,i)=>`<button type="button" class="day-button ${i===state.day?"active":""}" data-day="${i}" aria-pressed="${i===state.day}"><small>${d.slice(0,3).toUpperCase()}</small><b>${d}</b></button>`).join("")}</div></div></section>
      <section class="day-heading"><div><div class="eyebrow">${esc(info.phase.toUpperCase())} <span class="dot-sep">·</span> ${esc(schedule.duration || (exercises.length ? "GYM SESSION" : "DAILY MOVEMENT"))}</div><h2>${esc(weekday())}<span> — ${esc(schedule.session || "Rest")}</span></h2><p>${esc(info.summary)}</p></div><div class="day-badges"><span class="time-pill">${timeLabel}</span><span class="week-pill">WEEK ${state.week}</span></div></section>
      <div class="content-grid"><section class="panel workout-panel"><div class="section-head"><div><span class="section-kicker">01 / TRAIN</span><h2>Today’s workout</h2><p>${exercises.length ? `8:00 AM · ${exercises.length} movements · warm up first and rest as needed.` : isRestDay ? "Planned rest day—recovery is part of your routine." : `Planned activity at 8:00 AM · ${esc(schedule.duration || "Daily movement")}.`}</p></div><span class="section-icon">↗</span></div>${workoutMarkup}${isGain() && exercises.length ? `<div class="coach-note"><b>Progression tip</b><span>Keep 2–3 good reps in reserve. Add a little weight only after all sets reach the top of the rep range with comfortable form.</span></div>` : ""}${!isGain() && exercises.length ? `<div class="coach-note"><b>Keep it comfortable</b><span>Rest 60–120 seconds, use easier variations when needed, and stop for sharp pain, dizziness, or unusual breathlessness.</span></div>` : ""}${exercises.length ? `<div class="coach-note"><b>Cable setup</b><span>${esc(isGain() ? data.plan.equipment_note : data.training.cable_equipment_note)}</span></div>` : ""}</section>
      <section class="panel meals-panel"><div class="section-head"><div><span class="section-kicker">02 / EAT</span><h2>Meals for your day</h2><p>Example times—shift them to fit your routine and appetite.</p></div><span class="section-icon meal-icon">⌁</span></div><div class="meals-list">${meals.map(renderMeal).join("")}</div><div class="food-note"><b>Flexible portions, no strict rules.</b><span>${isGain() ? esc(data.meal_examples.note + " For 8 AM training days, adjust breakfast timing to preference; these times are examples.") : esc(data.portion_guide.main_meal + " " + data.meal_plan.timezone_note + " For 8 AM training days, adjust breakfast timing to preference; these times are examples.")}</span></div></section></div>
      <section class="progression panel"><div class="progression-icon">↗</div><div><span class="section-kicker">THE BIG PICTURE</span><h2>${isGain() ? "A 12-week base, with an optional 6-week extension." : "A gradual 12-week plan, extendable to 18 weeks."}</h2><p>${isGain() ? "Weeks 1–2: learn · 3–6: build work sets · 7–11: progress when ready · 12: easier consolidation. Weeks 13–18 are optional; repeat the steady approach and finish with an easier week." : "Increase strength and walk duration gradually. Progress only when your technique and recovery feel good; hold at an earlier level or take an easier week whenever needed."}</p></div></section>
      <footer class="safety-note"><span>ⓘ</span><p>General wellness guidance, not individualized medical advice. Adjust portions and activity to your health, preferences, and hunger. If pregnant, managing a condition, injured, or unsure about exercise readiness, consult a qualified clinician.</p></footer>`;
    app.querySelectorAll("[data-check]").forEach(input => input.addEventListener("change", () => { state.checks[entryKey("task", Number(input.dataset.check))] = input.checked; save(); render(); }));
  }
  function toast(message) { const node = document.getElementById("toast"); node.textContent = message; node.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove("show"), 2300); }
  document.addEventListener("change", event => {
    if (event.target.id === "profile-select") { state.profile = event.target.value === "fatloss" ? "fatloss" : "muscle"; state.checks = state.checks || {}; save(); render(); }
    if (event.target.id === "week-select") { state.week = Number(event.target.value) || 1; save(); render(); }
  });
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-day]");
    if (!button) return;
    state.day = Number(button.dataset.day); save(); render();
  });
  state = loadState();
  Promise.all(Object.entries(DATA_URLS).map(async ([key, url]) => { const response = await fetch(url); if (!response.ok) throw new Error(`Could not load ${url}`); programs[key] = await response.json(); }))
    .then(render)
    .catch(error => { console.error(error); app.innerHTML = `<section class="error-card"><h1>We couldn’t load the plans.</h1><p>Open GymTracker through a local web server or the published site so its plan files can load.</p><code>${esc(error.message)}</code></section>`; });
})();
