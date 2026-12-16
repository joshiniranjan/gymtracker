# GymTracker — current scope

## Delivered

- [x] Simple responsive daily plan viewer, replacing the former workout logger, history, reminders, and multi-page tracker interface.
- [x] Two profiles: beginner muscle gain (12-week base plus optional extension through week 18) and gradual weight loss for a woman with Nepali meals and recipes.
- [x] Monday-first seven-day navigation and a week selector covering weeks 1–18.
- [x] Daily movement/rest details, cable-first strength lists with set/rep targets, cues, expandable steps, and reusable local exercise photos where available.
- [x] Timed meal schedules for all seven days. Expandable ingredients and recipe methods are provided for the weight-loss plan; sample meal times remain flexible around the 8:00 AM activity schedule.
- [x] Per-item check-offs for exercises, activity/rest, and meals, persisted in browser local storage per profile/week/day.
- [x] Old local workout/history/checklist data remains untouched: the new app uses `gymtracker.daily-plan.v1` and never reads, migrates, or clears the prior keys.
- [x] Static HTML/CSS/JavaScript site with relative paths and no build step or backend; planned workout/activity days show 8:00 AM and rest days do not show a workout time.
- [x] README and plan documentation updated for cable-first routines, privacy boundary, and static hosting.
- [x] Printable Word checklist provides reusable weekly exercise and activity check-offs for both profiles.

## Validation

- [x] `node --check app.js` succeeds; both program JSON files parse and all 31 strength-movement names have app cue/step coverage.
- [x] Local HTTP checks return status 200 for the HTML, CSS, JavaScript, both program JSON files, and the Word checklist.
- [x] The 375px mobile layout was previously checked; local code checks confirm 8:00 AM on workout/activity days and no workout time on rest days.
- [x] The Word checklist was rendered with LibreOffice to four A4 pages and inspected for readable checkboxes, page breaks, and clipping.
- [x] Cable-first app changes and the Word checklist deployed successfully to GitHub Pages; profile weights remain at the previously supplied 70 kg and 72 kg until replacement values are provided.
