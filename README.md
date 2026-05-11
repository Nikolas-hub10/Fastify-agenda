# Agenda Fastify API

API de agenda de contatos construída com Node.js, Fastify, TypeScript e Prisma.

Diferente da arquitetura em camadas convencional, este projeto utiliza **organização por feature**: cada módulo (users, contacts) contém seus próprios types, repository, service e routes.

## Tecnologias

- **Fastify**: Framework web focado em performance
- **TypeScript**: Tipagem estática
- **Prisma**: ORM para acesso ao banco de dados
- **SQLite**: Banco de dados para desenvolvimento

## Estrutura do Projeto

```
src/
├── shared/
│   ├── database.ts       # Cliente Prisma
│   └── auth.hook.ts      # Hook de autenticação
├── users/
│   ├── user.types.ts     # Tipos e interfaces
│   ├── user.repository.ts
│   ├── user.service.ts   # Regras de negócio
│   └── user.routes.ts
├── contacts/
│   ├── contact.types.ts
│   ├── contact.repository.ts
│   ├── contact.service.ts
│   └── contact.routes.ts
└── server.ts
```

## Como executar

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```

## Branches

- **fastify-parte-01**: Criação da estrutura inicial do projeto
- **fastify-parte-02**: Criação da estrutura de usuários
- **fastify-parte-03**: Cadastro de contatos
- **fastify-parte-04**: Listagem e atualização de contatos
- **fastify-parte-05**: Exclusão de contatos

## Autenticação

Rotas protegidas requerem o header `email` com o e-mail do usuário cadastrado.

## Padrão para adicionar funcionalidades

1. Definir tipos no arquivo `*.types.ts` do módulo
2. Implementar acesso ao banco em `*.repository.ts`
3. Adicionar regra de negócio em `*.service.ts`
4. Registrar a rota em `*.routes.ts`
5. Exportar as rotas no `server.ts`
