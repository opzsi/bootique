# Costume Closet

Halloween costume ideas from stuff you already have at home, with a
step-by-step DIY plan and a printable checklist. Built for Kiroween 2026,
Costume Contest.

Live demo: (deploy pending, see Deploy below)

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

Needs the Firebase CLI logged in as the project owner account (fahrukalem).
The CLI on the build machine is currently logged in as sholdest, so switch
login first. Do not deploy to the sholdest projects.

```bash
cd bootique
firebase login
firebase use --add        # pick or create the fahrukalem project "bootique"
firebase deploy --only hosting
```

Spark free plan. No Function in this entry, no Blaze upgrade, no key.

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
`.kiro/specs/costume-closet`. No Kiro session was used: no Kiro session
exists. The spec was written first, then the code was written to match it.
Costume Closet replaces Boo-tique in this repo because the Boo-tique
Functions proxy cannot deploy (no Blaze plan, no fahrukalem login), so live
AI mode was impossible. The old Boo-tique code stays in git history and in
the untouched functions/ directory.

## License

MIT. See LICENSE.
