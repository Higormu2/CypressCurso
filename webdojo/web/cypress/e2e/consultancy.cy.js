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
    //have.text, have.value e etc depende onde ta o atributo que você quer validar 
            .type('higordamascenostella@yahoo.com.br')
            .should('be.visible')
            .and('have.value','higordamascenostella@yahoo.com.br')

        cy.get('input[placeholder="(00) 00000-0000"]')
            .type('11977531730')
            .should('be.visible')
            .and('have.value','(11) 97753-1730')
    })

})