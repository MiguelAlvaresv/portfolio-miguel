<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Projeto

A fonte de produto, UX e técnica é `docs/SPEC-MASTER-PORTFOLIO-MIGUEL.md`. Leia a seção 0 antes de implementar. Não copie a spec para este arquivo.

- Fase vigente: 06, fundação. Não avance de fase sem o gate correspondente aprovado.
- npm e Node 24. Não troque o gerenciador de pacotes.
- Site público em `src/app/(public)` e painel em `src/app/(admin)/admin`. Temas persistentes e independentes. Motion e GSAP ficam fora do painel.
- Regras de negócio ficam em serviços de módulo, não em `src/app`. Ainda não há módulos de domínio.
- Cache Components permanece desligado até a invalidação de publicação estar definida.
- Sem segredos reais, sem provisionar serviço pago e sem alterar a configuração global da máquina.
