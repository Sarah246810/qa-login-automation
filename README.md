# Projeto de Automação de Testes - Cypress + Cucumber

## 📋 Sobre o projeto

Este projeto foi desenvolvido com o objetivo de demonstrar conhecimentos em automação de testes E2E utilizando Cypress, Cucumber e Page Object Model.

Foi utilizada como aplicação de testes o site:

https://the-internet.herokuapp.com/login

---

## 🛠 Tecnologias utilizadas

- JavaScript
- Cypress
- Cucumber
- Gherkin
- Page Object Model (POM)

---

## 📁 Estrutura do projeto

```text
cypress/
│
├── e2e/
│   └── features/
│       └── login.feature
│
├── fixtures/
│   └── usuarios.json
│
├── pages/
│   └── LoginPage.js
│
└── support/
    └── step_definitions/
        └── login.steps.js
```

---

## ✅ Cenários automatizados

- Login com sucesso
- Login com senha inválida

---

## ▶ Como executar

Instalar as dependências

```bash
npm install
```

Abrir o Cypress

```bash
npx cypress open
```

Executar em modo Headless

```bash
npx cypress run
```

---

## 👩‍💻 Autora

Sarah Dourado