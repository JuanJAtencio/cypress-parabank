import LoginPage from '../pages/LoginPage'
import TransferPage from '../pages/TransferPage'

describe('Transferencia de fondos', () => {

  beforeEach(() => {
    cy.fixture('users').then((users) => {
      LoginPage.visit()
      LoginPage.login(users.validUser.username, users.validUser.password)
    })
  })

  it('Transferencia exitosa entre cuentas', () => {
    cy.fixture('transfer').then((data) => {
      TransferPage.visit()
      TransferPage.transferir(data.validTransfer.amount)
      TransferPage.validarTransferenciaExitosa()
    })
  })

  it('Verifica que la request de transferencia se envía al servidor', () => {
    cy.fixture('transfer').then((data) => {

      cy.intercept('POST', '**/transfer**').as('transferRequest')

      TransferPage.visit()
      TransferPage.transferir(data.validTransfer.amount, true)

      cy.get('@selectedAccounts').then(({ fromAccountId, toAccountId }) => {
        cy.wait('@transferRequest').then(({ request, response }) => {
          const params = new URL(request.url).searchParams
          const body = typeof request.body === 'string' ? Object.fromEntries(new URLSearchParams(request.body)) : request.body
          const field = key => params.get(key) ?? body?.[key]
          expect(String(field('fromAccountId'))).to.eq(fromAccountId)
          expect(String(field('toAccountId'))).to.eq(toAccountId)
          expect(Number(field('amount'))).to.eq(Number(data.validTransfer.amount))
          expect(response?.statusCode).to.eq(200)
        })
      })

      TransferPage.validarTransferenciaExitosa()
      TransferPage.successMessage.screenshot('transfer-confirmation', { overwrite: true })
    })
  })

})
