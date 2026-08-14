# Learning Playwright Fundamentals 2x

This repository contains a Playwright test project for learning browser automation fundamentals and end-to-end testing patterns.

## Project Overview

- Playwright test configuration for Chromium, Firefox, and WebKit
- Example browser tests demonstrating navigation and assertions
- Ready for local execution and extension with more test scenarios

## Prerequisites

- Node.js 18 or later
- npm

## Installation

```bash
npm install
```

## Run the tests

```bash
npx playwright test
```

Run in headed mode:

```bash
npx playwright test --headed
```

## Useful Commands

```bash
npx playwright test --ui
npx playwright show-report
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
│   └── example.spec.ts
└── node_modules/   # ignored by git
```

## Notes

The `node_modules` directory is intentionally excluded from version control via `.gitignore`.
