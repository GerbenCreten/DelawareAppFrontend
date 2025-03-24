/// <reference types="cypress" />

describe('Select Site Page', () => {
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
      },
      {
        id: 3,
        name: "Brussels Plant",
        location: "Brussels",
        addressId: 3,
        coordinator: 2,
        responsible: "Alice Coordin",
        machineCount: 5
      },
      {
        id: 4,
        name: "Xander's Hub",
        location: "Ghent",
        addressId: 2,
        coordinator: 25,
        responsible: "Xander Lauwens",
        machineCount: 5
      }
    ]
  };

  const responsibleUsersResponse = {
    items: [
      {
        id: 2,
        firstname: "Alice",
        lastname: "Coordin",
        email: "alice@gmail.com"
      },
      {
        id: 5,
        firstname: "User5",
        lastname: "Lastname5",
        email: "user5@example.com"
      },
      {
        id: 9,
        firstname: "User9",
        lastname: "Lastname9",
        email: "user9@example.com"
      },
      {
        id: 13,
        firstname: "User13",
        lastname: "Lastname13",
        email: "user13@example.com"
      },
      {
        id: 17,
        firstname: "User17",
        lastname: "Lastname17",
        email: "user17@example.com"
      },
      {
        id: 21,
        firstname: "User21",
        lastname: "Lastname21",
        email: "user21@example.com"
      },
      {
        id: 25,
        firstname: "Xander",
        lastname: "Lauwens",
        email: "xander@gmail.com"
      }
    ]
  };

  const locationsResponse = {
    items: [
      { id: 1, place: "Aalst" },
      { id: 2, place: "Ghent" },
      { id: 3, place: "Brussels" }
    ]
  };

  beforeEach(() => {
    cy.login();

    cy.intercept('GET', '/api/sites', { body: sitesResponse }).as('getSites');
    cy.intercept('GET', '/api/users/responsible', {
      body: responsibleUsersResponse
    }).as('getResponsibleUsers');
    cy.intercept('GET', '/api/sites/locations', {
      body: locationsResponse
    }).as('getLocations');

    cy.visit('/selectsite');
    cy.wait('@getSites');
  });

  it('should display the sites table and search input', () => {
    cy.get('[data-cy="select-site-container"]').should('be.visible');
    cy.get('[data-cy="search-input"]').should('be.visible');
    cy.get('[data-cy="sites-table"]').should('be.visible');

    sitesResponse.items.forEach(site => {
      cy.get(`[data-cy="site-name-${site.id}"]`).should('contain', site.name);
    });
  });

  it('should filter sites based on search input', () => {
    cy.get('[data-cy="search-input"]').type('Aalst Factory');
    cy.get('[data-cy="site-name-1"]').should('be.visible');
    cy.get('[data-cy="site-name-2"]').should('not.exist');
    cy.get('[data-cy="site-name-3"]').should('not.exist');
    cy.get('[data-cy="site-name-4"]').should('not.exist');
  });

  it('should sort sites by name (first click ascending, second click descending)', () => {
    cy.get('[data-cy="sort-name"]').click();
    cy.get('[data-cy="sites-table"] tbody tr')
      .first()
      .within(() => {
        cy.get('[data-cy^="site-name-"]').should('contain', 'Aalst Factory');
      });

    cy.get('[data-cy="sort-name"]').click();
    cy.get('[data-cy="sites-table"] tbody tr')
      .first()
      .within(() => {
        cy.get('[data-cy^="site-name-"]').should('contain', "Xander's Hub");
      });
  });

  it('should open the add site modal when clicking "Add Site"', () => {
    cy.get('[data-cy="add-site-button"]').click();
    cy.get('[data-cy="add-site-modal"]').should('be.visible');
    cy.get('[data-cy="add-site-name-input"]').should('be.visible');
    cy.get('[data-cy="add-site-location-dropdown"]').should('be.visible');
    cy.get('[data-cy="add-site-responsible-dropdown"]').should('be.visible');
  });

  it('should open the edit site modal when clicking "Edit" in the dropdown', () => {
    cy.get('[data-cy="site-row-1"]').within(() => {
      cy.get('[data-cy="3dotmenu"]').parent('button').click();
    });
    cy.get('[data-cy="edit-site-button"]').click();
    cy.get('[data-cy="edit-site-modal"]').should('be.visible');
    cy.get('[data-cy="edit-site-name-input"]').should('have.value', 'Aalst Factory');
  });

  it('should navigate to /home when clicking on a site row (excluding buttons)', () => {
    cy.get('[data-cy="site-row-1"]').click({ force: true });
    cy.url().should('include', '/home');
  });

  it('should select and delete sites', () => {
    cy.get('[data-cy="select-all-checkbox"]').click();
    cy.get('[data-cy="delete-selected-button"]').should('contain', 'Delete Selected (4)');
    cy.on('window:confirm', () => true);

    sitesResponse.items.forEach(site => {
      cy.intercept('DELETE', `/api/sites/${site.id}`, { statusCode: 204 }).as(`deleteSite${site.id}`);
    });

    cy.get('[data-cy="delete-selected-button"]').click();
    sitesResponse.items.forEach(site => {
      cy.get(`[data-cy="site-row-${site.id}"]`).should('not.exist');
    });
  });

  it('should create a new site and see it in the table', () => {
    const updatedSites = structuredClone(sitesResponse);
    const newSite = {
      id: 999, // Arbitrary new ID
      name: "New Cypress Site",
      location: "Ghent",
      addressId: 2,
      coordinator: 25,
      responsible: "Xander Lauwens",
      machineCount: 0
    };
    updatedSites.items.push(newSite);


    cy.intercept('POST', '/api/sites', (req) => {
      req.reply({
        statusCode: 201,
        body: { ...newSite }, 
      });
    }).as('createSite');

    cy.intercept('GET', '/api/sites', { body: updatedSites }).as('getSitesAfterCreate');

    cy.get('[data-cy="add-site-button"]').click();

    cy.get('[data-cy="add-site-name-input"]').type('New Cypress Site');
    cy.get('[data-cy="add-site-location-dropdown"]').select('2'); 
    cy.get('[data-cy="add-site-responsible-dropdown"]').select('25'); 

    cy.get('[data-cy="confirm-add-site"]').click();

    cy.wait('@createSite');

    cy.wait('@getSitesAfterCreate');

    cy.get('[data-cy="sites-table"]').contains('New Cypress Site').should('exist');
  });


  it('should edit an existing site and see the updated name in the table', () => {
    const updatedSite = {
      id: 1,
      name: "Aalst Factory - Edited",
      location: "Aalst",
      addressId: 1,
      coordinator: 2,
      responsible: "Alice Coordin",
      machineCount: 37
    };

    cy.intercept('PUT', '/api/sites/1', (req) => {
      req.reply({
        statusCode: 200,
        body: updatedSite, 
      });
    }).as('updateSite');

    cy.get('[data-cy="site-row-1"]').within(() => {
      cy.get('[data-cy="3dotmenu"]').parent('button').click();
    });
    cy.get('[data-cy="edit-site-button"]').click();

    cy.get('[data-cy="edit-site-modal"]').should('be.visible');

    cy.get('[data-cy="edit-site-name-input"]')
      .clear()
      .type('Aalst Factory - Edited');


    cy.get('[data-cy="save-changes-button"]').click();

    cy.wait('@updateSite');

    cy.get(`[data-cy="site-name-1"]`).should('contain', 'Aalst Factory - Edited');
  });
});
