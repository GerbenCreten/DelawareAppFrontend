/// <reference types="cypress" />

describe('Select Site -> Machine List Flow', () => {
  //
  // 1) Stub site data for /api/sites
  //
  const sitesResponse = {
    items: [
      {
        id: 1,
        name: "Aalst Factory",
        location: "Aalst",
        addressId: 1,
        coordinator: 2,
        responsible: "Alice Coordin",
        machineCount: 37
      },
      {
        id: 2,
        name: "Ghent Production",
        location: "Ghent",
        addressId: 2,
        coordinator: 1,
        responsible: "Gerben Smith",
        machineCount: 6
      }
    ]
  };

  //
  // 2) Stub machine data (ascending vs descending)
  //
  const machinesAsc = {
    items: [
      {
        id: 101,
        code: "M-101",
        status: "Running",
        location: { id: 1, place: "Location A" },
        technician: { id: 10, firstname: "Alice", lastname: "Smith" },
        uptime: "75%",
        productionStatus: "Healthy",
        productionInfo: "Running smoothly"
      },
      {
        id: 102,
        code: "M-102",
        status: "Stopped",
        location: { id: 2, place: "Location B" },
        technician: { id: 11, firstname: "Bob", lastname: "Jones" },
        uptime: "20%",
        productionStatus: "Failing",
        productionInfo: "Needs attention"
      }
    ],
    totalPages: 1
  };
  // Descending is just reversed
  const machinesDesc = {
    ...machinesAsc,
    items: [...machinesAsc.items].reverse()
  };

  beforeEach(() => {
    // 1) Login as "Responsible"
    cy.loginResponsible();

    // 2) Intercept /api/sites
    cy.intercept('GET', '/api/sites', { body: sitesResponse }).as('getSites');

    // 3) Intercept GET /machines/search with sorting logic
    cy.intercept('GET', '**/machines/search*', (req) => {
      if (req.query.orderDirection === 'desc') {
        req.reply({ body: machinesDesc });
      } else {
        req.reply({ body: machinesAsc });
      }
    }).as('getMachines');

    // Visit /selectsite, wait for sites, click site ID 2 => machine list
    cy.visit('/selectsite');
    cy.wait('@getSites');
    cy.get('[data-cy="site-row-2"]').click({ force: true });
    cy.wait('@getMachines');
  });

  it('should show M-101 and M-102 in the table', () => {
    cy.contains('td', 'M-101').should('exist');
    cy.contains('td', 'M-102').should('exist');
  });

  it('should filter machines based on search input', () => {
    cy.get('input[placeholder="Search machine..."]').clear().type('M-101{enter}');
    cy.contains('td', 'M-101').should('be.visible');
    cy.contains('td', 'M-102').should('not.exist');
  });

  it('should sort machines by code (ascending then descending)', () => {
    // First click => ascending
    cy.contains('button', 'Code').click();
    cy.wait('@getMachines');
    cy.get('table tbody tr').eq(0).within(() => {
      cy.contains('td', 'M-101').should('exist');
    });

    // Second click => descending
    cy.contains('button', 'Code').click();
    cy.wait('@getMachines');
    cy.get('table tbody tr').eq(0).within(() => {
      cy.contains('td', 'M-102').should('exist');
    });
  });

  it('should toggle M-101 from Running to Stopped when clicking the toggle button', () => {
    const updatedMachine = {
      ...machinesAsc.items[0],
      status: "Stopped"
    };
    // Intercept PATCH
    cy.intercept('PATCH', '**/machines/101/status', { body: updatedMachine }).as('updateStatus');

    // Click the toggle button for M-101
    cy.get('[data-cy="toggle-button-101"]').click();
    cy.wait('@updateStatus');

    cy.contains('td', 'M-101')
      .parent('tr')
      .should('contain', 'Stopped');
  });

  it('should add a new machine M-103, selecting location & technician from native <select> elements', () => {
    const newMachine = {
      id: 103,
      code: "M-103",
      status: "Running",
      location: { id: 1, place: "Location A" },
      technician: { id: 10, firstname: "Alice", lastname: "Smith" },
      uptime: "100%",
      productionStatus: "Healthy",
      productionInfo: "Brand new"
    };
    const updatedMachines = {
      items: [...machinesAsc.items, newMachine],
      totalPages: 1
    };

    cy.intercept('POST', '**/machines', { body: newMachine }).as('createMachine');
    cy.intercept('GET', '**/machines/search*', { body: updatedMachines }).as('getMachinesAfterCreate');

    // Click "Add Machine"
    cy.contains('button', 'Add Machine').click();
    // Fill out form
    cy.get('#machineCode').type('M-103');

    // Since the component code uses <select id="machineLocation"> with <option value="1">, we do:
    cy.get('#machineLocation').select('1'); // picks "Location A"

    // For the technician <select id="machineTechnician"> with <option value="10">, we do:
    cy.get('#machineTechnician').select('10'); // picks "Alice"

    cy.get('#productionInfo').type('Brand new machine info');

    // Click Add
    cy.contains('button', 'Add').click();
    cy.wait('@createMachine');
    cy.wait('@getMachinesAfterCreate');

    cy.contains('td', 'M-103').should('exist');
  });

  it('should edit M-101 and show updated info', () => {
    const updatedMachine = {
      ...machinesAsc.items[0],
      productionInfo: "Updated Info"
    };
    cy.intercept('PUT', '**/machines/101', { body: updatedMachine }).as('updateMachine');

    // Open the 3-dot dropdown for M-101
    cy.get('[data-cy="dropdown-trigger-101"]').click();
    cy.get('[data-cy="edit-button-101"]').click({ force: true });

    cy.get('#editProductionInfo').clear().type('Updated Info');
    cy.contains('button', 'Save Changes').click();
    cy.wait('@updateMachine');

    cy.contains('td', 'M-101')
      .parent('tr')
      .should('contain', 'Updated Info');
  });

  it('should delete M-101 when clicking "Delete" in the dropdown', () => {
    cy.intercept('DELETE', '**/machines/101', { statusCode: 204 }).as('deleteMachine');

    cy.get('[data-cy="dropdown-trigger-101"]').click();
    cy.get('[data-cy="delete-button-101"]').click();
    cy.on('window:confirm', () => true);
    cy.wait('@deleteMachine');

    cy.contains('td', 'M-101').should('not.exist');
  });

  it('should navigate to machine details when clicking on a row (excluding action buttons)', () => {
    cy.contains('td', 'M-101')
      .parent('tr')
      .within(() => {
        cy.get('td').eq(1).click();
      });
    cy.url().should('include', '/machine/101');
  });
});
