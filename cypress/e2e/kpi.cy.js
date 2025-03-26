describe.only('KPI Dashboard Page', () => {
  beforeEach(() => {
    // Visit the KPI page directly
    cy.login()
    cy.visit('/kpi');
    
    // Verify we're on the KPI page by checking the header
    cy.get('[data-cy="kpi-main-title"]').should('be.visible')
      .and('contain', 'KPI Dashboard');
  });

  it('should have a KPI Dashboard header', () => {
    cy.get('[data-cy="kpi-main-description"]').should('be.visible')
      .and('contain', 'Daily production metrics across all manufacturing plants');
  });

  it('should have all sections collapsed by default', () => {
    cy.get('[data-cy="section-site-production"]').should('be.visible');
    cy.get('[data-cy="site-production-cards"]').should('not.exist');
    
    cy.get('[data-cy="section-machine-production"]').should('be.visible');
    cy.get('[data-cy="machine-production-cards"]').should('not.exist');
    
    cy.get('[data-cy="section-machine-uptime"]').should('be.visible');
    cy.get('[data-cy="machine-uptime-cards"]').should('not.exist');
    
    cy.get('[data-cy="section-machine-downtime"]').should('be.visible');
    cy.get('[data-cy="machine-downtime-cards"]').should('not.exist');
    
    cy.get('[data-cy="section-machine-scrap"]').should('be.visible');
    cy.get('[data-cy="machine-scrap-cards"]').should('not.exist');
  });


});