describe('Maintenance Form Tests', () => {
  beforeEach(() => {
    cy.log('Starting test setup');
    
    // First set up all interceptors
    cy.intercept('GET', '/api/sites').as('getSites');
    
    cy.intercept('GET', '/api/users/technicians', {
      statusCode: 200,
      body: {
        items: [
          { id: 3, firstname: 'Hase', lastname: 'Johnson' },
          { id: 6, firstname: 'User6', lastname: 'Lastname6' },
          { id: 10, firstname: 'User10', lastname: 'Lastname10' }
        ]
      }
    }).as('getTechnicians');

    cy.intercept('POST', '/api/service', {
      statusCode: 201,
      body: { id: 999, message: 'Service created' }
    }).as('createService');

    // Then login
    cy.login();
    cy.log('Login completed');

    // Visit the page
    cy.log('About to visit maintenance page');
    cy.visit('/maintenance/new');
    
    // Wait for initial data load
    cy.wait('@getSites');
  });

  it('should create a new maintenance report', () => {
    const today = new Date().toISOString().split('T')[0];

    // Fill in form fields
    cy.get('#machineTechnician').select('User10 Lastname10');
    cy.get('#date').type(today);
    cy.get('#report').selectFile('cypress/fixtures/sample.pdf', { force: true });

    cy.get('#status').select('Planned');
    cy.get('#startTime').type('09:00');
    cy.get('#endTime').type('11:30'); 
    cy.get('#reason').type('Routine checkup');
    cy.get('#comment').type('Performed standard checks.');

    // Submit form
    cy.get('button').contains('Save').should('be.enabled').click();

    // Verify API call
    cy.wait('@createService').then((interception) => {
      expect(interception.request.method).to.equal('POST');
      expect(interception.request.url).to.contain('/api/service');
    });

    // Verify success message
    cy.contains('Maintenance report has been created!').should('be.visible');
  });

  it('should validate required fields', () => {
    // Save should be disabled initially
    cy.get('button').contains('Save').should('be.disabled');

    // Fill required fields one by one
    cy.get('#machineTechnician').select('Hase Johnson');
    cy.get('button').contains('Save').should('be.disabled');

    const today = new Date().toISOString().split('T')[0];
    cy.get('#date').type(today);
    cy.get('button').contains('Save').should('be.disabled');

    cy.get('#report').selectFile('cypress/fixtures/sample.pdf', { force: true });
    cy.get('button').contains('Save').should('be.enabled');
  });

  it('should navigate back when clicking Cancel', () => {
    cy.get('button').contains('Back').click();
    cy.url().should('not.include', '/maintenance/new');
  });
});