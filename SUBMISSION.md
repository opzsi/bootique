# Costume Closet: Devpost submission draft (NOT submitted)

Kiroween 2026, Costume Contest category. Draft only. Do not submit without
the owner's exact approval of this exact draft.

## One line

Find your Halloween costume from stuff you already have at home, then get a
step-by-step DIY plan and a printable checklist.

## What it is

Costume Closet is a fully client-side Halloween costume idea generator and
DIY planner. You pick a vibe (spooky, funny, classic, cute, scary), a budget
(free, under $10, under $25, splurge), a difficulty (easy, medium, hard), and
tick the items you already have at home (black clothes, white sheet,
cardboard, face paint, and more). It returns matching costume ideas from a
client-side set of 28, ranked with a reason for each match. Ten costumes cost
$0 and need only things at home. Pick one and the DIY planner shows the
materials with have/need checkboxes, ordered build steps, estimated time and
cost, saved in localStorage, plus a printable checklist.

## How it works

- Static front end (plain HTML, CSS, JavaScript) on Firebase Hosting, Spark
  free plan. No Functions, no backend, no API key, no sign-up, no cost.
- No network calls for the core features. Everything runs in the browser.
- Live app: https://costume-closet-kiroween.web.app
- Repo: https://github.com/opzsi/bootique

## Kiro usage (honest)

The Costume Closet app itself was built by hand, spec-driven from
`.kiro/specs/costume-closet` (requirements, design, tasks), with no Kiro
session. A real Kiro CLI session then reviewed, hardened, tested, and
polished it. The session ran 2026-12-04 via `kiro-cli chat` (Builder ID,
sholdest@gmail.com, session sess_ca2235d9-a9d8-430d-a0f8-8e9174ad4ce1),
after the owner approved device code MSHQ-CKPL. Two earlier device codes
(SNBW-KBCC and GCCF-QTXL) expired unconfirmed because they were never
shown to the owner, so he never had a chance to approve them. Nothing in
this entry claims Kiro usage that did not happen.

What the Kiro session did, file by file:
- `public/app.js`: fixed the materials checklist markup (added the
  `<span>` wrapper the line-through CSS selector needs, so checked
  materials now show struck through) and hardened `loadPlanner()` to
  reject corrupt or partial localStorage data instead of passing it
  through unchecked.
- `public/styles.css`: added a visible `:focus-visible` outline for
  buttons and a `:focus-within` highlight for result cards, so keyboard
  navigation is visible on the dark theme.
- `test-closet-full.py` (new, 375 lines, 7 tests): filter combinations,
  planner materials and steps, localStorage persistence across reload,
  checklist toggles, print view, 360px viewport with zero horizontal
  overflow, and prefers-reduced-motion disabling the fog animation.
  All 7 pass with zero console errors, and the existing
  `smoke-test-closet.py` still passes. The session also verified the
  fog animation and the reduced-motion rule already worked and left
  them unchanged.
- `.kiro/specs/kiro-followup/session-2026-12-04.md`: the session log.

The sibling Boo-tique try-on app in the same repo was also built by hand,
spec-driven, with no Kiro session used. The pivot to Costume Closet happened
because the Boo-tique Firebase Function proxy could not deploy (no Blaze
plan, no fahrukalem login), so live AI mode was impossible by the pivot
clock.

## Best Startup Project (founder confirmation)

The entrant is the founder of PT Optima Zetta Inovasi (sole owner, founded
August 2026). Founder LinkedIn: https://www.linkedin.com/in/afahru.
Startup website: https://opzsi.com.

## Links

- Repo: https://github.com/opzsi/bootique
- Live app: https://costume-closet-kiroween.web.app
- Demo video: https://www.youtube.com/watch?v=MM8rYNxPoFk (1:51, under 3 minutes; shows the generator, the planner, and the printable checklist end to end)

## Judging notes

- Costume Contest is judged on a haunting UI: dark theme, amber and purple,
  fog, pumpkins, smooth animations.
- Original art only: every costume illustration is an original inline SVG.
  No stock photos, no borrowed images, no person's photo in the app.
