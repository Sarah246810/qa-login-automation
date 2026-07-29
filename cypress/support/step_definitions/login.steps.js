import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pages/LoginPage";

Given("que acesso a página de login", () => {

    LoginPage.acessarPagina();

});

When("informo o usuário {string}", (usuario) => {

    LoginPage.preencherUsuario(usuario);

});

When("informo a senha {string}", (senha) => {

    LoginPage.preencherSenha(senha);

});

When("clico no botão Entrar", () => {

    LoginPage.clicarEntrar();

});

Then("o login deve ser realizado", () => {

    LoginPage.validarLoginSucesso();

});

Then("deve ser exibida uma mensagem de erro", () => {

    LoginPage.validarMensagemErro();

});