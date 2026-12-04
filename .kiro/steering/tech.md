# Tech steering

- Static front end: plain HTML, CSS, JavaScript. No framework, no build step.
- Back end: one Firebase Function (Node 20, firebase-functions v2) as a proxy
  to the Gemini image model. The API key lives only in the Functions secret
  GEMINI_API_KEY and is never in the repo or the front end.
- Free tier only. Firebase Spark plan. No Blaze upgrade, no paid service.
- Secrets: never commit keys, tokens, or credentials. Grep before every push.
- Spec-driven: spec first, then code to the spec. Keep the spec honest about
  what was actually built and how.
