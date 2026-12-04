# Kiro follow-up session: requirements

Context: the Boo-tique app was built by hand to the spec in
`.kiro/specs/bootique` (requirements, design, tasks) plus steering files.
Zero Kiro sessions were used to write that code, and SUBMISSION.md says so
honestly. This follow-up spec is the work a genuine Kiro session (Kiro CLI
once logged in, or Kiro Web) must own, so the submission's Kiro write-up
stays truthful. The session must NOT rewrite the app from scratch and must
NOT claim authorship of hand-built files.

## Requirements

1. The Kiro session reviews `functions/index.js` (hand-built proxy), verifies
   the Gemini REST call shape (model gemini-2.5-flash-image, responseModalities
   TEXT + IMAGE, inline_data/inlineData handling), error handling, timeouts,
   and input validation. It adds a local test (mocked fetch) proving
   503-without-key and 400-on-bad-input, and fixes only what the test shows
   is broken.
2. The Kiro session verifies the client live-mode path in `public/app.js`
   (tryLiveGenerate POST to /api/tryon, graceful fallback to labelled mock
   mode on 503/502), polishes the live/mock mode indicator, and adds a
   Playwright test for the live path against a stubbed /api/tryon
   (success case and 503-fallback case).
3. The Kiro session owns a UI polish pass for the Costume Contest judging
   (haunting UI): fog animation, costume-card hover states, responsive check
   at 360px width, prefers-reduced-motion support. No new features, polish
   only.
4. If the pivot triggers (no Gemini key by 10:40 WIB 4 Dec 2026, or the
   Function cannot call Gemini on the free tier), the Kiro session builds
   Costume Closet end to end per a new spec: same category, same spooky UI,
   fully client-side costume idea generator plus DIY planner (pick vibe,
   budget, items at home, get a costume plan plus printable checklist).
   No API, no key, no Function.
5. After the session, SUBMISSION.md "Kiro usage" is updated with exactly
   what the Kiro session did, file by file, and what stayed hand-built.
   No overclaiming.
6. The session records its own log in this folder: session id, start/end,
   files touched, what it did. The log is the evidence for the write-up.
