import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pages/LoginPage";

let usuarios;

Before(() => {
    cy.fixture("usuarios").then((dados) => {
        usuarios = dados;
    });
});

Given("que acesso a página de login", () => {
    LoginPage.acessarPagina();
});

When("informo o usuário válido", () => {
    LoginPage.preencherUsuario(usuarios.usuarioValido);
});

When("informo a senha válida", () => {
    LoginPage.preencherSenha(usuarios.senhaValida);
});

When("informo a senha inválida", () => {
    LoginPage.preencherSenha(usuarios.senhaInvalida);
});

When("clico no botão Entrar", () => {
    LoginPage.clicarEntrar();
});

Then("o login deve ser realizado", () => {
    LoginPage.validarLoginSucesso();
});

Then("deve ser exibida uma mensagem de erro", () => {
    LoginPage.validarMensagemSenhaInvalida();
});