# Learning Playwright Fundamentals 2x

This repository contains a Playwright test project for learning browser automation fundamentals and end-to-end testing patterns.

## Project Overview

- Playwright test configuration for Chromium
- Basic tests covering annotations, fixtures, contexts, pages, and test options
- Numbered examples in `tests/` for following the course progression

## Prerequisites

- Node.js 18 or later
- npm

## Installation

```bash
npm install
```

## Run the tests

```bash
npm test
```

Run in headed mode:

```bash
npm run test:headed
```

Run an individual lesson file:

```bash
npm run test:235
npm run test:236
npm run test:237
```

On Windows, use forward slashes when passing a test path directly to Playwright:

```powershell
npx playwright test "tests/02_first_tests/236_BCP_TEST_PW.spec.ts" --headed
```

## Useful Commands

```bash
npx playwright test --ui
npx playwright show-report
npx playwright test --list
```

## Project Structure

```text
.
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tests/
│   ├── 01_Basics/
│   └── 02_first_tests/
└── node_modules/   # ignored by git
```

## Notes

The `node_modules` directory is intentionally excluded from version control via `.gitignore`.
