# GymTracker — outcomes

- [x] **Simpler mobile-friendly UI:** Today, Plans & meals, Daily checklist, Workout log, and History & progress views with compact mobile navigation.
- [x] **Two 12-week profiles:** Muscle gain and gradual weight loss plans, optional private measurements, a plan start date and cautious progression. The weight-loss profile keeps its A/B full-body routine; muscle gain pairs Chest + biceps, Back + triceps, Legs + core, then Shoulders.
- [x] **Nepalese meal suggestions:** Rotating breakfast, lunch, snack and dinner ideas using familiar local foods, without unsupported calorie prescriptions.
- [x] **Daily completion tracking:** Date- and profile-specific workout, walk/recovery, planned-rest and meal check-offs saved locally.
- [x] **Alerts:** An in-app missed-task banner after a configurable daily reminder time and optional browser notifications while the site is open and permission is allowed. Static GitHub Pages cannot guarantee alerts while closed.
- [x] **Existing workout preservation:** The v1 `gymtracker.local.v1` data migrates without losing logs. The two supplied workouts and profile measurements are in a separate private import JSON, not the repository.
- [x] **Backups and portability:** JSON includes profiles, workouts, reminders and checklists; CSV export remains available for workout data.
- [x] **Privacy and hosting documentation:** Static HTML/CSS/JS, local-storage boundaries, public Pages visibility, guidance sources and safety limitations are documented.
- [x] **Baseline validation and release:** Headless Chromium checks passed for migration, plans, meals, logging, checklists, alerts, import and mobile navigation. The earlier baseline release was pushed to `main`; GitHub Pages deployment succeeded.
- [x] **Seven-day exercise plans:** The weight-loss profile keeps its three spaced A/B strength days, three low-intensity movement days and full rest day. The muscle-gain profile has four split sessions, two recovery days and a full rest day. Checklists and plan schedules follow each profile's dated calendar.
- [x] **Split update validation:** Chromium checks passed for all four muscle-gain sessions and dates, recovery/rest check-offs, the unchanged weight-loss A/B plan, plan-based logging, synthetic Dec 3–4 history preservation, all eight local photo assets displayed above their movement details, and the 390 px phone layout.

- [x] **Split update release:** Pushed to `main`; GitHub Pages workflow succeeded and the live page plus all eight photo assets returned HTTP 200.
- [x] **Initial exact split alignment:** Chromium verified the earlier four-session list and matching log templates in commit `b49584f`; this baseline was subsequently expanded at the user's request to three exercises per workout.
- [x] **Preservation check:** Chromium verified the weight-loss A/B sessions remain unchanged and synthetic Dec 3–4 historical entries retain their titles, exercise names and set data through migration; no private measurements or starter data were added to the public source.
- [x] **Three-set progression:** Chromium verified all muscle-gain movements and plan-based log templates prefill 3 sets during training weeks and 2 lighter sets in Week 8; weight-loss set counts remain unchanged.
- [x] **Updated muscle pairings and user-entered logs:** The gain guide uses Chest + biceps, Back + triceps, Legs + core, and Shoulders, with three movements for each targeted group. Gain session buttons open a blank exercise entry; no unreported performance data is inferred. Weight-loss A/B content is unchanged.
- [x] **Regression checks:** Chromium verified all 21 referenced photos and step instructions, gain plan labels and recovery schedule, blank gain logging, unchanged weight-loss A/B catalog/templates, synthetic Dec 3–4 history migration, and a 390 px layout with no horizontal overflow.
- [x] **Release:** Changes are on `main` (`8faed36`, with the Pallof cache-path follow-up `3443181`); GitHub Pages deployment `48023644237` succeeded. The live bundle contains the updated pairings/manual-entry flow and all 21 exercise photo URLs return valid JPEGs.
- [x] **Checklist date default:** The checklist opens on the prior local calendar day and no longer jumps forward to the plan start date. Chromium verified yesterday is selected while the dashboard continues to show today.
