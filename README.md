# ParaBank end-to-end testing with Cypress

[![Cypress E2E Tests](https://github.com/JuanJAtencio/cypress-parabank/actions/workflows/cypress-tests.yml/badge.svg)](https://github.com/JuanJAtencio/cypress-parabank/actions/workflows/cypress-tests.yml)

A transfer confirmation can appear even if the browser sends the wrong amount. This suite checks the confirmation and compares the outgoing request against the selected accounts and amount on the [ParaBank demo](https://parabank.parasoft.com/parabank).

[Execution report](docs/execution-report.md) · [Test strategy](docs/test-strategy.md) · [Transfer test](cypress/e2e/transfer.cy.js) · [Page Object](cypress/pages/TransferPage.js)

## Execution evidence

[![Cypress results for all five tests](docs/run-details.svg)](https://github.com/JuanJAtencio/cypress-parabank/actions/runs/49008317273)

[View the source run](https://github.com/JuanJAtencio/cypress-parabank/actions/runs/49008317273) · [Earlier execution report](docs/execution-report.md) · [Coverage chart](docs/results.svg)

### See the transfer in Cypress

The [recorded run](https://github.com/JuanJAtencio/cypress-parabank/actions/runs/49008317273) includes two PNG screenshots in the [cypress-test-evidence archive](https://github.com/JuanJAtencio/cypress-parabank/actions/runs/49008317273/artifacts/16631241636). GitHub requires sign-in for downloads and retains this archive for 14 days. Each new successful [CI run](https://github.com/JuanJAtencio/cypress-parabank/actions) generates fresh evidence.

1. `transfer-form.png` shows the amount before submission with account selectors masked.
2. `transfer-confirmation.png` shows the success heading after Cypress checks the request parameters and HTTP status.

To reproduce locally, run `npm ci` and `npm run test:ci`. Open `cypress/screenshots/transfer.cy.js/`. The tests use demo accounts and do not verify settlement.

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

The [GitHub Actions workflow](.github/workflows/cypress-tests.yml) runs on pushes and pull requests to `main` or by manual dispatch. Each run attempts to upload JUnit XML, the two transfer screenshots and any failure screenshots for 14 days. The badge shows current status. The [earlier report](docs/execution-report.md) documents [a previous run](https://github.com/JuanJAtencio/cypress-parabank/actions/runs/49006743064).

[Juan José Atencio](https://github.com/JuanJAtencio) · QA Analyst, Banking & Fintech
