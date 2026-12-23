# CypressCurso

![Testes Cypress](https://github.com/Higormu2/CypressCurso/actions/workflows/cypress.yml/badge.svg)

Testes automatizados end-to-end (E2E) com **Cypress**, executados automaticamente em **CI com GitHub Actions** a cada push e pull request na branch `main`.

O objetivo do projeto é praticar automação de testes web e todo o ciclo de integração contínua: subir a aplicação, rodar os testes, proteger credenciais e guardar evidências quando algo falha.

## Tecnologias

- [Cypress](https://www.cypress.io/) 14
- Node.js 22
- GitHub Actions
- JavaScript

## Estrutura do repositório

```
CypressCurso/
├── .github/workflows/
│   └── cypress.yml        # pipeline de CI
└── webdojo/
    ├── api/               # reservado para a API (ainda vazio)
    ├── docker-compose.yaml
    └── web/               # aplicação e testes
        ├── cypress/
        │   ├── e2e/       # testes (login.cy.js, consultancy.cy.js)
        │   └── support/   # comandos personalizados
        ├── cypress.config.js
        └── package.json
```

## O que é testado

| Arquivo | Cenários |
|---|---|
| `login.cy.js` | Login com sucesso, senha inválida e e-mail inválido |
| `consultancy.cy.js` | Solicitação de consultoria individual |

Os testes usam comandos personalizados do Cypress (`Cypress.Commands.add`) para evitar repetição, como o `submitLoginForm`, que recebe e-mail e senha como parâmetros.

## Como rodar localmente

**Pré-requisitos:** Node.js 22 e Git.

```bash
# 1. Clonar o repositório
git clone https://github.com/Higormu2/CypressCurso.git
cd CypressCurso/webdojo/web

# 2. Instalar as dependências
npm install

# 3. Subir a aplicação (porta 3000)
npm run dev
```

Em **outro terminal**, também em `webdojo/web`:

```bash
# Abrir o Cypress com interface
npx cypress open

# ou rodar tudo no terminal
npx cypress run
```

### Credenciais de teste

Login e senha **não ficam escritos no código**. Os testes leem os valores com `Cypress.env('LOGIN')` e `Cypress.env('SENHA')`.

Na sua máquina, crie o arquivo `webdojo/web/cypress.env.json` (ele já está no `.gitignore` e não vai para o GitHub):

```json
{
  "LOGIN": "seu-email-de-teste",
  "SENHA": "sua-senha-de-teste"
}
```

## Como funciona o CI

O workflow em `.github/workflows/cypress.yml` roda em todo push e pull request na `main`, e também pode ser disparado manualmente na aba **Actions**.

1. Baixa o projeto e instala o Node 22
2. Sobe o site em segundo plano e espera ele responder, com tentativas e logs visíveis
3. Roda os testes com a action oficial `cypress-io/github-action`
4. Se algum teste falhar, anexa os **screenshots** à execução (guardados por 1 dia)

As credenciais vêm do cofre de **GitHub Secrets** (`LOGINWEBDOJO` e `SENHADOWEBDOJO`) e são entregues ao Cypress como variáveis de ambiente com o prefixo `CYPRESS_`.

## Aprendizados

Alguns pontos que este projeto me ensinou:

- Um pipeline verde não prova que os testes rodaram: vale conferir o log e o tempo de execução
- Esperar a aplicação ficar no ar evita falsos negativos por timing
- O lockfile (`package-lock.json`) precisa estar no repositório para o CI instalar as mesmas versões do ambiente local
- Segredos ficam no cofre, nunca no código, e o valor é guardado exatamente como digitado (sem aspas ou espaços extras)
- Evidências de falha (screenshots) transformam um erro vermelho em algo investigável

## Créditos

O aplicativo **WebDojo** é material do curso de Cypress que estou fazendo, e os direitos pertencem aos seus autores. Este repositório é de estudo, com foco nos testes e na automação do pipeline.

---

Feito por [Higormu2](https://github.com/Higormu2)
