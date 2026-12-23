describe('template spec',()=>{

    it('Login com sucesso',()=>{
        cy.start()
        cy.submitLoginForm(Cypress.env('LOGIN'), Cypress.env('SENHA'))

        cy.get('[data-cy="user-name"]')
            .should('be.visible')
            .and('have.text','Fernando Papito')
    })

    it('Não deve logar com senha invalida', ()=>{
        cy.start()
        cy.submitLoginForm(Cypress.env('LOGIN'),'katana321')

        cy.contains('Acesso negado! Tente novamente.')
        .should('be.visible')

    })

        it('Não deve logar com email invalida', ()=>{
        cy.start()
        cy.submitLoginForm('404@webdojo.com',Cypress.env('SENHA'))

        cy.contains('Acesso negado! Tente novamente.')
        .should('be.visible')

    })
})
