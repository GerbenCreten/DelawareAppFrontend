describe('Login Form', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('should display the login form', () => {
    cy.get('form').should('be.visible');
    cy.get('input#email').should('be.visible');
    cy.get('input#password').should('be.visible');
    cy.get('button[type="submit"]').should('be.visible');
  });

  it('should login successfully with valid credentials', () => {
    cy.get('input#email').clear().type('hase@gmail.com');
    cy.get('input#password').clear().type('testpassword123!');
    cy.get('button[type="submit"]').click();

    // Wait for up to 10 seconds for the redirect to /selectsite.
    cy.url({ timeout: 10000 }).should('include', '/selectsite');
  });

  it('should show validation error for invalid email', () => {
    cy.get('input#email').clear().type('invalid-email');
    cy.get('input#password').clear().type('testpassword123!');
    cy.get('button[type="submit"]').click();
    cy.get('input#email:invalid').should('exist');
  });

  it('should show validation error for empty email', () => {
    cy.get('input#password').clear().type('testpassword123!');
    cy.get('button[type="submit"]').click();
    cy.get('input#email:invalid').should('exist');
  });

  it('should show validation error for empty password', () => {
    cy.get('input#email').clear().type('hase@gmail.com');
    cy.get('button[type="submit"]').click();
    cy.get('input#password:invalid').should('exist');
  });

  it('should navigate to forgot password page', () => {
    cy.get('a').contains('Forgot your password?').click();
    cy.url().should('include', '/forgotpassword');
  });
});
