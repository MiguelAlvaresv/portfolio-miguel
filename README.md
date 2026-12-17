# Portfólio Miguel Alvares

Fundação da aplicação (Fase 06). A especificação vigente está em `docs/SPEC-MASTER-PORTFOLIO-MIGUEL.md`.

## Ambiente

- Node.js 24, definido em `.tool-versions` para o asdf deste projeto. A versão global da máquina permanece como está.
- npm, com `package-lock.json` versionado.
- PostgreSQL local pelo Docker Compose. A senha do arquivo é só de desenvolvimento.

```bash
cp .env.example .env.local
npm run db:up
npm run db:ping
npm run dev
```

A aplicação sobe em `http://localhost:3000`. A base do painel fica em `/admin` e guarda o tema separado do site público.

## Verificação

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

O schema das 20 tabelas, a autenticação e os serviços de produção pertencem às fases seguintes.
