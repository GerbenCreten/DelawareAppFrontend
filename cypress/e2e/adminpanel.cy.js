describe.only('SelectSitePage', () => {
    beforeEach(() => {
        cy.loginAdmin()
        cy.visit('/adminpanel')
        cy.intercept(
            'GET',
            'http://localhost:9000/api/users/pages/1',
            {
                items: [
                    { id: 1, name: "Gerben Smith", role: "Manager", status: true },
                    { id: 2, name: "Alice Coordin", role: "Responsible", status: true },
                    { id: 3, name: "Hase Johnson", role: "Technician", status: true },
                    { id: 4, name: "Admin User", role: "Admin", status: true },
                    { id: 5, name: "User5 Lastname5", role: "Responsible", status: false },
                    { id: 6, name: "User6 Lastname6", role: "Technician", status: true },
                    { id: 7, name: "User7 Lastname7", role: "Admin", status: true },
                    { id: 8, name: "User8 Lastname8", role: "Manager", status: false },
                    { id: 9, name: "User9 Lastname9", role: "Responsible", status: true },
                    { id: 10, name: "User10 Lastname10", role: "Technician", status: true }
                ],
            }
        );
        // Wait for initial load
        cy.get('[data-cy="user-card"]').should('be.visible')
    })
    
    it('should display the user cards', () => {
        cy.get('[data-cy="user-card"]').should('have.length', 10)
    })
    it('should display the user cards with the correct data', () => {
        cy.get('[data-cy="user-name-1"]').should('have.text', 'Gerben Smith')
        cy.get('[data-cy="user-name-2"]').should('have.text', 'Alice Coordin')
        cy.get('[data-cy="user-name-3"]').should('have.text', 'Hase Johnson')
        cy.get('[data-cy="user-name-4"]').should('have.text', 'Admin User')
        cy.get('[data-cy="user-name-5"]').should('have.text', 'User5 Lastname5')

        cy.get('[data-cy="user-role-1"]').should('have.text', 'Manager')
        cy.get('[data-cy="user-role-2"]').should('have.text', 'Responsible')
        cy.get('[data-cy="user-role-3"]').should('have.text', 'Technician')
        cy.get('[data-cy="user-role-4"]').should('have.text', 'Admin')
        cy.get('[data-cy="user-role-5"]').should('have.text', 'Responsible')
    })
})