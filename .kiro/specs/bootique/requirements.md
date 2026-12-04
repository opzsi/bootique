# Boo-tique Requirements

## Overview

Boo-tique is an AI Halloween costume try-on web app built for the Kiroween 2026
hackathon, Costume Contest category. A user uploads their own photo, picks one
of at least eight costumes, and sees themselves dressed in that costume. The
app is a static front end plus a Firebase Functions proxy that keeps the Gemini
API key server-side.

## User stories

1. As a user, I upload my own photo from my device so I can try costumes on
   myself.
2. As a user, I pick a costume from at least eight choices (vampire, witch,
   zombie, ghost, pirate, superhero, clown, skeleton) so I can compare looks.
3. As a user, I press Generate and get a costumed version of my photo, made by
   the Gemini image model (gemini-2.5-flash-image) through the server proxy.
4. As a user, I compare before and after with a drag slider so I can see the
   change clearly.
5. As a user, I download my look as a PNG and share it so I can show friends.
6. As a user, I see my own generated looks saved in a gallery, starting from an
   inviting empty state, so I can revisit them later in the session.
7. As a user, I can use the whole app with no API key present, in a clearly
   labelled demo (mock) mode, so the app never shows a dead end.

## Functional requirements

- REQ-1: Photo upload accepts common image files (JPEG, PNG, WebP) from the
  device file picker. The photo never leaves the browser except as a request to
  the app's own Functions proxy.
- REQ-2: Costume picker shows at least eight costumes, each with an original
  SVG or CSS illustration. No stock photos and no other creator's images are
  used anywhere.
- REQ-3: Generate sends the photo and the chosen costume to the Functions
  proxy at /api/tryon. The proxy calls the Gemini image model and returns the
  generated image.
- REQ-4: Before/after slider lets the user drag to reveal the original photo
  and the generated look side by side.
- REQ-5: Download exports the generated look as a PNG file.
- REQ-6: Share uses the Web Share API when available and falls back to copying
  a message plus downloading the image.
- REQ-7: Gallery stores only looks the user generated in this browser
  (localStorage), shows an inviting empty state when there are none, and lets
  the user remove a saved look.
- REQ-8: Mock mode activates automatically when the Gemini key is not
  configured. It applies a visible demo transform in the browser and labels
  the result "Demo look" so nobody mistakes it for an AI result.
- REQ-9: The Gemini API key is never present in the front-end code, never
  committed to the repo, and only read server-side from the Functions secret
  GEMINI_API_KEY.

## Non-functional requirements

- NFR-1: Static front end, plain HTML, CSS, and JavaScript, no build step, so
  the app loads fast on Firebase Hosting.
- NFR-2: Free tier only. Firebase Spark plan, no Blaze upgrade, no paid tier.
- NFR-3: Dark spooky theme, amber and purple, fog and pumpkin motifs, smooth
  animations. English copy only.
- NFR-4: No em dash character (U+2014) anywhere in the app, repo, or docs.
- NFR-5: The repo is public, MIT licensed, and carries a /.kiro directory at
  the root with specs and steering files.

## Out of scope

- User accounts and login.
- Server-side storage of user photos. Photos live only in the user's browser
  except for the single generation request.
- Any face presented as a real person other than the user's own uploaded photo.
