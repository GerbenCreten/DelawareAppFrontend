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
    
    cy.intercept('GET', 'http://localhost:9000/api/kpi/bestSites', {
      body: {
        "Aalst Factory": { "siteId": 1, "todayProduction": 6981, "percentageChange": 1 },
        "Ghent Production": { "siteId": 2, "todayProduction": 1074, "percentageChange": 1 },
        "Xander's Hub": { "siteId": 4, "todayProduction": 1033, "percentageChange": 5 },
        "Brussels Plant": { "siteId": 3, "todayProduction": 1010, "percentageChange": -3 }
      }
    });
    cy.intercept('GET', 'http://localhost:9000/api/kpi/bestMachines?siteId=1&scrapOrUnits=false', {
      body: {
        "MACH-048": { "machineId": 48, "todayProduction": 298, "percentageChange": 73, "siteId": 1 },
        "MACH-035": { "machineId": 35, "todayProduction": 295, "percentageChange": 117, "siteId": 1 },
        "MACH-001": { "machineId": 1, "todayProduction": 290, "percentageChange": 15, "siteId": 1 },
        "MACH-011": { "machineId": 11, "todayProduction": 282, "percentageChange": 9, "siteId": 1 }
      }
    });
    cy.intercept('GET', 'http://localhost:9000/api/kpi/bestMachinesByUptime?siteId=1&downtime=true', {
      body: {
        "MACH-013": { "machineId": 13, "todayUptime": 6100, "percentageChange": 404, "siteId": 1 },
        "MACH-032": { "machineId": 32, "todayUptime": 5954, "percentageChange": 100, "siteId": 1 },
        "MACH-036": { "machineId": 36, "todayUptime": 5949, "percentageChange": 12, "siteId": 1 },
        "MACH-021": { "machineId": 21, "todayUptime": 5370, "percentageChange": 44, "siteId": 1 }
      }
    });

    cy.intercept('GET', 'http://localhost:9000/api/kpi/bestMachinesByUptime?siteId=1&downtime=false', {
      body: {
        "MACH-031": { "machineId": 31, "todayUptime": 86095, "percentageChange": 5, "siteId": 1 },
        "MACH-035": { "machineId": 35, "todayUptime": 85969, "percentageChange": 4, "siteId": 1 },
        "MACH-049": { "machineId": 49, "todayUptime": 85902, "percentageChange": 6, "siteId": 1 },
        "MACH-053": { "machineId": 53, "todayUptime": 85900, "percentageChange": 2, "siteId": 1 }
      }
    });
    // Verify we're on the KPI page by checking the header
    cy.get('[data-cy="kpi-main-title"]').should('be.visible')
      .and('contain', 'KPI Dashboard');
  });

  it('should have a KPI Dashboard header', () => {
    cy.get('[data-cy="kpi-main-description"]').should('be.visible')
      .and('contain', 'Daily production metrics across all manufacturing plants');
  });

  it('should have all sections collapsed by default', () => {
    cy.intercept('GET', 'http://localhost:9000/api/kpi/sites', {
      body: {
        "Aalst Factory": [
          { "date": "2025-03-19T00:00:00.000Z", "unitsProduced": 7540, "siteId": 1 },
          { "date": "2025-03-20T00:00:00.000Z", "unitsProduced": 6648, "siteId": 1 },
          { "date": "2025-03-21T00:00:00.000Z", "unitsProduced": 7561, "siteId": 1 },
          { "date": "2025-03-22T00:00:00.000Z", "unitsProduced": 6924, "siteId": 1 },
          { "date": "2025-03-23T00:00:00.000Z", "unitsProduced": 6896, "siteId": 1 },
          { "date": "2025-03-24T00:00:00.000Z", "unitsProduced": 6916, "siteId": 1 },
          { "date": "2025-03-25T00:00:00.000Z", "unitsProduced": 6981, "siteId": 1 }
        ],
        "Ghent Production": [
          { "date": "2025-03-19T00:00:00.000Z", "unitsProduced": 1274, "siteId": 2 },
          { "date": "2025-03-20T00:00:00.000Z", "unitsProduced": 1215, "siteId": 2 },
          { "date": "2025-03-21T00:00:00.000Z", "unitsProduced": 1185, "siteId": 2 },
          { "date": "2025-03-22T00:00:00.000Z", "unitsProduced": 1234, "siteId": 2 },
          { "date": "2025-03-23T00:00:00.000Z", "unitsProduced": 1101, "siteId": 2 },
          { "date": "2025-03-24T00:00:00.000Z", "unitsProduced": 1065, "siteId": 2 },
          { "date": "2025-03-25T00:00:00.000Z", "unitsProduced": 1074, "siteId": 2 }
        ],
        "Brussels Plant": [
          { "date": "2025-03-19T00:00:00.000Z", "unitsProduced": 842, "siteId": 3 },
          { "date": "2025-03-20T00:00:00.000Z", "unitsProduced": 1061, "siteId": 3 },
          { "date": "2025-03-21T00:00:00.000Z", "unitsProduced": 1143, "siteId": 3 },
          { "date": "2025-03-22T00:00:00.000Z", "unitsProduced": 875, "siteId": 3 },
          { "date": "2025-03-23T00:00:00.000Z", "unitsProduced": 1108, "siteId": 3 },
          { "date": "2025-03-24T00:00:00.000Z", "unitsProduced": 1038, "siteId": 3 },
          { "date": "2025-03-25T00:00:00.000Z", "unitsProduced": 1010, "siteId": 3 }
        ],
        "Xander's Hub": [
          { "date": "2025-03-19T00:00:00.000Z", "unitsProduced": 918, "siteId": 4 },
          { "date": "2025-03-20T00:00:00.000Z", "unitsProduced": 1281, "siteId": 4 },
          { "date": "2025-03-21T00:00:00.000Z", "unitsProduced": 1052, "siteId": 4 },
          { "date": "2025-03-22T00:00:00.000Z", "unitsProduced": 895, "siteId": 4 },
          { "date": "2025-03-23T00:00:00.000Z", "unitsProduced": 856, "siteId": 4 },
          { "date": "2025-03-24T00:00:00.000Z", "unitsProduced": 983, "siteId": 4 },
          { "date": "2025-03-25T00:00:00.000Z", "unitsProduced": 1033, "siteId": 4 }
        ]
      }
    });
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
    
    cy.get('[data-cy="section-site-production"]').click();
    cy.get('[data-cy="site-production-cards"]').should('be.visible');
    
    cy.get('[data-cy="section-site-production"]').click();
    cy.get('[data-cy="site-production-cards"]').should('not.exist');
  });
  it('should expand and collapse the Machine Production section', () => {
    cy.get('[data-cy="section-machine-production"]').should('be.visible');
    cy.get('[data-cy="machine-production-cards"]').should('not.exist');
    
    cy.get('[data-cy="section-machine-production"]').click();
    cy.get('[data-cy="machine-production-cards"]').should('be.visible');
    
    cy.get('[data-cy="section-machine-production"]').click();
    cy.get('[data-cy="machine-production-cards"]').should('not.exist');
  });

  it('should expand and collapse the Machine Uptime section', () => {
    cy.get('[data-cy="section-machine-uptime"]').should('be.visible');
    cy.get('[data-cy="machine-uptime-cards"]').should('not.exist');
    
    cy.get('[data-cy="section-machine-uptime"]').click();
    cy.get('[data-cy="machine-uptime-cards"]').should('be.visible');
    
    cy.get('[data-cy="section-machine-uptime"]').click();
    cy.get('[data-cy="machine-uptime-cards"]').should('not.exist');
  });

  it('should expand and collapse the Machine Downtime section', () => {
    cy.get('[data-cy="section-machine-downtime"]').should('be.visible');
    cy.get('[data-cy="machine-downtime-cards"]').should('not.exist');
    
    cy.get('[data-cy="section-machine-downtime"]').click();
    cy.get('[data-cy="machine-downtime-cards"]').should('be.visible');
    
    cy.get('[data-cy="section-machine-downtime"]').click();
    cy.get('[data-cy="machine-downtime-cards"]').should('not.exist');
  });

  it('should expand and collapse the Machine Scrap section', () => {
    cy.get('[data-cy="section-machine-scrap"]').should('be.visible');
    cy.get('[data-cy="machine-scrap-cards"]').should('not.exist');
    
    cy.get('[data-cy="section-machine-scrap"]').click();
    cy.get('[data-cy="machine-scrap-cards"]').should('be.visible');
    
    cy.get('[data-cy="section-machine-scrap"]').click();
    cy.get('[data-cy="machine-scrap-cards"]').should('not.exist');
  });

});