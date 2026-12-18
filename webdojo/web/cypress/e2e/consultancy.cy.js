describe('Formulário de Consultoria', ()=>{

    beforeEach(()=>{
        cy.start()
        cy.submitLoginForm('papito@webdojo.com','katana123')
        cy.goTo('Formulários','Consultoria')
    })
    it('Deve solicitar consultoria individual', ()=>{

        cy.get('input[placeholder="Digite seu nome completo"]')
            .type('Higor Damasceno Stella')
            .should('be.visible')
        
        cy.get('input[placeholder="Digite seu email"')
            .should('have.attr','placeholder','Digite seu email')
            .type('higordamascenostella@yahoo.com.br')
            .should('be.visible')
            .and('have.value','higordamascenostella@yahoo.com.br')

    
    })

})