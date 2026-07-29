class LoginPage {

    elements = {
        usuario: "#username",
        senha: "#password",
        botaoEntrar: "button[type='submit']",
        mensagem: "#flash"
    }

    acessarPagina() {
        cy.visit("https://the-internet.herokuapp.com/login");
    }

    preencherUsuario(usuario) {
        cy.get(this.elements.usuario).type(usuario);
    }

    preencherSenha(senha) {
        cy.get(this.elements.senha).type(senha);
    }

    clicarEntrar() {
        cy.get(this.elements.botaoEntrar).click();
    }

    validarLoginSucesso() {
        cy.get(this.elements.mensagem)
            .should("contain", "You logged into a secure area!");
    }

    validarMensagemErro() {
        cy.get(this.elements.mensagem)
            .should("contain", "Your password is invalid!");
    }

}

export default new LoginPage();