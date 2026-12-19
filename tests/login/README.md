# Login tests

By default, the tests use the public OrangeHRM demo site and its demo
credentials. To test a different instance, copy the project-root
`.env.example` to `.env` and set its URL and credentials. The `.env` file is
ignored by Git.

From a clean checkout, install the project dependencies and Playwright browsers:

```powershell
npm ci
npx playwright install
```

Then run the login spec from the project root:

```powershell
npm run test:login
```

Playwright runs the spec in all configured browsers. To run only Chromium:

```powershell
npx playwright test tests/login/login.spec.js --workers=1 --project=chromium
```
