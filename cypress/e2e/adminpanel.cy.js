describe.only('SelectSitePage', () => {
    beforeEach(() => {
        cy.loginAdmin()
        cy.visit('/adminpanel')
        cy.intercept(
            'POST',
            'http://localhost:9000/api/users/search',
            {
                items: [
                    { id: 1, name: "Gerben Smith", role: "Manager", status: true },
                    { id: 2, name: "Alice Coordin", role: "Responsible", status: true },
                    { id: 3, name: "REE Johnson", role: "Technician", status: true },
                    { id: 4, name: "Admin User", role: "Admin", status: true },
                    { id: 5, name: "User5 Lastname5", role: "Responsible", status: false },
                    { id: 6, name: "User6 Lastname6", role: "Technician", status: true },
                    { id: 7, name: "User7 Lastname7", role: "Admin", status: true },
                    { id: 8, name: "User8 Lastname8", role: "Manager", status: false },
                    { id: 9, name: "User9 Lastname9", role: "Responsible", status: true },
                    { id: 10, name: "User10 Lastname10", role: "Technician", status: true }
                ],
            }
        ).as('users');
        // Wait for initial load
        cy.get('[data-cy="user-card"]').should('be.visible')
    })
    
    it('should display the user cards', () => {
        cy.get('[data-cy="user-card"]').should('have.length', 10)
    })
    
    it('should display the user cards with the correct data', () => {
        cy.get('[data-cy="user-name-1"]').should('have.text', 'Gerben Smith')
        cy.get('[data-cy="user-name-2"]').should('have.text', 'Alice Coordin')
        cy.get('[data-cy="user-name-3"]').should('have.text', 'REE Johnson')
        cy.get('[data-cy="user-name-4"]').should('have.text', 'Admin User')
        cy.get('[data-cy="user-name-5"]').should('have.text', 'User5 Lastname5')

        cy.get('[data-cy="user-role-1"]').should('have.text', 'Manager')
        cy.get('[data-cy="user-role-2"]').should('have.text', 'Responsible')
        cy.get('[data-cy="user-role-3"]').should('have.text', 'Technician')
        cy.get('[data-cy="user-role-4"]').should('have.text', 'Admin')
        cy.get('[data-cy="user-role-5"]').should('have.text', 'Responsible')
    })

    it('should display the AddUser form and allow a new user to be added', () => {
        // Click the "Add User" button to open the AddUser form
        cy.get('[data-cy="add-machine-button"]').click()

        // Fill out the form inputs (using the id selectors from AddUser.jsx)
        cy.get('#name').type("Doe")
        cy.get('#firstName').type("John")
        cy.get('#birthDate').type("1990-01-01")
        cy.get('#country').type("USA")
        cy.get('#place').type("New York")
        cy.get('#street').type("Main Street")
        cy.get('#number').type("123")
        cy.get('#postcode').type("10001")
        cy.get('#email').type("john@example.com")
        cy.get('#gsm').type("123456789")
        cy.get('#password').type("password")

        // Select Role and Status from dropdowns
        cy.get('#role').select("Technician")
        cy.get('#status').select("Active")

        // Intercept the POST request to save the new user
        cy.intercept('POST', '**/users', (req) => {
            // Optionally verify the request body fields
            expect(req.body).to.have.property("firstname", "John")
            expect(req.body).to.have.property("lastname", "Doe")
            expect(req.body).to.have.property("birthDate", "1990-01-01")
            expect(req.body).to.have.property("country", "USA")
            expect(req.body).to.have.property("place", "New York")
            expect(req.body).to.have.property("street", "Main Street")
            expect(req.body).to.have.property("number", "123")
            expect(req.body).to.have.property("postcode", "10001")
            expect(req.body).to.have.property("email", "john@example.com")
            expect(req.body).to.have.property("gsm", "123456789")
            expect(req.body).to.have.property("roleid")
            expect(req.body).to.have.property("status", true)
            req.reply({
                statusCode: 200,
                body: { id: 11 },
            })
        }).as('saveUser')

        // Click the Save button
        cy.contains('button', 'Save').click()

        // Wait for the POST call and verify success toast
        cy.wait('@saveUser')
        cy.contains('User has been saved!').should('be.visible')
    })

    it('should edit an existing user', () => {
    // Intercept the GET call to fetch the user data when editing
    cy.intercept('GET', 'http://localhost:9000/api/users/1', {
        id: 1,
        firstname: "Gerben",
        lastname: "Smith",
        dateOfBirth: "1980-01-01T00:00:00.000Z",
        country: "Belgium",
        place: "Antwerp",
        street: "Main Street",
        number: "10",
        postcode: "2000",
        email: "gerben@example.com",
        phone: "1234567890",
        roleId: 1,
        status: true,
    }).as('getUser');

    // Intercept the PUT request for updating the user
    cy.intercept('PUT', 'http://localhost:9000/api/users/1', (req) => {
        // Verify that the first name is updated
        expect(req.body).to.have.property("firstname", "UpdatedFirstName");
        req.reply({
            statusCode: 200,
            body: {},
        });
    }).as('updateUser');

    // Click the edit button for the first user card
    cy.get('[data-cy="user-card"]').first().within(() => {
        cy.get('button').click();
    });

    // Wait for the GET user request to finish so that the form is populated
    cy.wait('@getUser');

    // Clear and update the first name field in the edit form
    cy.get('#firstName').clear().type("UpdatedFirstName");

    // Click the Update button to submit the form
    cy.contains('button', 'Update').click();

    // Wait for the update call and verify the success toast message
    cy.wait('@updateUser');
    cy.contains('User has been updated!').should('be.visible');
    })
})