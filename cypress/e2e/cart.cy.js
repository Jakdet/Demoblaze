describe('Purchase Product Tests - Demoblaze', () => {

    beforeEach(() => {

        cy.visit('https://www.demoblaze.com')

    })

    it('should purchase Samsung galaxy s6 successfully', () => {

        cy.generateUser().then((username) => {

            const password = 'Test123!'

            cy.on('window:alert', (text) => {

                expect(text).to.contains('Sign up successful.')

            })

            cy.register(username, password)

            cy.reload()


            cy.login(username, password)

            cy.contains(`Welcome ${username}`, {
                timeout: 10000
            }).should('be.visible')


            cy.contains('Samsung galaxy s6')
                .should('be.visible')
                .click()

            cy.on('window:alert', (text) => {

                expect(text).to.contains('Product added')
            })

            cy.contains('Add to cart')
                .should('be.visible')
                .click()

            cy.contains('Cart')
                .should('be.visible')
                .click()

            cy.contains('Samsung galaxy s6')
                .should('be.visible')


            cy.contains('Place Order')
                .should('be.visible')
                .click()

            cy.get('#name')
                .should('be.visible')
                .type('Jan Kowalski')

            cy.get('#country').type('Poland')

            cy.get('#city').type('Warsaw')

            cy.get('#card').type('1234123412341234')

            cy.get('#month').type('12')

            cy.get('#year').type('2025')

            cy.contains('button', 'Purchase')
                .click()

            cy.contains('Thank you for your purchase!')
                .should('be.visible')

            cy.contains('OK')
                .click()

        })

    })

})