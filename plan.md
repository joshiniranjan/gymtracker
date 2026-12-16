# GymTracker — daily plan design and implementation

## Product scope

A compact, mobile-friendly website that lets a user select one of two exercise-and-meal programs, then view the workout/activity and meals for a selected weekday and program week. The old workout logger, history, reminder, profile measurement, and multi-page checklist flows are intentionally removed from the interface. This redesign does not erase previously saved browser data.

## Programs

- **Muscle gain:** beginner 12-week base, optional weeks 13–18; Monday-first split of chest + biceps, back + triceps, legs + core, and shoulders, with recovery and rest days. Most strength exercises use cables, with stable non-cable alternatives where appropriate. Sets progress conservatively, with easier consolidation weeks. A timed Nepali-inspired seven-day meal rotation accompanies it.
- **Gradual female weight loss:** an adult beginner's three-day strength A/B routine, walking, and rest, plus a timed seven-day Nepali meal plan with ingredients and expandable preparation methods. Strength A/B prioritize accessible cable movements with bodyweight/band alternatives. Portions remain flexible; no calorie target, rapid-loss promise, or mandatory weigh-in is provided.

## Design and interaction

The main view prioritizes clear daily information rather than data entry: plan selector, program-week selector, seven Monday-first day buttons, a workout/activity panel scheduled at 8:00 AM on non-rest days, and a timed meal list whose example times can be adjusted around morning training. Exercise steps and meal recipes expand in place. A four-page reusable weekly DOCX checklist covers both profiles and daily movement check-offs. Checkboxes make completed movements, meals, walks, or rest visible and save immediately.

The visual direction is a warm, calm training notebook: deep green for the hero and action cues, soft neutral surfaces for the schedule, readable labels, clear spacing, and responsive stacking on phones. Use system fonts and relative local asset/data paths. Honor reduced-motion settings.

## Architecture and privacy

Static HTML/CSS/JavaScript; no build step, authentication, backend, analytics, or required third-party assets. Program content lives in `data/muscle_gain.json` and `data/fat_loss.json`; `app.js` fetches these relative to the site root. Existing exercise photos are reused from `assets/exercises/`.

New check-offs use only `gymtracker.daily-plan.v1`, keyed by profile/week/day. The app does not read or migrate prior `gymtracker.local.*` workout history, checklists, or profile records; those keys remain in the browser, although the simpler interface no longer displays them. Each browser/device has independent storage.

## Safety and limitations

Plans are general wellness guidance, not individualized medical advice. Users should adapt food and movement to hunger, preferences, health, and circumstances. No calorie target is inferred from height/weight. People who are pregnant, recently postpartum, injured, managing a chronic condition, or unsure about exercise readiness should consult an appropriate clinician. Stop for sharp pain, dizziness, faintness, chest pain, or unusual severe breathlessness.

## Hosting and verification

The project remains a static GitHub Pages site. Run locally using `python3 -m http.server 8000`, since the app fetches local JSON data. Before release, validate JavaScript syntax, JSON parsing, all referenced assets, profile/day/week interactions, check-off persistence, and phone layout. GitHub Actions deploys pushes to `main` when Pages is configured for GitHub Actions.
