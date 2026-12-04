# Structure steering

```
bootique/
  .kiro/
    specs/bootique/requirements.md, design.md, tasks.md
    steering/product.md, tech.md, structure.md
  public/
    index.html
    styles.css
    app.js
  functions/
    index.js
    package.json
  firebase.json
  .firebaserc
  LICENSE
  README.md
  SUBMISSION.md
  .gitignore
```

- /.kiro stays at the repo root and is always committed. Never gitignore it.
- public/ is the whole hosted site. functions/ is the whole back end.
- Keep files small and named plainly. No generated or copied code from other
  projects in this repo.
