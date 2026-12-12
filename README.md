# ParaBank end-to-end testing with Cypress

[![Cypress E2E Tests](https://github.com/JuanJAtencio/cypress-parabank/actions/workflows/cypress-tests.yml/badge.svg)](https://github.com/JuanJAtencio/cypress-parabank/actions/workflows/cypress-tests.yml)

A transfer confirmation can appear even if the browser sends the wrong amount. This suite checks the confirmation and compares the outgoing request against the selected accounts and amount on the [ParaBank demo](https://parabank.parasoft.com/parabank).

[Execution report](docs/execution-report.md) · [Test strategy](docs/test-strategy.md) · [Transfer test](cypress/e2e/transfer.cy.js) · [Page Object](cypress/pages/TransferPage.js)

[![5 tests passed on 12 December 2026](docs/results.svg)](docs/execution-report.md)

## Test coverage

| Module | Scenario | Expected result |
| --- | --- | --- |
| Authentication | Login with valid credentials | Account overview is displayed |
| Authentication | Login with invalid credentials | Error message is displayed |
| Registration | Register a customer with unique data | Welcome message and authenticated session |
| Transfers | Transfer funds between different accounts | Transfer confirmation is displayed |
| Network | Inspect the transfer request with `cy.intercept()` | Amount and account IDs match the form, and the server responds with HTTP `200` |

The tests check browser behaviour and the transfer request. Balance reconciliation and database validation remain outside this suite.

## How the suite works

```mermaid
flowchart TD
  A[Fixtures and generated data] --> B[Cypress specs]
  B --> C[Page Objects]
  C --> D[ParaBank in Electron]
  D --> E[UI assertions]
  D --> F[Transfer request interception]
  E --> G[JUnit results]
  F --> G
```

Page Objects isolate selectors. Registration generates a unique username. The transfer test uses `cy.intercept()` to inspect the POST request and checks the response status. The public demo must be online and the demo user needs two accounts. Registration and transfer tests change demo data.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/JuanJAtencio/cypress-parabank.git
cd cypress-parabank
npm ci
npm test
```

Open the Cypress interface:

```bash
npm run cypress:open
```

Run the CI command with JUnit reporting:

```bash
npm run test:ci
```

## Continuous integration

The [GitHub Actions workflow](.github/workflows/cypress-tests.yml) runs on pushes and pull requests to `main` or by manual dispatch. Each run attempts to upload JUnit XML and any failure screenshots for 14 days. The badge shows current status. The chart links to the [dated report](docs/execution-report.md) for [this run](https://github.com/JuanJAtencio/cypress-parabank/actions/runs/49006743064).

[Juan José Atencio](https://github.com/JuanJAtencio) · QA Analyst, Banking & Fintech
