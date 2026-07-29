Feature: Login

Scenario: Login com sucesso

Given que acesso a página de login
When informo o usuário "tomsmith"
And informo a senha "SuperSecretPassword!"
And clico no botão Entrar
Then o login deve ser realizado

Scenario: Login com senha inválida

Given que acesso a página de login
When informo o usuário "tomsmith"
And informo a senha "senhaErrada"
And clico no botão Entrar
Then deve ser exibida uma mensagem de erro