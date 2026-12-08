# GymTracker — implementation and design plan

## Product goal and constraints

Create a beginner-friendly, mobile-first strength log based on the user's first two gym sessions. The app accepts daily exercise, set, repetition, load and effort entries; shows trends; flags gaps in the written training log; and offers a balanced 12-week muscle-building plan. The target repository is the user's private `joshiniranjan/gymtracker` repository. The static app will keep training records in browser local storage only. Exact personal workout dates, sets, repetitions and weights will not be embedded in source files.

GitHub Pages is a separate decision from repository privacy: a Pages site can be public even when its source repository is private, and private-repository Pages availability depends on the account plan. The deploy workflow is included, but enabling a public website requires the user's approval.

## Architecture

Use plain HTML, CSS and JavaScript so no backend, build service or runtime API is needed. Store logs and preferences in versioned `localStorage`; provide JSON export/import and CSV export. Keep app and coaching logic in `app.js`, accessible page structure in `index.html`, and responsive layout in `styles.css`. Use relative asset paths so Pages can serve the app below `/gymtracker/`. A GitHub Actions workflow publishes the static site after Pages is configured.

The dashboard contains weekly activity, recent sessions and coaching flags. The log editor accepts dates, session names, exercises, muscle group, kg, reps, optional RIR, perceived pain and notes. The exercise guide provides short cues and alternatives. The 12-week plan uses three whole-body sessions per week with A/B alternation, gradual set increases and a deload week. Review logic checks only what the user logs (muscle coverage, progression and reported pain); it cannot observe lifting technique or diagnose injuries.

## Design direction

- **Style options:** Industrial training notebook 0.07; warm analog logbook 0.04; clinical sports lab 0.03. Choose the dark steel industrial notebook.
- **Design movement:** Modern utilitarian training journal, with editorial sport typography and subtle equipment photography.
- **Core principles:** Legible at arm's length; no hidden entry controls; practical feedback without judgment; local privacy by default.
- **Color philosophy:** Charcoal and slate reduce glare and suit gym use; restrained mint/green highlights progress, while amber/red are reserved for caution.
- **Layout paradigm:** A narrow navigation rail and wide daily workspace on desktop; on mobile, a single-column workout flow with fixed bottom navigation and large tap targets.
- **Signature elements:** A “Week N / 12” progress strip; compact set-by-set rows; amber coaching cards that distinguish log review from clinical assessment.
- **Interaction philosophy:** Fast, forgiving logging with autosave; every recommendation explains why; no punishment or streak-loss language.
- **Animation:** Brief opacity/position transitions for tabs and saved messages; honor reduced-motion preferences; no decorative motion during workout entry.
- **Typography system:** System UI sans for controls/body; condensed system headings where supported; monospaced numerals for weights and reps.
- **Brand essence:** A calm training log for people building strength one session at a time; practical, private, encouraging.
- **Brand voice:** Clear and supportive. Examples: “Record what you did. The trend matters more than one workout.” “Form first; add weight when the reps stay controlled.”
- **Wordmark & logo:** Text wordmark “GymTracker” with a simple rising three-bar mark rendered with CSS.
- **Signature brand color:** Cool mint `#91e2c4` against deep graphite `#101719`.

## Initial training context

The user reports Chest + biceps followed by Back + triceps. The muscle-gain guide now follows those pairings, then Legs + core and Shoulders, with three movements for each targeted group where paired. The user prefers to enter workouts after completion: muscle-gain logs start with a blank exercise row and never prefill performance data. Exercise cards remain optional photo-and-instruction references. Weight-loss A/B templates and existing private workout history must remain intact.
