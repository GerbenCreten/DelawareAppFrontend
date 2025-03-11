describe('SelectSitePage', () => {
  beforeEach(() => {
    cy.login()
    cy.visit('/selectsite')
    // Wait for initial load
    cy.get('[data-cy="sites-table"]').should('be.visible')
  })

  const calculateExpectedMachinesPerPage = () => {
    const rowHeight = 60;
    const headerHeight = 160;
    const availableHeight = Cypress.config('viewportHeight') - headerHeight;
    return Math.floor(availableHeight / rowHeight);
  };

  describe('Initial Rendering', () => {
    const expectedMachinesPerPage = calculateExpectedMachinesPerPage();
    it('should render the site list container', () => {
      cy.get('[data-cy="sites-table"]').should('be.visible')
    })

    it('should display five sites per page', () => {
      cy.get('[data-cy^="site-row-"]').should('have.length', expectedMachinesPerPage)
    })
  })

  describe('Search Functionality', () => {
    it('should filter sites based on search input', () => {
      cy.get('[data-cy="search-input"]').type('B1')
      cy.wait(500) // Wait for search to complete
      cy.get('[data-cy="site-row-B1"]').should('have.length', 1)
      cy.get('[data-cy="site-name-B1"]').should('contain', 'B1')
    })

    it('should show no results for invalid search', () => {
      cy.get('[data-cy="search-input"]').type('InvalidSite')
      cy.wait(500)
      cy.get('[data-cy^="site-row-"]').should('not.exist')
    })
  })

  describe('Sorting Functionality', () => {
    it('should sort sites by name', () => {
      // First click should sort ascending
      cy.get('[data-cy="sort-namesite"]').click()
      cy.wait(500)
      cy.get('[data-cy^="site-row-"]').first()
        .find('[data-cy^="site-name-"]')
        .should('contain', 'A4')
      
      // Second click should sort descending
      cy.get('[data-cy="sort-namesite"]').click()
      cy.wait(500)
      cy.get('[data-cy^="site-row-"]').first()
        .find('[data-cy^="site-name-"]')
        .should('contain', 'B17')
    })
  })

  describe('Pagination', () => {
    it('should navigate through pages', () => {
      cy.get('button').contains('Next').click()
      cy.contains('Page 2').should('exist')
      cy.get('button').contains('Previous').click()
      cy.contains('Page 1').should('exist')
    })

    it('should disable pagination buttons appropriately', () => {
      cy.get('button').contains('Previous').should('be.disabled')
      cy.get('button').contains('Next').click().click()
      cy.contains('Page 3').should('exist')
      cy.get('button').contains('Next').should('be.disabled')
    })
  })

  describe('Site Selection', () => {
    it('should select individual sites', () => {
      cy.get('[data-cy="site-checkbox-B1"]').click()
      cy.get('[data-cy="delete-selected-button"]').should('contain', '(1)')
    })

    it('should select all sites on current page', () => {
      cy.get('[data-cy="select-all-checkbox"]').click()
      cy.get('[data-cy^="site-checkbox-"]').should('have.attr', 'data-state', 'checked')
    })
  })

  describe('Add Site Functionality', () => {

    it('should add a site and verify through search', () => {
      const uniqueSiteName = `TestSite${Date.now()}`
      
      // Add new site
      cy.get('[data-cy="add-site-button"]').click()
      cy.get('[data-cy="add-site-name-input"]').type(uniqueSiteName)
      cy.get('[data-cy="add-site-location-input"]').type('TestLocation')
      cy.get('[data-cy="add-site-supervisor-input"]').type('TestSupervisor')
      cy.get('[data-cy="add-site-machinecount-input"]').type('123')
      cy.get('[data-cy="confirm-add-site"]').click()
      cy.wait(1000)

      // Search for the new site
      cy.get('[data-cy="search-input"]')
        .clear()
        .type(uniqueSiteName)
      cy.wait(500)

      // Verify search results
      // cy.get('[data-cy="sites-table"]')
      //   .find('tr')
      //   .should('have.length', 1)
      //   .within(() => {
      //     cy.contains(uniqueSiteName)
      //     cy.contains('TestLocation')
      //     cy.contains('TestSupervisor')
      //     cy.contains('123')
      //   })

      cy.contains(uniqueSiteName)
      cy.contains('TestLocation')
      cy.contains('TestSupervisor')
      cy.contains('123')
    })
  })

  describe('Edit Site Functionality', () => {
    it('should edit an existing site', () => {
      // Find and click the first 3-dot menu button
      cy.get('[data-cy="3dotmenu"]')
        .first()
        .click({ force: true })
      
      // Click edit button in dropdown
      cy.get('[data-cy="edit-site-button"]')
        .click()
      
      // Edit location and machine count
      cy.get('[data-cy="edit-site-location-input"]')
        .clear()
        .type('EditedLocation')
      
      // Save the changes
      cy.get('[data-cy="save-changes-button"]')
        .click()
      
      // Wait for the update
      cy.wait(500)
      
      // Verify the changes are saved
      cy.get('[data-cy="site-location"]')
        .first()
        .should('contain', 'EditedLocation')
    })

  })

  describe('Delete Functionality', () => {
    it('should delete selected sites', () => {
      cy.get('[data-cy="site-checkbox-B1"]').click()
      cy.get('[data-cy="delete-selected-button"]').click()
      cy.on('window:confirm', () => true)
      cy.get('[data-cy="site-row-B1"]').should('not.exist')
    })

    it('should cancel deletion when confirmed', () => {
      cy.get('[data-cy="site-checkbox-B1"]').click()
      cy.get('[data-cy="delete-selected-button"]').click()
      cy.on('window:confirm', () => false)
      cy.get('[data-cy="site-row-B1"]').should('exist')
    })
  })

  describe('Navigation', () => {
    it('should navigate to admin panel when clicking admin button', () => {
      // Find and click the first 3-dot menu button
      cy.get('[data-cy="3dotmenu"]')
        .first()
        .click({ force: true })
      
      // Click edit button in dropdown
      cy.contains('Admin Dashboard')
        .click()
      cy.url().should('include', '/adminpanel');
    });
  });

});