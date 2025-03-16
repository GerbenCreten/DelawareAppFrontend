describe.only('Machine Details Page', () => {
  beforeEach(() => {
    cy.login();
    cy.visit('/machine/MCH001');
    cy.intercept(
      'GET',
      'http://localhost:9000/api/machines/1',
      {

               id: 1, code: "MACH-001", status: "Running", productionStatus: "Healthy", productionInfo: "Manufacturing Parts", siteName: "Aalst Factory",
                location: {
                building: "A",
                floor: "1",
                room: "101",
                spot: "A1"
            },
            technician: {
                firstname: "Hase",
                lastname: "van Berkel"
            }, 
            uptime: "00:00:00",
            daysSinceLastMaintenance: 0,
            nextMaintenance: "2021-04-08",
            lastMaintenance: "2021-04-07",
       
      }
  );
  });

  it.only('should display machine information', () => {
    cy.get('[data-cy="siteName"]').should('have.text', 'Aalst Factory');
    cy.get('[data-cy="machineCode"]').should('have.text', 'MACH-001');
    cy.get('[data-cy="location"]').should('have.text', 'A 1-101 (A1)');
    cy.get('[data-cy="productionInfo"]').should('have.text', 'Manufacturing Parts');
    cy.get('[data-cy="status"]').should('have.text', 'Running');
    cy.get('[data-cy="productionStatus"]').should('have.text', 'Healthy');
    cy.get('[data-cy="uptime"]').should('have.text', '00:00:00');

  });

  it.only('should display maintenance information', () => {
    cy.get('[data-cy="daysSinceLastMaintenance"]').should('have.text', '0');
    cy.get('[data-cy="nextMaintenance"]').should('have.text', '2021-04-08');
    cy.get('[data-cy="lastMaintenance"]').should('have.text', '2021-04-07');
  });

  it('should navigate back to machine list', () => {
    cy.contains('Back to Machine List').click();
    cy.url().should('include', '/machinelist');
  });

  // it('should navigate to next maintenance report page', () => {
  //   cy.get('[name="Next Maintenance"]').next().click();
  //   cy.url().should('include', '/maintenance/1234');
  // });

  // it('should navigate to last maintenance report page', () => {
  //   cy.get('[name="Last Maintenance"]').next().click();
  //   cy.url().should('include', '/maintenance/5678');
  // });

  // it('should navigate to next maintenance report page by clicking on date', () => {
  //   cy.get('[name="Next Maintenance"]').next().find('span').click();
  //   cy.url().should('include', '/maintenance/1234');
  // });

  // it('should navigate to last maintenance report page by clicking on date', () => {
  //   cy.get('[name="Last Maintenance"]').next().find('span').click();
  //   cy.url().should('include', '/maintenance/5678');
  // });
});
