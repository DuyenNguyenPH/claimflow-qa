# ClaimFlow QA

End-to-end QA Automation / SDET portfolio project for a fictional insurance claims management system.

- **Status:** In Development (Phase 1 foundation complete; Phase 2 backend/API in progress)
- **Author:** Duyen Nguyen (`DuyenNguyenPH`) — Software Engineering Student | QA Automation / SDET

## Overview
ClaimFlow simulates insurance policy and claim workflows to demonstrate practical test engineering: API validation, business-rule and negative testing, UI automation, database integrity checks, and CI reporting.

## Tech Stack
| Layer              | Technology                  | Status                |
|--------------------|-----------------------------|-----------------------|
| Language           | TypeScript                  | Active                |
| Runtime / API      | Node.js, Express            | In progress           |
| Test Runner        | Playwright Test             | Active                |
| Database           | SQLite                      | Planned               |
| Version Control/CI | Git, GitHub, GitHub Actions | Git active; CI planned|

## Current Progress
- **Done / Active:** Local project setup, initial UI test (`tests/ui/first.spec.ts`), Git repo (`master`) with remote `origin` (`https://github.com/DuyenNguyenPH/claimflow-qa.git`).
- **In Progress:** Phase 2 Express backend (`src/server.ts`) and health API test (`tests/api/health.spec.ts`).
- **Planned:** Policy/Claim APIs, Phase 3 UI & Page Object Model (`pages/`), Phase 4 SQLite persistence tests (`tests/database/`), Phase 5 GitHub Actions workflow, Phase 6 full docs (`test-strategy`, `test-plan`, `test-cases`, `bug-reports`).

## Project Structure
```text
claimflow-qa/
├── fixtures/
├── pages/
├── reports/
├── src/
│   ├── data/
│   ├── routes/
│   ├── services/
│   └── server.ts
├── test-data/
├── tests/
│   ├── api/
│   │   └── health.spec.ts
│   ├── database/
│   └── ui/
│       └── first.spec.ts
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md