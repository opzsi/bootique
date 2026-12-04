# Costume Closet Requirements

## Overview

Costume Closet is a fully client-side Halloween costume idea generator and
DIY planner, built for the Kiroween 2026 hackathon, Costume Contest category.
It replaces Boo-tique in this repo. Boo-tique needed a Firebase Functions
proxy and a Gemini API key to generate AI try-on photos. The proxy cannot
deploy (no Blaze plan, no fahrukalem login), so live AI mode is impossible.
Costume Closet is the no-API fallback: it needs no key, no Function, and no
network calls for its core features. It runs on static hosting alone.

## User stories

1. As a user, I pick a vibe (spooky, funny, classic, cute, scary), a budget
   (free, under $10, under $25, splurge), and a difficulty (easy, medium,
   hard) so the generator only shows costumes that fit me.
2. As a user, I tick items I already have at home (black clothes, white
   sheet, cardboard, face paint, old clothes, kitchen items, and more) so
   the generator favours costumes I can build from what I own.
3. As a user, I get matching costume ideas with a reason for each match, so
   I understand why a costume was suggested.
4. As a user, I pick a costume and get a step-by-step DIY plan: materials
   with have/need checkboxes, build steps in order, estimated time and
   cost, so I can make it myself.
5. As a user, I print a clean checklist of my plan to take to the shops or
   the craft table.
6. As a user, my planner state (picked costume and checked items) is saved
   in my browser, so I can come back later and keep working.

## Functional requirements

- REQ-1: The generator offers five vibes (spooky, funny, classic, cute,
  scary), four budgets (free, under $10, under $25, splurge), and three
  difficulties (easy, medium, hard), each with an "any" option.
- REQ-2: The have-at-home list offers at least ten household items to tick:
  black clothes, white sheet, cardboard, face paint, old clothes, kitchen
  items, scissors, glue and tape, old hat, sunglasses, towel, and foil.
- REQ-3: The costume data set holds at least 24 costumes, all client-side.
  Each costume has a name, vibe, budget, difficulty, required items, a
  short description, materials, build steps, estimated time, and estimated
  cost. At least 8 costumes cost $0 and are doable with items at home.
- REQ-4: Matching scores each costume on vibe match, budget fit (the
  chosen budget is a spending cap, so cheaper costumes always fit),
  difficulty match, and how many required items the user already has.
  Results are sorted best match first. Every result shows at least one
  reason for the match.
- REQ-5: The planner shows for the picked costume: materials list with
  have/need checkboxes, build steps in order, estimated time, and
  estimated cost.
- REQ-6: A print button opens a print-friendly checklist view that prints
  cleanly via window.print (no navigation, no dark background, no buttons
  in the printout).
- REQ-7: Planner state (picked costume id and checked materials) persists
  in localStorage under the key costume-closet-planner and restores on
  reload.
- REQ-8: Zero API calls, no API key, no Firebase Function, and no network
  calls for the core features. The app works from a plain static file
  server and on Firebase Hosting with no rewrites.
- REQ-9: All artwork is original inline SVG. No stock photos, no borrowed
  images, and no photo of any person appears in the app.

## Non-functional requirements

- NFR-1: Static front end, plain HTML, CSS, and JavaScript, no build step.
- NFR-2: Free tier only. Firebase Spark plan, no Blaze upgrade, no paid
  tier, no Function in this entry.
- NFR-3: Same spooky UI as Boo-tique: dark theme, amber #f5a623, purple,
  fog animation, pumpkin brand. Rebranded header: Costume Closet.
- NFR-4: Responsive at 360px width. Respects prefers-reduced-motion.
- NFR-5: No em dash character (U+2014) anywhere in the app, repo, or docs.
- NFR-6: The repo stays public, MIT licensed, with /.kiro at the root.

## Out of scope

- Photo upload and AI try-on (that was Boo-tique; it stays in git history
  and in the untouched functions/ directory, unused by this entry).
- User accounts and login.
- Shopping links or affiliate links. Costs are estimates only.
- Any face presented as a real person.
