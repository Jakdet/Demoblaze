describe('Login Tests - Demoblaze', () => {

    beforeEach(() => {

        cy.visit('https://www.demoblaze.com')

    })

    it('should login successfully', () => {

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

        })

    })

})