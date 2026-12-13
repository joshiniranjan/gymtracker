# GymTracker — current scope

## Delivered

- [x] Simple responsive daily plan viewer, replacing the former workout logger, history, reminders, and multi-page tracker interface.
- [x] Two profiles: beginner muscle gain (12-week base plus optional extension through week 18) and gradual weight loss for a woman with Nepali meals and recipes.
- [x] Monday-first seven-day navigation and a week selector covering weeks 1–18.
- [x] Daily movement/rest details, exercise lists with set/rep targets, cues, expandable steps, and reusable local exercise photos.
- [x] Timed meal schedules for all seven days. Expandable ingredients and recipe methods are provided for the weight-loss plan.
- [x] Per-item check-offs for exercises, activity/rest, and meals, persisted in browser local storage per profile/week/day.
- [x] Old local workout/history/checklist data remains untouched: the new app uses `gymtracker.daily-plan.v1` and never reads, migrates, or clears the prior keys.
- [x] Static HTML/CSS/JavaScript site with relative paths and no build step or backend.
- [x] README and plan documentation updated for the new scope, privacy boundary, and static hosting.

## Validation

- [x] `node --check app.js` succeeds; both program JSON files parse.
- [x] Local HTTP checks return status 200 for the HTML, CSS, JavaScript, and program JSON files.
- [x] Browser preview renders both profiles, timed meals, recipes, workout lists, Tuesday walking, optional Week 18, and immediate check-off updates.
- [x] The preview stores test check-offs only under the new key; no prior tracker key was present or written in the preview browser.
- [x] The 375px mobile screenshot fits without horizontal overflow; GitHub Pages deployment `49098509690` succeeded, the live app rendered, and its JavaScript and both program files match the commit.
