describe('Main Page', () => {
  beforeEach(() => {
    // First login to set authentication
    cy.login();
    // Set selected site in localStorage
    cy.window().then((win) => {
      win.localStorage.setItem('selectedSite', JSON.stringify('B1'));
    });
    // Visit home page
    cy.visit('/home');
  });

  describe('Header', () => {
    it('should display the header with Delaware logo and navigation items', () => {
      cy.get('[data-cy="top-bar"]').should('be.visible');
      cy.get('[data-cy="delaware-logo"]').should('be.visible');
      cy.get('[data-cy="select-site"]').should('be.visible');
      cy.get('[data-cy="logout-button"]').should('be.visible');
    });

    it('should show Machine List and KPIs buttons when site is selected', () => {
      cy.get('[data-cy="machine-list"]').should('be.visible');
      cy.get('[data-cy="kpis"]').should('be.visible');
    });

    it('should navigate to correct pages when clicking nav buttons', () => {
      cy.get('[data-cy="select-site"]').click();
      cy.url().should('include', '/selectsite');
      
      cy.visit('/home');
      cy.get('[data-cy="machine-list"]').click();
      cy.url().should('include', '/machinelist');
      
      cy.visit('/home');
      cy.get('[data-cy="kpis"]').click();
      cy.url().should('include', '/kpi');
    });
  });

  describe('Home Page', () => {
    it('should display the selected site', () => {
      cy.get('[data-cy="selected-site"]')
        .should('be.visible')
        .should('contain', 'B1');
    });

    it('should display KPI and Machine List cards', () => {
      cy.get('[data-cy="card-kpi"]')
        .should('be.visible')
        .should('contain', "KPI's")
        .should('have.class', 'bg-red-500');

      cy.get('[data-cy="card-machine-list"]')
        .should('be.visible')
        .should('contain', 'MachineList')
        .should('have.class', 'bg-red-500');
    });

    it('should navigate when clicking cards', () => {
      cy.get('[data-cy="card-kpi"]').click();
      cy.url().should('include', '/kpi');

      cy.visit('/home');
      cy.get('[data-cy="card-machine-list"]').click();
      cy.url().should('include', '/machinelist');
    });
  });
});
