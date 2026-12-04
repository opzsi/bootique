# Costume Closet Design

## Architecture

Static front end only. No back end, no Function, no API key, no network
calls for the core features. Firebase Hosting serves public/ as plain static
files. The functions/ directory stays in the repo untouched as Boo-tique
history; nothing in this entry calls it, and firebase.json has no rewrites.

```
Browser (public/)
  index.html, styles.css, app.js
    | no network calls
    | costume data lives in app.js
    | planner state lives in localStorage
```

## Front end

- Single page app, plain HTML/CSS/JS. Sections: hero, generator (filters
  plus have-at-home checkboxes plus results grid), planner (materials,
  steps, time and cost, print), footer. A separate print-only checklist
  section is shown only by the print stylesheet.
- State kept in memory plus localStorage for the planner only. Key:
  costume-closet-planner (object { costumeId, checked: [material ids] }).
- Costumes are data in app.js: id, name, vibe, budget, difficulty, items
  (required household item ids), description, materials (array of
  { id, label, have }), steps (array of strings), timeMin, costUsd.
  Budgets are stored as a max dollar amount: free is 0, under $10 is 10,
  under $25 is 25, splurge is 999. The user budget is a cap, so a costume
  fits when its cost is at or under the cap.
- Matching: score starts at 0. Vibe match adds 3 (any vibe adds 0).
  Budget fit adds 2 when the costume cost is at or under the cap, plus 1
  extra when the costume is free and the user picked free. Difficulty
  match adds 2 (any difficulty adds 0). Each required item the user has
  adds 1. A costume with none of the required items at home still scores
  on vibe, budget, and difficulty, so a strict filter never returns an
  empty list. Results sort by score descending, then by cost ascending,
  then by name. The top 12 results are shown, with a note when more
  matches exist.
- Reasons are built from the score: vibe match ("Matches your spooky
  vibe"), budget ("Costs $0, fits your budget" or "Under your $10 cap"),
  difficulty ("Easy build, as picked"), items ("You already have 3 of 4
  items at home"), free at home ("Free, made from stuff at home").
- Planner: picking a result card opens the planner section, fills the
  materials list (each material has a checkbox; materials the user ticked
  as owned start checked), the ordered steps, time, and cost. Checking a
  material updates localStorage at once. A "Start over" button clears the
  planner state. A "Print checklist" button calls window.print().
- Print view: @media print hides the header, hero, generator, footer, and
  all buttons, and shows only the print checklist section (costume name,
  materials with empty checkboxes, steps, time, cost) on a white
  background with dark text.

## Visual design

- Reuses public/styles.css from Boo-tique: near-black background #0d0714,
  deep purple panels #1d1030, amber accent #f5a623, purple accent
  #8b5cf6, parchment text #f3e9d2. Same fog drift, same pumpkin brand
  SVG, same bat SVG. Header rebranded to Costume Closet.
- Typography: system serif display for headings, system sans for body.
  No web font dependency.
- Costume art: original inline SVG per costume, drawn in app.js and
  injected into result cards. The eight Boo-tique costume SVGs (vampire,
  witch, zombie, ghost, pirate, superhero, clown, skeleton) are reused
  for the matching costumes. The rest are new simple original SVGs in
  the same style (flat shapes, amber and purple, 96x96 viewBox). No
  photos, no stock, no borrowed images, no person's face.
- Animations: gentle fog drift, pumpkin glow pulse, card hover lift.
  Respects prefers-reduced-motion. Layout is responsive down to 360px:
  single column grids, full width buttons, no horizontal scroll.

## Data and privacy

- No data leaves the browser. No analytics, no third party trackers, no
  cookies beyond localStorage for the planner.
- No photo of any person appears in the app. The demo portrait used for
  the video only is never included.
