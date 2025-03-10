describe('Maintenance Form Page', () => {
  beforeEach(() => {
    cy.login();
    cy.visit('/home');
  });

  it('should display the header with delaware and a logout button', () => {
    cy.get('[data-cy="top-bar"]').should('be.visible');
    cy.get('[data-cy="delaware-text"]').should('contain', 'delaware');
    cy.get('[data-cy="logout-button"]').should('be.visible');
  });

  it('should load two cards with the correct labels', () => {
    cy.get('[data-cy="card-kpi"]').should('be.visible').should('contain', "KPI's");
    cy.get('[data-cy="card-machine-list"]').should('be.visible').should('contain', 'MachineList');
  });
});
