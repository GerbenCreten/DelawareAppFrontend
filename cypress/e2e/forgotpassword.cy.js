describe('ForgotPasswordForm', () => {
  beforeEach(() => {
    cy.visit('/forgotpassword')
  })

  it('should display the email input and reset button', () => {
    cy.get('input#email').should('be.visible')
    cy.get('button[type="submit"]').should('be.visible')
  })

  it('should allow typing in the email input', () => {
    cy.get('input#email').type('user@example.com').should('have.value', 'user@example.com')
  })

  it('should show alert and navigate to login on form submission', () => {
    cy.get('input#email').type('user@example.com')
    cy.get('button[type="submit"]').click()
    cy.on('window:alert', (str) => {
      expect(str).to.equal('Password reset link has been sent to your email.')
    })
    cy.url().should('include', '/login')
  })

  it('should show validation error for invalid email', () => {
    cy.get('input#email').type('invalid-email')
    cy.get('button[type="submit"]').click()
    cy.get('input#email:invalid').should('exist')
  })

  it('should show validation error for empty email field', () => {
    cy.get('button[type="submit"]').click()
    cy.get('input#email:invalid').should('exist')
  })
})