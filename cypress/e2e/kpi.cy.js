describe('KPI Dashboard Page', () => {
  beforeEach(() => {
    // Visit the home page first
    cy.visit('/kpi');
    
    // Click on the KPI card to navigate to KPI page
    cy.get('[data-cy="kpi-header-card"]');
    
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

  describe('Site Production Section', () => {
    beforeEach(() => {
      // Expand the Site Production section
      cy.get('[data-cy="toggle-site-production"]').click();
    });

    it('should display plant cards when expanded', () => {
      cy.get('[data-cy="site-production-cards"]').should('be.visible');
      cy.get('[data-cy="plant-card-plant-a"]').should('be.visible');
      cy.get('[data-cy="plant-card-plant-b"]').should('be.visible');
      cy.get('[data-cy="plant-card-plant-c"]').should('be.visible');
      cy.get('[data-cy="plant-card-plant-d"]').should('be.visible');
    });

    it('should display production values and changes', () => {
      cy.get('[data-cy="plant-card-plant-a"]').within(() => {
        cy.contains('240 units').should('be.visible');
        cy.contains('from previous day').should('be.visible');
      });
    });

    it('should display the site production graph', () => {
      cy.get('[data-cy="site-production-graph-container"]').should('be.visible');
      cy.get('[data-cy="site-production-graph"]').should('exist');
    });
  });

  describe('Machine Production Section', () => {
    beforeEach(() => {
      // Expand the Machine Production section
      cy.get('[data-cy="toggle-machine-production"]').click();
    });

    it('should display machine production cards when expanded', () => {
      cy.get('[data-cy="machine-production-cards"]').should('be.visible');
      cy.get('[data-cy="machine-production-card-machine-a"]').should('be.visible');
      cy.get('[data-cy="machine-production-card-machine-b"]').should('be.visible'); 
      cy.get('[data-cy="machine-production-card-machine-c"]').should('be.visible');
      cy.get('[data-cy="machine-production-card-machine-d"]').should('be.visible');
    });

    it('should display the machine production graph', () => {
      cy.get('[data-cy="machine-production-graph-container"]').should('be.visible');
      cy.get('[data-cy="machine-production-graph"]').should('exist');
    });
  });

  describe('Machine Uptime Section', () => {
    beforeEach(() => {
      // Expand the Machine Uptime section
      cy.get('[data-cy="toggle-machine-uptime"]').click();
    });

    it('should display uptime cards with correct information', () => {
      cy.get('[data-cy="machine-uptime-cards"]').should('be.visible');
      cy.get('[data-cy="machine-uptime-card-machine-a"]').within(() => {
        cy.contains('Daily uptime').should('be.visible');
        cy.contains('minutes').should('be.visible');
        cy.contains('from previous day').should('be.visible');
      });
    });

    it('should display the uptime graph', () => {
      cy.get('[data-cy="machine-uptime-graph-container"]').should('be.visible');
      cy.get('[data-cy="machine-uptime-graph"]').should('exist');
    });
  });

  describe('Machine Downtime Section', () => {
    beforeEach(() => {
      // Expand the Machine Downtime section
      cy.get('[data-cy="toggle-machine-downtime"]').click();
    });

    it('should display downtime cards with correct information', () => {
      cy.get('[data-cy="machine-downtime-cards"]').should('be.visible');
      cy.get('[data-cy="machine-downtime-card-machine-a"]').within(() => {
        cy.contains('Monthly downtime').should('be.visible');
        cy.contains('minutes').should('be.visible');
        cy.contains('from previous month').should('be.visible');
      });
    });

    it('should display the downtime graph', () => {
      cy.get('[data-cy="machine-downtime-graph-container"]').should('be.visible');
      cy.get('[data-cy="machine-downtime-graph"]').should('exist');
    });
  });

  describe('Machine Scrap Section', () => {
    beforeEach(() => {
      // Expand the Machine Scrap section
      cy.get('[data-cy="toggle-machine-scrap"]').click();
    });

    it('should display scrap cards with correct information', () => {
      cy.get('[data-cy="machine-scrap-cards"]').should('be.visible');
      cy.get('[data-cy="machine-scrap-card-machine-a"]').within(() => {
        cy.contains('Daily scrap').should('be.visible');
        cy.contains('scrap').should('be.visible');
      });
    });

    it('should display the scrap graph', () => {
      cy.get('[data-cy="machine-scrap-graph-container"]').should('be.visible');
      cy.get('[data-cy="machine-scrap-graph"]').should('exist');
    });
  });

  it('should be able to collapse and expand sections multiple times', () => {
    // Expand site production
    cy.get('[data-cy="toggle-site-production"]').click();
    cy.get('[data-cy="site-production-cards"]').should('be.visible');
    
    // Collapse site production
    cy.get('[data-cy="toggle-site-production"]').click();
    cy.get('[data-cy="site-production-cards"]').should('not.exist');
    
    // Expand machine production
    cy.get('[data-cy="toggle-machine-production"]').click();
    cy.get('[data-cy="machine-production-cards"]').should('be.visible');
    
    // Collapse machine production
    cy.get('[data-cy="toggle-machine-production"]').click();
    cy.get('[data-cy="machine-production-cards"]').should('not.exist');
  });
});