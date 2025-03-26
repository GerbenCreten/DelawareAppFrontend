Cypress.Commands.add('login', () => {
  Cypress.log({
    displayName: 'login',
  });

  cy.visit('http://localhost:5173/login');

  const email = 'gerben@gmail.com';
  const password = 'testpassword123!';

  cy.get('input#email').should('be.visible').clear().type(email);
  cy.get('input#password').should('be.visible').clear().type(password);
  cy.get('button[type="submit"]').should('be.visible').click();

  cy.url({ timeout: 10000 }).should('include', '/selectsite');
});
Cypress.Commands.add('loginAdmin', () => {
  Cypress.log({
    displayName: 'login',
  });

  cy.visit('http://localhost:5173/login');

  const email = 'admin@example.com';
  const password = 'testpassword123!';

  cy.get('input#email').should('be.visible').clear().type(email);
  cy.get('input#password').should('be.visible').clear().type(password);
  cy.get('button[type="submit"]').should('be.visible').click();

  cy.url({ timeout: 10000 }).should('include', '/adminpanel');
});

Cypress.Commands.add('loginResponsible', () => {
  Cypress.log({
    displayName: 'loginAsResponsible',
  });

  cy.visit('http://localhost:5173/login');

  const email = 'alice@gmail.com';
  const password = 'testpassword123!';

  cy.get('input#email').should('be.visible').clear().type(email);
  cy.get('input#password').should('be.visible').clear().type(password);
  cy.get('button[type="submit"]').should('be.visible').click();

  cy.url({ timeout: 10000 }).should('include', '/selectsite');
});

Cypress.Commands.add('loginManager', () => {
  Cypress.log({
    displayName: 'login',
  });

  cy.visit('http://localhost:5173/login');

  const email = 'gerben@gmail.com';
  const password = 'testpassword123!';

  cy.get('input#email').should('be.visible').clear().type(email);
  cy.get('input#password').should('be.visible').clear().type(password);
  cy.get('button[type="submit"]').should('be.visible').click();

  cy.url({ timeout: 10000 }).should('include', '/selectsite');
});