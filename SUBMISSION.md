# Boo-tique: Devpost submission draft (NOT submitted)

Kiroween 2026, Costume Contest category. Draft only. Do not submit without
the owner's exact approval of this exact draft.

## One line

Upload your photo, pick a costume, and see yourself dressed for Halloween.

## What it is

Boo-tique is an AI Halloween costume try-on web app. You upload your own
photo, choose from eight costumes (vampire, witch, zombie, ghost, pirate,
superhero, clown, skeleton), and the Gemini image model dresses you in it.
A before/after slider shows the change, and you can download the look, share
it, or save it to a gallery that fills only from your own generated looks.

## How it works

- Static front end (plain HTML, CSS, JavaScript) on Firebase Hosting.
- One Firebase Function proxies requests to the Gemini image model
  (gemini-2.5-flash-image). The API key lives only in the Functions secret
  GEMINI_API_KEY and never touches the repo or the browser.
- Free tier only for the API call itself (Gemini API free tier). Blaze plan:
  the Firebase Function needs the Blaze plan to deploy. The upgrade is a
  billing change and needs the owner's explicit approval. Until it is
  approved, the app runs in the clearly labelled demo mode.
- Without the key, the app runs in a clearly labelled demo mode so the whole
  flow still works end to end.

## Kiro usage (honest)

The spec in `.kiro/specs/bootique` (requirements, design, tasks) plus steering
files was written first, and the code was built by hand to match it
(spec-driven development). Kiro CLI 3.2.1 was installed on the build machine
but was not logged in, and Kiro CLI is blocked server-side, so no Kiro CLI
session and no Kiro Web session was used to write this code. Nothing in this
entry claims Kiro usage that did not happen.

Kiro follow-up session: pending owner login (device code issued by the
coordinator, see the coordinator report). The session will own the work in
`.kiro/specs/kiro-followup` (proxy review and test, client live-mode polish
and test, UI polish). This section will be updated with exactly what that
session did, file by file.

## Best Startup Project (founder confirmation)

The entrant is the founder of PT Optima Zetta Inovasi (sole owner, founded
August 2026). Founder LinkedIn: https://www.linkedin.com/in/afahru.
Startup website: https://opzsi.com.

## Links

- Repo: https://github.com/opzsi/bootique
- Live app: (Firebase Hosting URL, pending deploy)
- Demo video: (under 3 minutes, pending; uses a clearly labelled AI-generated sample portrait as the try-on input, owner-approved demo-only exception; the app itself uses the user's own photo)

## Judging notes

- Costume Contest is judged on a haunting UI: dark theme, amber and purple,
  fog, pumpkins, smooth animations.
- Original art only: every costume card is an original SVG illustration.
  The gallery starts empty and fills only from the user's own looks.
