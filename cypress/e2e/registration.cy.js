describe('Registration Tests - Demoblaze', () => {

    beforeEach(() => {

        cy.visit('https://www.demoblaze.com')

    })

    it('should register new user successfully', () => {

        cy.generateUser().then((username) => {

            const password = 'Test123!'

            // sprawdzenie komunikatu
            cy.on('window:alert', (text) => {

                expect(text).to.contains('Sign up successful.')

            })

            // wykonanie rejestracji
            cy.register(username, password)

        })

    })

})