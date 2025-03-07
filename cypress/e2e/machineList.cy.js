describe('MachineList Page', () => {
  beforeEach(() => {
    cy.visit('/machinelist');
  });

  const calculateExpectedMachinesPerPage = () => {
    const rowHeight = 60;
    const headerHeight = 160;
    const availableHeight = Cypress.config('viewportHeight') - headerHeight;
    return Math.floor(availableHeight / rowHeight);
  };

  it('should display the correct number of machines per page', () => {
    const expectedMachinesPerPage = calculateExpectedMachinesPerPage();
    cy.get('tbody tr').should('have.length', expectedMachinesPerPage);
  });

  it('should filter machines based on search term', () => {
    cy.get('input[placeholder="Search machine..."]').type('Amsterdam');
    cy.get('tbody tr').should('have.length', 1);
    cy.get('tbody tr').first().contains('Amsterdam');
  });

  it('should sort machines by code', () => {
    cy.get('button').contains('Code').click();
    cy.get('tbody tr').first().contains('MCH001');
    cy.get('button').contains('Code').click();
    cy.get('tbody tr').first().contains('MCH015');
  });

  it('should add a new machine', () => {
    cy.get('button').contains('Add Machine').click({ force: true });
    cy.get('input[placeholder="Code (unique)"]').type('MCH016');
    cy.get('input[placeholder="Location"]').type('Brussels');
    cy.get('input[placeholder="Technician"]').type('New Technician');
    cy.get('button').contains(/^Add$/).click({ force: true }); // Ensure we click the correct "Add" button
    cy.get('input[placeholder="Search machine..."]').type('MCH016');
    cy.get('tbody tr').should('contain', 'MCH016');
  });

  it('should delete a machine', () => {
    cy.get('tbody tr').first().find('svg.lucide-trash').click({ force: true });
    cy.on('window:confirm', () => true);
    cy.get('tbody tr').should('not.contain', 'MCH001');
  });

  it('should toggle machine status', () => {
    cy.get('tbody tr').first().find('svg.lucide-pause').click({ force: true });
    cy.get('tbody tr').first().contains('Stopped');
    cy.get('tbody tr').first().find('svg.lucide-play').click({ force: true });
    cy.get('tbody tr').first().contains('Running');
  });

  it('should paginate correctly', () => {
    const expectedMachinesPerPage = calculateExpectedMachinesPerPage();
    cy.get('tbody tr').then((rows) => {
      if (rows.length === 0) {
        throw new Error('No machines available to test pagination');
      } else if (rows.length <= expectedMachinesPerPage) {
        cy.get('button').contains('Next').click();
        cy.get('tbody tr').should('have.length.lte', expectedMachinesPerPage);
        cy.get('button').contains('Previous').click();
        cy.get('tbody tr').should('have.length.lte', expectedMachinesPerPage);
      } else {
        cy.log('Not enough machines to test pagination');
      }
    });
  });
});