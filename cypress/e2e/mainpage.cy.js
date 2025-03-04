describe('Main Page', () => {
    beforeEach(() => {
      cy.visit('/');
    });
  
    it('should display the header with delaware and a logout button', () => {
      cy.get('.top-bar').should('be.visible');
      cy.get('.delaware-text').should('contain', 'delaware');
      cy.get('.logout-button').should('be.visible');
    });
  
    it('should load two cards with the correct labels', () => {
      cy.get('.card').should('have.length', 2);
      cy.get('.card').first().should('contain', "KPI's");
      cy.get('.card').last().should('contain', 'MachineList');
    });
  });
  