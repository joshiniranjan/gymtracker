# GymTracker

GymTracker is a simple, mobile-friendly daily workout and meal-plan viewer. It is plain HTML, CSS, and JavaScript with no build step or backend.

## Programs

- **Muscle gain:** a 12-week beginner base program, with an optional extension through week 18. The Monday-first schedule has chest + biceps, back + triceps, legs + core, and shoulders sessions, with recovery and rest days. Most strength moves now use cable stations, with stable machine/bodyweight alternatives where appropriate. It includes a timed seven-day Nepali-inspired meal rotation and exercise cues. Weeks 1–2 emphasize learning; volume and loads progress gradually; week 12 is easier.
- **Gradual weight loss:** an adult beginner plan with three strength sessions, walking, and a rest day each week, plus a timed seven-day Nepali meal plan. Its strength sessions use beginner-friendly cable options with non-cable alternatives. Recipes and methods are expandable on each meal. The program has flexible portions and no calorie prescription or required weigh-in.

Choose a profile, program week, and weekday to see the full schedule. Planned workouts and non-rest activities are scheduled for 8:00 AM; rest days are labeled separately. Meal times are examples and can be shifted around morning training. Check off individual movements, meals, or the day's recovery/walk item. Check-offs are saved locally in the browser and remain selected when the same profile, week, and day are reopened. Weekday navigation starts on Monday. A printable weekly exercise check-off sheet for both profiles is included in [GymTracker printable workout checklist](GymTracker_Workout_Checkoff_Plan.docx); print the relevant template for each program week.

## Privacy and existing data

The redesigned app stores its check-offs in `localStorage` under `gymtracker.daily-plan.v1`. It does not overwrite or delete the older GymTracker workout history, checklist, or profile data that may already be in the browser. The old entries are not displayed in this simpler interface, but remain untouched in browser storage. Data stays on the device and is not sent to a server. Clearing browser storage or using another browser/device can remove or hide local records.

## Health note

Plans are general wellness examples, not individualized medical or diet prescriptions. Adjust activity and food to health, appetite, preferences, and access to food. If pregnant, recently postpartum, injured, managing a medical condition, or unsure about exercise readiness, consult an appropriate clinician. Stop for sharp pain, faintness, chest pain, or unusual severe breathlessness.

## Run locally

Because the plan data is loaded from JSON files, serve the folder over HTTP rather than opening `index.html` directly:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## GitHub Pages

The repository includes `.github/workflows/deploy-pages.yml`. In repository **Settings → Pages**, select **GitHub Actions** as the build and deployment source if it is not already selected. A push to `main` triggers deployment. The expected project URL is `https://joshiniranjan.github.io/gymtracker/` after deployment completes. Confirm that the site's visibility is acceptable before sharing it.
