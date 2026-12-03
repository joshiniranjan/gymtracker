# GymTracker

A beginner-friendly, mobile-ready strength log and 12-week muscle-building plan, implemented with plain HTML, CSS and JavaScript. The app works as a static site with no build step or backend.

## Features

- Log a dated workout with exercise names, muscle groups, load in kg, sets, reps, optional reps in reserve, notes and a discomfort flag.
- Edit or delete sessions, reuse name-only templates based on the user's first two gym sessions, and review recent workouts.
- See weekly session counts, muscle-group coverage, same-exercise logged-load comparisons and conservative coaching reminders.
- Follow a three-day A/B full-body plan with gradual set increases, a lighter Week 8 and a controlled progression rule.
- Search exercise cues, download a JSON backup, import/merge a backup, or export workout rows to CSV.

## Privacy

Workout entries are saved only to `localStorage` in the browser on the device where you use the app. They are not uploaded to this GitHub repository or a server. The log starts blank; templates contain exercise names only, not personal dates, sets, repetitions or weights. Use **Export backup** regularly to save a JSON copy. Use **Import backup** to restore or merge it in another browser. Clearing browser storage, using private-browsing mode, or changing browsers/devices can remove or separate local data.

The app makes no third-party font or analytics requests. It links to external training sources only when you choose to open them. Do not enter personal health details you do not want stored in the browser.

A GitHub Pages deployment is a public website even when its source repository is private, unless GitHub's restricted site-visibility feature is available for your account plan. This static app contains no account system or cloud sync. Ask before adding a backend or telemetry.

## Run locally

Open `index.html` directly, or serve this folder with `python3 -m http.server 8000` and visit `http://localhost:8000`.

## GitHub Pages

The repository includes `.github/workflows/deploy-pages.yml`. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source if it is not selected. Push to `main` to trigger deployment. GitHub Pages for a private repository may require an eligible plan, and the published site may still be public. Do not enable Pages until you are comfortable with that visibility. The expected project site URL is `https://joshiniranjan.github.io/gymtracker/` once GitHub Pages reports a successful deployment.

## Training approach and limitations

The sample plan uses three full-body sessions each week, alternating workouts A and B, with rest days between lifting days. It begins with manageable set counts and increases training volume gradually. The basic progression rule is to add the smallest available load after all work sets reach the top of the rep range with controlled repetitions on two separate sessions. Week 8 is lighter; Week 12 is a review rather than a max test.

The app checks written training data only. It cannot observe technique, diagnose injuries or replace coaching. Ask a qualified trainer to review form in person, and stop an exercise that causes sharp or unusual pain. Seek appropriate healthcare advice for persistent or concerning symptoms.

Guidance is informed by the [ACSM 2026 resistance-training overview](https://acsm.org/resistance-training-guidelines-update-2026/) and [CDC adult activity guidance](https://www.cdc.gov/physical-activity-basics/guidelines/adults.html). The plan is a general starting point, not medical advice or an individualized prescription. The [GitHub Pages custom-workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) documents the deployment approach.

The hero photo is from Unsplash; see [Unsplash gym photography](https://unsplash.com/s/photos/dumbbell-gym).
