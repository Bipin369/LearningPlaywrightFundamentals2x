# Learning Playwright Fundamentals 2x

This repository contains a Playwright test project for learning browser automation fundamentals and end-to-end testing patterns.

## Project Overview

- Playwright test configuration for Chromium
- Basic tests covering annotations, fixtures, contexts, pages, and test options
- Numbered examples in `tests/` for following the course progression, from locators through framework design
- Practice projects and reusable templates for experimenting with Playwright patterns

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
npm run test:238
npm run test:context
```

Run Playwright specs with the Playwright test runner. The workspace is configured so the generic Code Runner **Run Code** button detects `*.spec.ts` files and delegates them to Playwright. Ordinary TypeScript files continue to run with `ts-node`.

The numbered lesson folders cover:

1. Basics and first tests
2. Locators and commands, including the first TTA cart navigation test
3. Session storage and reporting
4. Multiple elements and web tables
5. Selects, frames, and iframes
6. Keyboard, hover, drag and drop, alerts, SVG, and Shadow DOM
7. File upload, file download, scrolling, and assertions
8. Test hooks and data-driven testing
9. Page Object Model, fixtures, and miscellaneous concepts
10. Advanced framework topics

The `tests/Projects/` folder contains larger practice exercises. `tests/Template.spec.ts` is a starting point for new specs.

On Windows, use forward slashes when passing a test path directly to Playwright:

```powershell
npx playwright test "tests/02_first_tests/236_BCP_TEST_PW.spec.ts" --headed
npx playwright test "tests/03_Locators_Commands/238_LS.spec.ts" --headed
npx playwright test "tests/Task_6July2026/2_Context.spec.ts" --headed
```

Do not use backslashes in the path argument because Playwright treats the argument as a regular expression and backslashes can prevent the file from matching.

## Browser Context Example

The `tests/Task_6July2026/2_Context.spec.ts` test opens the cart and bank applications in separate browser contexts. Each context has its own page and isolated session state:

```powershell
npm run test:context -- --headed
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
│   ├── 02_first_tests/
│   ├── 03_Locators_Commands/
│   ├── 04_Session_Storage/
│   ├── 05_Allure_Reporting/
│   ├── ...
│   ├── 23_Advance_Framework/
│   ├── Projects/
│   ├── Template.spec.ts
│   └── example.spec.ts
└── node_modules/   # ignored by git
```

## Notes

The `node_modules` directory is intentionally excluded from version control via `.gitignore`.
