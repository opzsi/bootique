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
- [ ] 8. Deploy to Firebase Hosting under a fahrukalem project. BLOCKED until
  the Firebase CLI login is switched to fahrukalem by the owner. Deploy
  command and login need are reported to the coordinator.
- [ ] 9. When the Gemini key arrives, set it with
  firebase functions:secrets:set GEMINI_API_KEY, redeploy functions, and
  verify one live generation. Until then the app runs in mock mode.
- [ ] 10. Record the demo video brief and the submission draft (SUBMISSION.md)
  for the coordinator.
