# Costume Closet

Halloween costume ideas from stuff you already have at home, with a
step-by-step DIY plan and a printable checklist. Built for Kiroween 2026,
Costume Contest.

Live demo: https://costume-closet-kiroween.web.app

## What it does

- Pick a vibe (spooky, funny, classic, cute, scary), a budget (free, under
  $10, under $25, splurge), and a difficulty (easy, medium, hard).
- Tick items you already have at home: black clothes, white sheet,
  cardboard, face paint, old clothes, kitchen items, and more.
- Get matching costume ideas from a set of 28, each with a reason for the
  match. 10 costumes cost $0 and are doable with items at home.
- Pick a costume to open its DIY planner: materials with have/need
  checkboxes, build steps in order, estimated time and cost.
- Print a clean checklist to take to the shops or the craft table.
- Planner state saves in your browser (localStorage), so you can come
  back later and keep working.

Fully client-side. Zero API calls, no API key, no Function, no network
calls for the core features. It runs from a plain static file server.

All costume art is original inline SVG. No stock photos, no borrowed
images, no photos of people.

## Run locally

No build step. Serve the static front end:

```bash
cd public
python3 -m http.server 8000
```

Open http://localhost:8000. Pick a vibe and budget, tick what you own,
press Find my costume, then open a DIY plan.

## Deploy (Firebase Hosting, static only)

Deployed to Firebase Hosting, project `costume-closet-kiroween`
(sholdest account), Spark free plan. Static only, no Function, no Blaze
upgrade, no key. To redeploy:

```bash
cd bootique
firebase use costume-closet-kiroween
firebase deploy --only hosting
```

## Project layout

```
bootique/
  .kiro/                  specs and steering files (always committed)
    specs/bootique/       requirements.md, design.md, tasks.md (Boo-tique history)
    specs/costume-closet/ requirements.md, design.md, tasks.md
  public/                 static site: index.html, styles.css, app.js
  functions/              Boo-tique Firebase Functions proxy (unused, kept as history)
  firebase.json           static hosting only, no rewrites
  LICENSE                 MIT
```

## How it was built

Spec-driven development by hand, following the spec in
`.kiro/specs/costume-closet`. The spec was written first, then the code was
written to match it. A real Kiro CLI session then reviewed, hardened,
tested, and polished it (2026-12-04, `kiro-cli chat`, Builder ID,
sholdest@gmail.com, session sess_ca2235d9-a9d8-430d-a0f8-8e9174ad4ce1):
fixed the materials checklist markup and hardened `loadPlanner()` in
`public/app.js`, added visible keyboard focus styles in
`public/styles.css`, and added `test-closet-full.py` (7 Playwright tests,
all passing). See `.kiro/specs/kiro-followup/session-2026-12-04.md` for
the session log.
Costume Closet replaces Boo-tique in this repo because the Boo-tique
Functions proxy cannot deploy (no Blaze plan, no fahrukalem login), so live
AI mode was impossible. The old Boo-tique code stays in git history and in
the untouched functions/ directory.

## License

MIT. See LICENSE.
