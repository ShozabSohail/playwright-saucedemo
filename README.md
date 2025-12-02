# Playwright TypeScript MVP Framework for saucedemo.com

Minimal Playwright + TypeScript framework using Page Object Model (POM).

Setup

1. Install dependencies:

```powershell
npm install
npx playwright install
```

Run tests

```powershell
npm test
```

Run a single spec (chromium):

```powershell
npm run test:chromium -- tests/login/login.spec.ts
```

Generate or view HTML report:

```powershell
npm run show-report
```
