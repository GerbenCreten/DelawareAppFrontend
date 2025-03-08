describe('Machine Details Page', () => {
  beforeEach(() => {
    cy.login();
    cy.visit('/machine/MCH001');
  });

  it('should display machine information', () => {
    cy.contains('Machine Details: MCH-001').should('be.visible');
    cy.contains('Site').next().should('contain', 'Aalst');
    cy.contains('Code').next().should('contain', 'MCH-001');
    cy.contains('Location').next().should('contain', 'Groundfloor');
    cy.contains('Product Info').next().should('contain', 'Spaghetti');
    cy.contains('Status').next().should('contain', 'Online');
    cy.contains('Production status').next().should('contain', 'Healthy');
    cy.contains('Uptime').next().should('contain', '00:00:00');
  });

  it('should display maintenance information', () => {
    cy.contains('Technician').next().should('contain', 'Hase van Berkel');
    cy.get('[name="Days Since Last Maintenance"]').next().should('contain', '54');
    cy.get('[name="Next Maintenance"]').next().should('contain', '2021-04-07');
    cy.get('[name="Last Maintenance"]').next().should('contain', '2021-04-07');
  });

  it('should navigate back to machine list', () => {
    cy.contains('Back to Machine List').click();
    cy.url().should('include', '/machinelist');
  });

  it('should navigate to next maintenance report page', () => {
    cy.get('[name="Next Maintenance"]').next().click();
    cy.url().should('include', '/maintenance/1234');
  });

  it('should navigate to last maintenance report page', () => {
    cy.get('[name="Last Maintenance"]').next().click();
    cy.url().should('include', '/maintenance/5678');
  });

  it('should navigate to next maintenance report page by clicking on date', () => {
    cy.get('[name="Next Maintenance"]').next().find('span').click();
    cy.url().should('include', '/maintenance/1234');
  });

  it('should navigate to last maintenance report page by clicking on date', () => {
    cy.get('[name="Last Maintenance"]').next().find('span').click();
    cy.url().should('include', '/maintenance/5678');
  });
});
