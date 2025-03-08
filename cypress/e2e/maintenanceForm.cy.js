describe('Maintenance Report Form', () => {
  beforeEach(() => {
    cy.visit('maintenance/1234', {
      
    });
  });

  it('should display the maintenance report form', () => {
    cy.get('h1').contains('Maintenance Report 1234');
  });

  it('should fill out and submit the form', () => {
    cy.get('#technician').clear().type('John Doe');
    cy.get('#status').select('In Progress');
    cy.get('#startTime').type('08:00');
    cy.get('#endTime').type('10:00');
    cy.get('#reason').type('Routine check');
    cy.get('#comment').type('No issues found');
    cy.get('#date').type('2025-03-08');

    cy.get('button').contains('Save').click();

  });

  it('should disable the Save button if required fields are missing', () => {
    cy.get('#technician').clear();
    cy.get('#date').clear();

    cy.get('button').contains('Save').should('be.disabled');
  });

  it('should navigate back when the Back button is clicked', () => {
    cy.get('button').contains('Back').click();
    cy.url().should('not.include', '/maintenance/1234');
  });
});