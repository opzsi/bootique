# Boo-tique

AI Halloween costume try-on. Upload your photo, pick a costume, and see
yourself dressed for Halloween. Built for Kiroween 2026, Costume Contest.

Live demo: (deploy pending, see Deploy below)

## What it does

- Upload your own photo (JPG, PNG, WebP).
- Pick one of eight costumes: Vampire, Witch, Zombie, Ghost, Pirate,
  Superhero, Clown, Skeleton.
- Generate a costumed look with the Gemini image model
  (gemini-2.5-flash-image) through a Firebase Functions proxy.
- Compare before and after with a drag slider.
- Download your look as a PNG, share it, and save it to your gallery.
- The gallery fills only from looks you generate. It starts empty.
- No API key yet? The app runs in demo mode: a clearly labelled browser
  preview transform, so the whole flow still works end to end.

All costume art is original inline SVG. No stock photos, no borrowed images.
Only your own photo ever appears as a person.

## Run locally

No build step. Serve the static front end:

```bash
cd public
python3 -m http.server 8000
```

Open http://localhost:8000. Upload a photo, pick a costume, press Generate.
Without the Functions back end, the app runs in demo mode.

## Deploy (Firebase Hosting + Functions)

Needs the Firebase CLI logged in as the project owner account (fahrukalem).
The CLI on the build machine is currently logged in as sholdest, so switch
login first. Do not deploy to the sholdest projects.

```bash
cd bootique
firebase login
firebase use --add        # pick or create the fahrukalem project "bootique"
cd functions && npm install && cd ..
firebase deploy
```

The Functions proxy works on the Firebase Spark free tier: outbound calls to
Google APIs are allowed on Spark. Verify this at deploy time.

## Gemini API key

The key is never in the repo and never in the front end. It lives only as a
Functions secret named `GEMINI_API_KEY`:

```bash
firebase functions:secrets:set GEMINI_API_KEY
firebase deploy --only functions
```

Without the secret, POST /api/tryon answers HTTP 503 and the app falls back
to demo mode. With the secret set, the same endpoint returns the real AI look.

## Project layout

```
bootique/
  .kiro/                  specs and steering files (always committed)
    specs/bootique/       requirements.md, design.md, tasks.md
    steering/             product.md, tech.md, structure.md
  public/                 static site: index.html, styles.css, app.js
  functions/              Firebase Functions proxy (Node 20)
  firebase.json           hosting + rewrite /api/tryon to the function
  LICENSE                 MIT
```

## How it was built

Spec-driven development by hand, following the spec in `.kiro/specs/bootique`.
Kiro CLI 3.2.1 was present on the build machine but not logged in, and Kiro
CLI is blocked server-side, so no Kiro CLI or Kiro Web session was used to
write this code. The spec was written first, then the code was written to
match it. See SUBMISSION.md for the honest write-up.

## License

MIT. See LICENSE.
