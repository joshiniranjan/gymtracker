# GymTracker

A simple, mobile-friendly workout tracker with two 12-week goal plans, daily checklists and Nepalese-food meal ideas. It is plain HTML, CSS and JavaScript and runs as a static site with no build step, login or backend.

## What it does

- **Today view:** shows the selected plan's workout, walk, recovery or planned-rest task, meal suggestions and completion count.
- **Two 12-week tracks:** the muscle-gain guide groups movements as **Chest + biceps** (3 chest + 3 biceps), **Back + triceps** (3 back + 3 triceps), **Legs + core** (3 leg + 3 core), and **Shoulders** (3 shoulder movements). The week begins Monday: chest + biceps Monday, back + triceps Tuesday, legs + core Thursday, shoulders Saturday, with recovery/rest between. The weight-loss profile also starts Monday and keeps its three nonconsecutive full-body A/B sessions, three brisk-walk days and one rest day.
- **Exercise guidance and manual logging:** the 21 local exercise photos appear above cues, with expandable step-by-step instructions. Muscle-gain workout entries start blank; add only the exercises, sets, reps and loads you actually completed. Plan cards remain optional exercise references. The weight-loss plan's A/B logging templates remain available. The app cannot check lifting form.
- **Nepalese meal rotation:** suggestions use dal-bhat, tarkari, saag, roti, chiura, dahi, eggs, fish, chicken, beans, soy and other familiar options. No calorie prescription is generated.
- **Dated checklists:** the checklist opens on yesterday by default so you can record the last completed day; change the date picker to review another day. Tick off workouts, walks/recovery, planned rest and meal suggestions. Check-offs save immediately in this browser per profile/date and remain checked after reload; JSON backups include them.
- **Workout log:** record the completed session date/name, then enter load in kg, sets, repetitions, optional reps-in-reserve, notes and a discomfort flag. Muscle-gain plan buttons set the session title but do not prefill exercises or performance data. Edit, delete, review, export CSV and make/import JSON backups.
- **Two local profiles:** optional weight, height and plan start date are saved on the device. A v1 local-storage migration keeps existing workout logs and assigns them to the muscle-gain profile.

## Reminders and limits

Set a daily reminder time in Plans & meals. When the site is open, a browser notification can be sent if permission is granted; missed items also appear as an in-app alert after the reminder time. **GitHub Pages is a static site and cannot guarantee notifications while the app or browser is closed.** Unchecked items remain visible when the user reopens the app. Reliable closed-app push alerts would require a service worker plus a push-notification backend and user subscriptions.

The routine is general guidance for healthy adults, not medical advice or an individualized prescription. Age, health status, food preferences and activity context were not provided, so the app does not set calorie targets. People who are under 18, pregnant, managing a medical condition, recovering from an eating disorder or have an injury should consult an appropriate clinician before following a weight-loss or exercise plan. Stop movements that cause sharp or unusual pain and ask a qualified trainer to review technique.

## Privacy

Workouts, check-offs, measurements, profile settings and reminders are stored in browser `localStorage` on the device where the app is used. The app does not transmit this data to the repository or a server. The initial personal import JSON—including the user's two supplied workout sessions and both sets of measurements—is delivered separately and is **not committed to this repository**. Import it once through **Import your starting data**. Keep backups private; exported JSON/CSV files can contain personal health and workout information.

Local data is separate on each browser/device and may be lost when browser storage is cleared or private browsing ends. Download a JSON backup before changing devices. This public GitHub Pages website itself may be accessible to anyone even though the source repository is private.

The app makes no third-party font or analytics requests. Links to external guidance open only when selected.

## Run locally

Open `index.html` directly, or serve this folder with `python3 -m http.server 8000` and visit `http://localhost:8000`.

## GitHub Pages

The repository includes `.github/workflows/deploy-pages.yml`. In repository **Settings → Pages**, select **GitHub Actions** as the build and deployment source if it is not already selected. Pushing to `main` triggers deployment. The expected project site URL is `https://joshiniranjan.github.io/gymtracker/` after a successful deployment. Confirm that the site's visibility is acceptable before sharing it.

## Guidance sources

- [ACSM 2026 resistance-training overview](https://acsm.org/resistance-training-guidelines-update-2026/)
- [CDC adult physical activity guidance](https://www.cdc.gov/physical-activity-basics/guidelines/adults.html)
- [FAO food-based dietary guidelines for Nepal](https://www.fao.org/nutrition/education/food-dietary-guidelines/regions/countries/nepal/en/)
- [Morton et al. 2018 resistance-training protein meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC5867436/)
- [GitHub Pages custom-workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

The hero photo is from Unsplash; see [Unsplash gym photography](https://unsplash.com/s/photos/dumbbell-gym).
