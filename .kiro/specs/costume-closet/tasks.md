# Costume Closet Tasks

- [x] 1. Write the spec: requirements.md, design.md, tasks.md in
  .kiro/specs/costume-closet/, following the .kiro/specs/bootique/ pattern.
- [x] 2. Replace the front end: public/index.html, public/styles.css
  (extend and reuse the Boo-tique theme), public/app.js become Costume
  Closet. 28 costumes in a client-side data set, 10 of them free.
- [x] 3. Update firebase.json: remove the /api/tryon rewrite, keep hosting
  public set to public, Spark free plan. Leave functions/ untouched.
- [x] 4. Update README.md to describe Costume Closet, with an honest "How
  it was built" note: built by hand, spec-driven, no Kiro session was
  used (no Kiro session exists).
- [x] 5. Write the Playwright smoke test smoke-test-closet.py: serve
  public/ locally, load the page with zero console errors, generate at
  least one costume idea, open the planner for a picked costume, toggle
  checklist items, confirm the print view exists. Run it, all checks pass.
- [x] 6. Grep the repo for em dash (U+2014) and for secrets. Confirm
  /.kiro at the root is committed, LICENSE exists, and no key is in the
  repo. Confirm zero API calls in public/app.js.
- [x] 7. Commit and push to https://github.com/opzsi/bootique. Report the
  new HEAD commit hash.
- [ ] 8. Deploy to Firebase Hosting under a fahrukalem project (static
  hosting only, no Function). BLOCKED until the Firebase CLI login is
  switched to fahrukalem by the owner. Deploy command and login need are
  reported to the coordinator.
- [ ] 9. Devpost: submission ID 1308049, draft in SUBMISSION.md. Do NOT
  touch the submission or the ID without owner exact approval.
