Cypress.Commands.add('login', (username, password) => {

    cy.get('#login2')
        .click()

    cy.get('#logInModal')
        .should('be.visible')

    cy.get('#loginusername')
        .should('be.visible')
        .clear()
        .type(username)

    cy.get('#loginpassword')
        .should('be.visible')
        .clear()
        .type(password)

    cy.get('#logInModal')
        .contains('button', 'Log in')
        .click()

    cy.contains(`Welcome ${username}`, { timeout: 10000 })
        .should('be.visible')
})


// REGISTER
Cypress.Commands.add('register', (username, password) => {

    cy.get('#signin2')
        .click()


    cy.get('#signInModal')
        .should('have.class', 'show')

    cy.get('#sign-username', { timeout: 10000 })
        .should('be.visible')
        .clear()
        .type(username)

    cy.get('#sign-password')
        .should('be.visible')
        .clear()
        .type(password)

    cy.contains('#signInModal button', 'Sign up')
        .click()
})

// ADD PRODUCT TO CART
Cypress.Commands.add('addProductToCart', (productName) => {

    cy.contains(productName, { timeout: 10000 })
        .should('be.visible')
        .click()

    cy.contains('Add to cart')
        .should('be.visible')
        .click()
})


// ASSERT ALERT
Cypress.Commands.add('assertAlert', (expectedMessage) => {

    cy.on('window:alert', (alertText) => {

        expect(alertText).to.contains(expectedMessage)
    })
})


// LOGOUT
Cypress.Commands.add('logout', () => {

    cy.contains('Log out')
        .should('be.visible')
        .click()

    cy.contains('Log in')
        .should('be.visible')
})


// GO TO CART
Cypress.Commands.add('goToCart', () => {

    cy.contains('Cart')
        .should('be.visible')
        .click()

    cy.url()
        .should('include', 'cart.html')
})


// PLACE ORDER
Cypress.Commands.add(
    'placeOrder',
    (name, country, city, card, month, year) => {

        cy.contains('Place Order')
            .should('be.visible')
            .click()

        cy.get('#name')
            .should('be.visible')
            .type(name)

        cy.get('#country').type(country)
        cy.get('#city').type(city)
        cy.get('#card').type(card)
        cy.get('#month').type(month)
        cy.get('#year').type(year)

        cy.contains('button', 'Purchase')
            .click()
    }
)


// GENERATE RANDOM USER
Cypress.Commands.add('generateUser', () => {

    const username = `user_${Date.now()}`
    return cy.wrap(username)
})


export {}