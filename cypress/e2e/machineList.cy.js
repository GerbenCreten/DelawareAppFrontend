describe('MachineList Page', () => {
  beforeEach(() => {
    cy.login();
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
    cy.visit('/machinelist');
  });

  const calculateExpectedMachinesPerPage = () => {
    const rowHeight = 60;
    const headerHeight = 160;
    const availableHeight = Cypress.config('viewportHeight') - headerHeight;
    return Math.floor(availableHeight / rowHeight);
  };

  it('should display the correct number of pages and buttons', () => {
    cy.intercept('GET', 'http://localhost:9000/api/machines/search?siteId=1&page=1', {
      "items": [
        {
          "id": 1,
          "code": "MACH-001",
          "location": {
            "building": "A",
            "floor": "1",
            "room": "101",
            "spot": "A1",
            "place": "Aalst"
          },
          "status": "Running",
          "technician": {
            "id": 3,
            "firstname": "Hase",
            "lastname": "Johnson",
            "email": "hase@gmail.com"
          },
          "uptime": "00:03:07",
          "productionStatus": "Healthy"
        },
      ],
      "totalPages": 4
    })

    cy.get('[data-cy="prev-page-btn"]').should('be.disabled');
  });

  it('should filter machines based on search term', () => {
    cy.get('input[placeholder="Search machine..."]').type('Amsterdam');
    cy.get('tbody tr').should('have.length', 1);
    cy.get('tbody tr').first().contains('Amsterdam');
  });

  it('should sort machines by code', () => {
    cy.get('button').contains('Code').click();
    cy.get('tbody tr').first().contains('ACH004');
    cy.get('button').contains('Code').click();
    cy.get('tbody tr').first().contains('MCH015');
  });

  it('should add a new machine', () => {
    cy.get('button').contains('Add Machine').click({ force: true });
    cy.get('input[placeholder="Code (unique)"]').type('MCH016');
    cy.get('input[placeholder="Location"]').type('Brussels');
    cy.get('input[placeholder="Technician"]').type('New Technician');
    cy.get('button').contains(/^Add$/).click({ force: true });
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
