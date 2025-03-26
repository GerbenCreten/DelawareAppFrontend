describe('Machine Details Page', () => {
  beforeEach(() => {
    // Mock API responses
    cy.login();
    cy.intercept('GET', '**/api/machines/1', {
      statusCode: 200,
      body: {
        id: 1,
        code: "MACH-001",
        status: "Running",
        productionStatus: "Healthy",
        productionInfo: "Jeff",
        siteId: 1,
        siteName: "Aalst Factory",
        location: {
          building: "A",
          floor: "1",
          room: "101",
          spot: "A1"
        },
        technician: {
          id: 6,
          firstname: "User6",
          lastname: "Lastname6",
          email: "user6@example.com"
        },
        startedAt: "2025-03-25T17:39:26.621Z",
        uptime: "00:15:37",
        startedBy: {
          id: 3,
          firstname: "Hase",
          lastname: "Johnson",
          email: "hase@gmail.com"
        },
        daysSinceLastMaintenance: 26,
        lastService: {
          id: 3,
          date: "2025-02-28T23:00:00.000Z",
          startTime: "09:00",
          endTime: "11:00",
          reason: "Regular Maintenance",
          comments: "All systems checked and operational",
          reportFile: null
        }
      }
    }).as('getMachineDetails');

    cy.visit('/machine/1');
    // Wait for the API request to complete
    cy.wait('@getMachineDetails');
  });

  it('should display machine information', () => {
    // Basic machine info
    cy.get('[data-cy="machineCode"]').should('contain', 'MACH-001');
    cy.get('[data-cy="siteName"]').should('contain', 'Aalst Factory');
    cy.get('[data-cy="status"]').should('contain', 'Running');
    cy.get('[data-cy="productionStatus"]').should('contain', 'Healthy');
    cy.get('[data-cy="productionInfo"]').should('contain', 'Jeff');
    
    // Location info
    cy.get('[data-cy="location"]').should('contain', 'A 1-101 (A1)');
  });

  it('should display technician and operator information', () => {
    cy.get('[data-cy="maintenanceTechnician"]').should('contain', 'User6 Lastname6');
    cy.get('[data-cy="uptime"]').should('contain', '00:15:37');
  });

  it('should display maintenance information', () => {
    cy.get('[data-cy="daysSinceLastMaintenance"]').should('contain', '26 days');
    cy.get('[data-cy="lastMaintenance"]').should('contain', '2/28/2025');
  });

  it('should allow navigation to new maintenance form', () => {
    cy.get('[data-cy="newMaintenanceButton"]').click();
    cy.url().should('include', '/maintenance/new');
  });
});
