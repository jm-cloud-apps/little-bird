# 🐦 Little Bird

An all-in-one companion for new and soon-to-be parents. Static site, no build step, deployed on GitHub Pages.

- **Journey** — a default timeline from pregnancy to age 3 (appointments, scans, prep, well visits, milestones). Enter **Day 1** (first day of the last period) or the due date and every item gets a real date, with typical windows shown as date ranges (e.g. glucose test weeks 24–28 → Dec 16 – Jan 13). Check items off, add your own.
- **Pregnancy** — week-by-week (4–40) baby size, length/weight, development, body changes, tips and to-dos; plus a month-by-month view.
- **Baby 0–3** — 19 stages with CDC/AAP-style milestones, concrete "how to teach & play" activities (high-contrast cards, tummy time, serve-and-return…), tips and red flags.
- **Tips** — searchable guides: hospital bag, safe sleep, feeding, soothing, postpartum health, safety, money & admin, when to call the doctor.

All data stays in the browser (`localStorage`). General information only — not medical advice.

## Run locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Structure

```
index.html
css/styles.css
js/app.js               # UI, routing, state
js/data/pregnancy.js    # PREGNANCY_WEEKS, PREGNANCY_MONTHS
js/data/baby.js         # BABY_STAGES
js/data/parents.js      # JOURNEY_DEFAULTS, PARENT_TIPS
```
