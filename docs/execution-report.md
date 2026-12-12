# ParaBank execution report

**12 December 2026 · 5 tests across 3 specs passed · 0 failures**

[GitHub Actions run](https://github.com/JuanJAtencio/cypress-parabank/actions/runs/49006743064) · [Tested revision `3e0b13a`](https://github.com/JuanJAtencio/cypress-parabank/tree/3e0b13a1e35d83e74cf205d9bce4db8b0146719f) · [Project overview](../README.md)

![Passing tests by area](results.svg)

## Recorded results

| JUnit test name | Time | Result |
| --- | ---: | --- |
| Login Parabank Login fallido con credenciales incorrectas | 1.578 s | Pass |
| Login Parabank Login exitoso | 1.017 s | Pass |
| Registro de cliente Registra un cliente con datos válidos | 3.311 s | Pass |
| Transferencia de fondos Transferencia exitosa entre cuentas | 1.894 s | Pass |
| Transferencia de fondos Verifica que la request de transferencia se envía al servidor | 1.523 s | Pass |

The JUnit names and durations above come from the Electron run against the public ParaBank demo. Both transfer scenarios submitted a transaction. The network test checked the account IDs, amount and HTTP status. The suite does not reconcile account balances or prove settlement.

## Reproduce the evidence

Run `npm ci` and then `npm run test:ci` from the project root. Inspect `reports/junit-*.xml`. GitHub Actions retains the uploaded files for 14 days. This summary is a dated snapshot of the run linked above.
