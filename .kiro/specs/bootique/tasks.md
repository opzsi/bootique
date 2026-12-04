# Boo-tique Tasks

- [x] 1. Write the spec: requirements.md, design.md, tasks.md, steering files.
- [x] 2. Scaffold the repo: public/ front end, functions/ proxy, firebase.json,
  .firebaserc, LICENSE, README, .gitignore (never ignoring /.kiro).
- [x] 3. Build the front end: upload, eight costume cards with original SVG
  art, generate flow, before/after slider, download, share, gallery with
  empty state, mock mode labelled as demo.
- [x] 4. Build the Functions proxy: tryon endpoint, Gemini call, GEMINI_API_KEY
  secret, 503 when the key is missing, input validation.
- [x] 5. Verify locally: serve public/ statically, upload a photo, pick a
  costume, generate in mock mode, move the slider, download, save to gallery.
- [x] 6. Grep the repo for em dash (U+2014) and for secrets. Confirm /.kiro at
  the root is committed, LICENSE exists, and no key is in the repo.
- [x] 7. Create the public GitHub repo opzsi/bootique and push with
  github-push-api.py. Confirm the repo page shows the MIT license.
  DONE 2026-12-04 ~08:00 WIB: https://github.com/opzsi/bootique, 18 files,
  verified matching HEAD, MIT License detected on the repo page.
- [ ] 8. Deploy to Firebase Hosting under a fahrukalem project. BLOCKED until
  the Firebase CLI login is switched to fahrukalem by the owner. Deploy
  command and login need are reported to the coordinator. Deploy-ready:
  firebase.json, functions deps install clean, functions module loads.
  Exact command once logged in as fahrukalem:
  cd ~/workspace/bootique && firebase use --add (pick or create project
  "bootique") && firebase deploy
- [ ] 9. When the Gemini key arrives, set it with
  firebase functions:secrets:set GEMINI_API_KEY, redeploy functions, and
  verify one live generation. Until then the app runs in mock mode.
- [ ] 10. Record the demo video brief and the submission draft (SUBMISSION.md)
  for the coordinator.
- [ ] 11. Kiro follow-up session (real): login via device flow, then Kiro
  owns proxy review and test, client live-mode polish and test, UI polish
  (see `.kiro/specs/kiro-followup`). Record exactly what Kiro did.
- [ ] 12. Gemini key: set it with
  firebase functions:secrets:set GEMINI_API_KEY, redeploy functions, and
  verify one live generation. Pivot clock 10:40 WIB 4 Dec: if no key, or
  the free tier cannot call Gemini, pivot to Costume Closet.
- [ ] 13. Deploy: Firebase login switch to fahrukalem by the owner (CLI is
  on sholdest; project bootique is not visible under sholdest). Functions
  need Blaze; the upgrade needs explicit owner approval. If deploy stays
  blocked, move files to VM5 for Hanif's local record run.
- [ ] 14. Devpost: register as sholdest (browser), draft ready
  (SUBMISSION.md), do NOT submit without owner exact approval of the exact
  draft. Best Startup founder confirmation included. Do not touch ID 1308049.
