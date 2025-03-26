describe('Maintenance Form Tests', () => {
  beforeEach(() => {
    
    cy.intercept('GET', 'http://localhost:9000/api/sites', {
      statusCode: 200,
      body: { items: [{ id: 1, name: 'Test Site' }] }
    }).as('getSites');

    
    cy.login();
    cy.wait('@getSites');

    
    cy.visit('/selectsite');
    cy.contains('Test Site').click();

    
    cy.intercept('GET', 'http://localhost:9000/api/users/technicians', {
      statusCode: 200,
      body: {
        items: [
          { id: 3, firstname: "Hase", lastname: "Johnson", email: "hase@gmail.com" },
          { id: 6, firstname: "User6", lastname: "Lastname6", email: "user6@example.com" },
          { id: 10, firstname: "User10", lastname: "Lastname10", email: "user10@example.com" }
        ]
      }
    }).as('getTechnicians');

    
    cy.intercept('POST', 'http://localhost:9000/api/services', {
      statusCode: 201,
      body: { id: 999, message: 'Service created' }
    }).as('createService');

    
    cy.visit('/maintenance/new');
    
    
    cy.get('#machineTechnician', { timeout: 10000 }).should('contain', 'Hase Johnson');
  });

  it('should create a new maintenance report', () => {
    const today = new Date().toISOString().split('T')[0];

    
    cy.get('#machineTechnician')
      .select('Hase Johnson')
      .should('have.value', '3');

    cy.get('#date').type(today);
    cy.get('#report').selectFile('cypress/fixtures/sample.pdf', { force: true });
    cy.get('#status').select('Planned');
    cy.get('#startTime').type('09:00');
    cy.get('#endTime').type('11:30');
    cy.get('#reason').type('Routine checkup');
    cy.get('#comment').type('Performed standard checks.');

    
    cy.get('button').contains('Save').should('be.enabled').click();
    cy.wait('@createService').then((interception) => {
      expect(interception.request.method).to.equal('POST');
      expect(interception.request.url).to.contain('/api/services');
    });
  });

  it('should validate required fields', () => {
    
    cy.get('button').contains('Save').should('be.disabled');

    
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