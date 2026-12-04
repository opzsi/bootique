# Boo-tique Design

## Architecture

Static front end on Firebase Hosting plus one Firebase Function as an API
proxy. No database, no auth, no build step.

```
Browser (public/)                Firebase Functions (functions/)
  index.html, styles.css,          tryon (onRequest, Node 20)
  app.js                             |
    | POST /api/tryon ---------------|--> generativelanguage.googleapis.com
    |   { image, costumeId }         |    gemini-2.5-flash-image
    |<-- { imageBase64 }            |    key from secret GEMINI_API_KEY
    |                                |    no key -> HTTP 503, mock hint
    | Mock mode (no key):            |
    | browser canvas transform       |
    | labelled "Demo look"           |
```

Hosting rewrite: /api/tryon maps to the tryon function. Everything else is
served as static files from public/.

## Front end

- Single page app, plain HTML/CSS/JS. Sections: hero, upload, costume picker,
  studio (before/after slider), gallery, footer.
- State kept in memory plus localStorage for the gallery only. Keys:
  bootique-gallery (array of { id, costumeId, costumeName, dataUrl, createdAt }).
- Costumes are data in app.js: id, name, tagline, accent color, Gemini prompt,
  SVG illustration id, mock tint, and mock overlay shape.
- Before/after slider: two stacked layers, the after layer clipped with
  clip-path inset based on a range input. Keyboard accessible.
- Mock transform: draw the uploaded photo to a canvas, apply the costume tint
  and a costume SVG overlay (hat, cape, mask, and similar), then export a PNG
  data URL. The result card shows a "Demo look" badge and a note that the real
  AI look needs the Gemini key.
- Download: canvas toBlob, anchor download bootique-<costume>.png.
- Share: navigator.share with the PNG file when supported, else copy a short
  message to the clipboard and offer the download.

## Functions proxy

- functions/index.js, firebase-functions v2, https.onRequest, Node 20.
- Accepts POST JSON { imageBase64, mimeType, costumeId }. Rejects bad input
  with HTTP 400, missing key with HTTP 503.
- Builds the Gemini prompt from the costume table (shared wording with the
  front end) plus the instruction to keep the person's face, pose, and
  background, changing only the outfit and Halloween styling.
- Calls POST https://generativelanguage.googleapis.com/v1beta/models/
  gemini-2.5-flash-image:generateContent with ?key=GEMINI_API_KEY.
- Returns { imageBase64, mimeType } from the first inlineData part, or HTTP
  502 when the model returns no image.
- The key is read from process.env.GEMINI_API_KEY, set with
  firebase functions:secrets:set GEMINI_API_KEY. It never appears in code,
  logs, or the repo.
- Spark free tier: outbound calls to Google APIs are allowed on Spark, so the
  proxy works without a Blaze upgrade. This must be verified at deploy time.

## Visual design

- Dark theme: near-black background #0d0714, deep purple panels #1d1030,
  amber accent #f5a623, purple accent #8b5cf6, parchment text #f3e9d2.
- Typography: system serif display for headings (spooky but readable),
  system sans for body. No web font dependency, so the page stays fast.
- Motifs: drifting fog (CSS gradients animated), pumpkin SVG, bats SVG, stars.
  All artwork is original inline SVG and CSS. No photos except the user's own
  upload and their generated looks.
- Animations: gentle fog drift, pumpkin glow pulse, card hover lift, slider
  handle glow. Respects prefers-reduced-motion.

## Data and privacy

- The uploaded photo is sent only to the app's own proxy for one generation
  request. It is not stored server-side.
- The gallery stores generated looks in the user's own browser only.
- No analytics, no third party trackers.
