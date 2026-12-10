describe('template spec',()=>{

    it('Login com sucesso',()=>{
        cy.viewport(1440,1080)
        cy.visit('http://localhost:3000')

        cy.get('#email').type('papito@webdojo.com')
        cy.get('#password').type('katana123')
        cy.contains('Entrar').click()
    })
})
