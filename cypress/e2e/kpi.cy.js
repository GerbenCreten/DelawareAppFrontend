describe.only('KPI Dashboard Page', () => {
  beforeEach(() => {
    // Visit the KPI page directly
    cy.loginManager()
    cy.visit('/selectsite');
    cy.intercept('GET', '/sites', {
      "items": [
        {
          "id": 1,
          "name": "Aalst Factory",
          "location": "Aalst",
          "addressId": 1,
          "coordinator": 2,
          "responsible": "Alice Coordin",
          "machineCount": 37
        },
        {
          "id": 3,
          "name": "Brussels Plant",
          "location": "Brussels",
          "addressId": 3,
          "coordinator": 2,
          "responsible": "Alice Coordin",
          "machineCount": 5
        }
      ]
    });
    //wait
    cy.wait(1000);
    cy.get('[data-cy="site-row-1"]').click();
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

  it('should expand and collapse the Site Production section', () => {
    cy.get('[data-cy="section-site-production"]').should('be.visible');
    cy.get('[data-cy="site-production-cards"]').should('not.exist');
    
    cy.get('[data-cy="section-site-production"] > .v-expansion-panel-header').click();
    cy.get('[data-cy="site-production-cards"]').should('be.visible');
    
    cy.get('[data-cy="section-site-production"] > .v-expansion-panel-header').click();
    cy.get('[data-cy="site-production-cards"]').should('not.exist');
  });

});