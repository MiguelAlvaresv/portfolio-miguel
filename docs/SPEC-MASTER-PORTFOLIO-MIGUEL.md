# SPEC MASTER — Portfólio Miguel Alvares

**Versão:** 1.0  
**Data:** 17/12/2026  
**Responsável pelo produto:** Miguel Alvares Vitorino  
**Idioma:** português brasileiro (pt-BR)  
**Status:** consolidação documental para iniciar a Fase 06 — Fundação do projeto. Fase 05 integralmente aprovada. A aplicação e a infraestrutura de produção ainda não foram implementadas.

> Este arquivo é a referência central para o agente de desenvolvimento. Contém integralmente os quatro documentos de planejamento aprovados/consolidados, com navegação e regras de precedência. Não se trata de um novo planejamento, nem de autorização para ampliar o MVP.

## 0. Guia de execução para o agente

### 0.1 Como ler

- Ler esta seção primeiro e, em seguida, as quatro partes completas. Consultar as seções originais e os IDs RF/RN ao implementar cada módulo. As numerações internas foram preservadas; uma referência a “seção 12” de uma SPEC significa a seção 12 da Parte correspondente, não uma seção global.
- As Partes I–IV preservam o conteúdo dos documentos originais, inclusive decisões históricas e pendências de suas respectivas datas. Seus cabeçalhos de status e “próximo passo” são registros históricos. A próxima etapa efetiva agora é a Fase 06, conforme Parte IV, seção 9.
- Este arquivo substitui a necessidade de fornecer as quatro SPECs separadamente ao agente, não apaga os originais nem altera decisões de produto. Evitar manter cinco fontes editáveis concorrentes: durante a execução, registrar mudanças aprovadas neste arquivo central, com histórico de decisão. Os quatro originais permanecem para rastreabilidade.
- As referências externas de pranchas artísticas são opcionais para consulta visual; não funcionam como código/arte final. Este arquivo possui todo o conteúdo textual das quatro SPECs, mas não incorpora binários de imagens, fotografias, logotipo final nem ativos ainda inexistentes.

### 0.2 Índice principal

1. [Guia de execução e precedência](#0-guia-de-execução-para-o-agente) — escopo, instruções, divergências resolvidas e início.
2. [Parte I — Identidade visual](#parte-1-identidade-visual) — conceito Precision in Motion, paletas, tipografia, tokens, gráfico, motion e painel.
3. [Parte II — Especificação funcional](#parte-2-especificacao-funcional) — RF, RN-001–RN-084, escopo, rotas, aceite e regras de publicação.
4. [Parte III — UX/UI e prototipação](#parte-3-ux-ui) — decisões por tela, navegação, componentes, wireframes, acessibilidade e conflitos resolvidos.
5. [Parte IV — Especificação técnica](#parte-4-especificacao-tecnica) — stack, arquitetura, 20 tabelas, segurança, roadmap, testes e gates.

### 0.3 Precedência e decisões vigentes — ler antes de implementar

Não interpretar versões históricas como novas opções nem usar a data de um resumo técnico para reverter uma decisão explicitamente aprovada em UX/UI. RF e RN governam comportamento e integridade, o manual rege a identidade onde não revisada, UX/UI rege as decisões posteriores de interface enumeradas na sua seção 12, e a SPEC técnica rege a implementação. Somente uma aprovação explícita de Miguel altera requisitos. Onde uma divergência não estiver resolvida, registrar e pedir decisão antes de implementar a parte afetada.

| Tópico | Decisão vigente / referência |
|---|---|
| Logotipo | Monograma MA (A sobre M) + nome bicolor, M/Miguel neutros e A/Alvares azuis. A desce até encaixar no M no site público; marca estática no admin e movimento reduzido. Favicon estático bicolor. A revisão da Parte III §2.2 e §12 substitui a assinatura somente textual/monocromática da Parte I. Geometria final e exportação ainda a produzir. |
| Tecnologias | Não criar seção independente de stack na Home; tecnologias apenas em projetos e cases. A distribuição histórica de motion da Parte I não cria uma nova seção. |
| Foto | Na Home, foto somente em Sobre mim, nunca na Hero. O card de autor de artigo pode utilizar a mesma foto de perfil conforme Parte III. A frase “Foto exclusivamente no Sobre mim” da Parte IV §4.3 deve ser lida no contexto da Home; não proíbe a exceção aprovada do blog. |
| Tema | Primeira visita segue preferência do sistema em cada ambiente; seletor oferece apenas claro/escuro; escolha persistente independente, sem flash. Direção artística escura permanece referência, não imposição de tema inicial. |
| Home e header | Slideshow cinematográfico de um projeto por vez, autoplay com pausa/controles; mobile descrição acima da imagem. Cards de artigos 3/2/1 colunas conforme viewport. Header flutuante: marca, Projetos, Blog, tema e Contato; links válidos e comportamento acessível. |
| Leitura e case | Progresso circular flutuante; sumário responsivo; galeria imagem principal + miniaturas, lightbox acessível; três projetos relacionados quando elegíveis. |
| Admin | Marca estática, tecnologias como submenu de Projetos, categorias/tags em Blog, Assuntos independente. Mídias em lista padrão, grid opcional. Feedback exclusivamente inline (sem toasts), sucesso temporário perto do campo, falha/conflito persistentes; pulso funcional discreto no skeleton e estático com movimento reduzido. |
| Stack e árvore | Next.js 16, React 19, TS strict, Node 24, npm, Tailwind 4, shadcn/ui, Base UI, Motion + GSAP + CSS + SVG. Estrutura modular da Parte IV §3.2 prevalece como organização técnica; candidatos antigos (Lenis, Three.js/R3F, WebGL) não fazem parte da stack aprovada. Sem WebGL. Tokens continuam os da Parte I/III. |
| Publicação e dados | Máximo de rascunho e versão publicada por identidade, 20 tabelas lógicas, publicação explícita, revisão concorrente, dados públicos separados, acesso admin validado no servidor, mídia R2 privada, HTTP 301 para slugs antigos publicados; não simplificar em detrimento de RN. |
| Etapas e prototipação | O planejamento 05 está concluído; não reabrir Fases 03–05. A Parte III documenta wireframes conceituais e informa que um protótipo navegável de alta fidelidade e validações reais ainda estão pendentes. Materializar/revisar composições críticas na Fase 07 antes das integrações definitivas, sem bloquear a fundação (06) nem declarar um protótipo já entregue. |

A tabela harmoniza o que já consta da Parte III §12 e da Parte IV; não acrescenta funcionalidades. Valores identificados como referência, sugestões ou pendências nos documentos não viram requisitos congelados por estarem nesta consolidação.

### 0.4 Resumo executivo e limites

- **Produto:** portfólio pessoal profissional, animado e objetivo, site público e CMS exclusivo de Miguel. pt-BR com preparação para internacionalização.
- **Site:** Home com Hero, Sobre mim, projetos destacados em slideshow, últimos artigos, contato e footer; blog/listagem, artigo individual, case opcional e contato. Sem histórico de experiência profissional ou listagem independente /projetos.
- **CMS:** dashboard, Home, projetos/cases/tecnologias, blog/categorias/tags, mídias, mensagens/assuntos e configurações. Nenhuma animação decorativa no admin. Sem login próprio, usuários, sessões, RBAC, cadastro, recuperação ou autenticação pública.
- **Dados:** PostgreSQL local em Docker e Neon em produção, Drizzle/Kit; 20 tabelas propostas. Conteúdo publicado independente do rascunho; arquivos R2 privados; Markdown; Resend após persistir contato; rate limiting PostgreSQL.
- **Infra:** Cloudflare Access Google + JWT server-side, Vercel Hobby somente se elegível, GitHub Actions e deploy automatizado. Monólito modular; não introduzir Redis, microsserviços, backend separado, CMS genérico nem novos serviços sem justificativa.
- **Qualidade:** WCAG 2.2 AA como meta, responsividade, movimento reduzido, Biome, TS strict, Vitest, RTL, Playwright, axe-core, métricas de performance verificáveis. Sem números/claims fictícios.
- **Sem expansão de MVP:** experiência profissional, analytics, PWA, comentários, agendamento, multiusuário, histórico completo, lixeira/restauração, editor de layouts ou CSS/animação editáveis, busca global.
- **Privacidade:** não expor credenciais, dados de mensagens, rascunhos, previews, uploads privados ou detalhes confidenciais de projetos. Não incluir dados pessoais ou segredos reais nos seeds ou logs.

### 0.5 Instrução inicial — Fase 06

**Sua primeira tarefa é iniciar somente a fundação.** Não construir módulos de domínio, migrations finais da Fase 08, provisionar infraestrutura de produção, publicar site nem avançar para a Fase 07 sem gate.

1. Inspecionar o estado real do repositório, branch, arquivos, Node/npm e instruções já existentes. Se não existir repositório, confirmar local/nome e inicialização a partir do escopo solicitado; não apagar trabalho presente.
2. Seguir a Parte IV §5, Fase 06, etapas 6.1–6.9: Next.js/React/TS strict, npm/Node 24, Biome, estrutura modular, instruções de agente, Tailwind/shadcn/Base UI, tokens e fontes, temas independentes, base motion, PostgreSQL local Compose, testes/CI inicial.
3. Criar `AGENTS.md` e `CLAUDE.md` com instruções operacionais e referência ao caminho desta SPEC no repositório. Recomenda-se guardar a SPEC em `docs/SPEC-MASTER-PORTFOLIO-MIGUEL.md`; caminho é convenção sugerida, ajustar ao repositório. Não duplicar conteúdo da SPEC dentro dos arquivos de instrução.
4. Antes de instalar dependências, verificar compatibilidade real e documentação oficial das versões escolhidas; nunca adicionar ferramentas alternativas sem necessidade. Usar npm e versionar package-lock.
5. Implementar em passos revisáveis. Sem credenciais reais em arquivos, sem modificar configuração global do computador, sem provisionar serviço pago por conta própria.
6. Validar o Gate 06 conforme Parte IV: app local porta 3000, lint, typecheck e build, base do design system e temas, PostgreSQL local disponível e CI inicial. Testar comportamentos relevantes, sem baterias de testes vazias.
7. Reportar arquivos, verificações executadas, resultados reais, problemas, decisões não previstas e pendências. Se não puder executar teste, dizer por quê. Aguardar aprovação para avançar de fase.

O responsável decide mudanças de escopo, custo, segredos e deploy de produção. Não pedir autorização por cada arquivo/função; perguntar apenas quando houver decisão relevante ou bloqueio.

### 0.6 Pendências que não podem ser tratadas como já executadas

- Identidade final exportada (monograma/favicon), arte e conteúdo real de Miguel; pranchas apenas conceituais.
- Prototipação de alta fidelidade e testes empíricos de UX/UI, movimento, contraste e dispositivos; validar na construção visual.
- Schema Drizzle executável, migrations, constraints completas, contratos API, limites e detalhes de cache/cron/backup; implementar nas fases indicadas.
- Provisionamento de serviços, política de previews, credenciais, domínio, elegibilidade Hobby e deploy.
- Testes, métricas de qualidade e segurança ainda não executados contra uma aplicação real.

### 0.7 Referências artísticas opcionais

- [Identidade visual de Miguel Alvares.png](https://chatgpt.com/library?file_id=libfile_0c5897327f548191954a7a7431ddda14&account_id=personal)
- [Elementos gráficos: precisão em movimento.png](https://chatgpt.com/library?file_id=libfile_458da942f8a881919b2b8cff6371490e&account_id=personal)

As pranchas são complementares e podem refletir versões antigas. Em divergência, usar as decisões textuais vigentes deste guia e das Partes I–IV. Não copiar screenshots de terceiros ou inventar projetos.

### 0.8 Proveniência dos documentos

A consolidação incorpora os documentos abaixo na íntegra, com ajuste exclusivamente de nível de títulos Markdown para organização interna. Textos, tabelas, diagramas, IDs, valores, código de exemplo e seções históricas são preservados. Os hashes foram calculados sobre os arquivos originais lidos, antes da mudança de hierarquia.

| Parte | Arquivo original | Bytes | SHA-256 |
|---|---|---:|---|
| Parte I | [MANUAL-IDENTIDADE-VISUAL-MIGUEL-ALVARES.md](https://chatgpt.com/library?file_id=libfile_c5649eefe46c81918800cb599112814d&account_id=personal) | 11774 | `faeda6ef737c88d2124e0a0bb19d5a54fcbd64b4d823bcbee1d2b635e36ae052` |
| Parte II | [SPEC-FUNCIONAL-PORTFOLIO-MIGUEL.md](https://chatgpt.com/library?file_id=libfile_12938c84b3648191899f4a7ff78aa2a7&account_id=personal) | 41840 | `75f6ddfc3ca917c515cd541755a8a1d0addecb6e7f2012a4ce1b3085b82696af` |
| Parte III | [SPEC-UX-UI-PORTFOLIO-MIGUEL.md](https://chatgpt.com/library?file_id=libfile_8689914ec264819183bebfd102e0c92c&account_id=personal) | 41668 | `bc6af5d056234fcb46bff193e10f2e19c36cedcbd00e0237c4033080412c0a4c` |
| Parte IV | [SPEC-TECNICA-PORTFOLIO-MIGUEL.md](https://chatgpt.com/library?file_id=libfile_d7e3958813948191a39895d52d0ff7bf&account_id=personal) | 43718 | `8617e9da4ade1dd45fb2102b59947b7eed2c87e3beac41b83ba19a413dc3bce3` |

---

<a id="parte-1-identidade-visual"></a>

## Parte I — Identidade visual

> Fonte incorporada: `MANUAL-IDENTIDADE-VISUAL-MIGUEL-ALVARES.md`. Status e referências temporais abaixo pertencem ao documento de origem. Aplicar o guia de precedência da seção 0.

### Manual de identidade visual — Miguel Alvares

**Projeto:** Portfólio pessoal de Miguel Alvares  
**Versão:** 1.0 — direção visual aprovada  
**Data:** 16/12/2026  
**Finalidade:** referência de design e implementação para o site público, blog e painel administrativo.

#### 1. Conceito e posicionamento

**Precision in Motion** é o conceito criativo da identidade: precisão da engenharia de software combinada à fluidez do design digital.

- Marca pessoal: Miguel Alvares, desenvolvedor Full-Stack.
- Estética: minimalismo premium com influência tecnológica.
- Personalidade: profissional, objetiva, autêntica, criativa e tecnicamente competente.
- Composição: hierarquia tipográfica expressiva, espaços generosos, grids e geometria.
- O movimento é um atributo central do site público, não apenas uma decoração.
- O conceito criativo não é um slogan obrigatório no conteúdo público.
- Evitar estética hacker/gamer, neon excessivo, excesso de partículas e referências visuais genéricas à programação.

#### 2. Logotipo e favicon

##### Logotipo

O logotipo consiste exclusivamente no nome **Miguel Alvares**, em Space Grotesk, peso inicial 600 e espaçamento entre letras levemente reduzido. Não incluir ponto final, slogan, ícone, monograma ou outros símbolos junto ao nome.

| Versão | Cor |
|---|---|
| Escura (sobre fundo claro) | #18181B |
| Clara (sobre fundo escuro) | #F4F4F5 |

##### Favicon

Monograma geométrico simples **A sobreposto ao M**, bicolor, com fundo escuro.

- Fundo: #09090B.
- M: #F4F4F5.
- A: #3B82F6.
- Reservar o monograma a aplicações compactas, não substituir a assinatura tipográfica no cabeçalho.
- A geometria final dos traços precisa ser refinada para leitura em 16 × 16 px.
- Entregar SVG e ICO na implementação; validar também versões rasterizadas em 16, 32 e 48 px. Exportar outras dimensões apenas quando necessárias.
- Nenhum arquivo final de favicon foi produzido neste documento.

#### 3. Paleta — Graphite & Electric Blue

##### Tokens primitivos

| Escala | Electric Blue | Graphite |
|---:|---|---|
| 50 | #EFF6FF | #FAFAFA |
| 100 | #DBEAFE | #F4F4F5 |
| 200 | #BFDBFE | #E4E4E7 |
| 300 | #93C5FD | #D4D4D8 |
| 400 | #60A5FA | #A1A1AA |
| 500 | #3B82F6 | #71717A |
| 600 | #2563EB | #52525B |
| 700 | #1D4ED8 | #3F3F46 |
| 800 | #1E40AF | #27272A |
| 900 | #1E3A8A | #18181B |
| 950 | #172554 | #09090B |

##### Tokens semânticos

| Token | Dark | Light |
|---|---|---|
| background | #09090B | #FAFAFA |
| foreground | #F4F4F5 | #18181B |
| surface | #18181B | #FFFFFF |
| surface-elevated | #27272A | #F4F4F5 |
| muted | #27272A | #E4E4E7 |
| muted-foreground | #A1A1AA | #52525B |
| primary | #60A5FA | #1D4ED8 |
| primary-foreground | #09090B | #FFFFFF |
| accent-brand | #3B82F6 | #3B82F6 |
| border | #27272A | #E4E4E7 |
| input-border | #71717A | #71717A |
| ring | #60A5FA | #1D4ED8 |
| success | #4ADE80 | #15803D |
| warning | #FBBF24 | #A16207 |
| destructive | #F87171 | #B91C1C |

O destaque de marca não substitui automaticamente os tokens de texto ou ação. Verificar contraste nos estados reais; usar rótulos ou ícones para comunicar estados, nunca apenas cor. Adotar tema claro e escuro, com o escuro como direção artística principal, sem comprometer a funcionalidade do claro.

#### 4. Tipografia

| Token | Família | Uso |
|---|---|---|
| font-display | Space Grotesk | Logotipo e títulos expressivos |
| font-sans | Geist Sans | Interface, navegação, textos e artigos |
| font-mono | Geist Mono | Código, tecnologias e metadados |

| Token | Tamanho de referência | Peso |
|---|---|---:|
| display | 72–96 px | 600 |
| h1 | 48–64 px | 600 |
| h2 | 36–48 px | 600 |
| h3 | 24–32 px | 500 |
| h4 | 20–24 px | 500 |
| body-lg | 18 px | 400 |
| body | 16 px | 400 |
| body-sm | 14 px | 400 |
| caption | 12 px | 400 |

Pesos: font-regular 400; font-medium 500; font-semibold 600; font-bold 700. Títulos fluidos via clamp(), com limites móveis adequados. Preservar a hierarquia semântica HTML independentemente do tamanho visual.

#### 5. Espaçamento e layout

Escala de espaçamento: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 e 128 px. Convenção space-N, onde N é a quantidade de unidades de 4 px (ex.: space-6 = 24 px).

| Token | Valor |
|---|---:|
| container-content | 768 px |
| container-default | 1200 px |
| container-wide | 1440 px |
| grid-columns | 12 |
| grid-gap | 24 px |
| page-padding-mobile | 20 px |
| page-padding-tablet | 32 px |
| page-padding-desktop | 64 px |
| section-spacing-mobile | 64 px |
| section-spacing-desktop | 128 px |

Breakpoints de referência: sm 640, md 768, lg 1024, xl 1280, 2xl 1536 px. Os containers representam máximos, não larguras fixas; adaptar colunas e espaçamentos ao viewport.

##### Radius

| Token | Valor |
|---|---:|
| radius-none | 0 |
| radius-sm | 4 px |
| radius-md | 6 px |
| radius-lg | 8 px |
| radius-xl | 12 px |
| radius-2xl | 16 px |
| radius-full | 999 px |

##### Elevação e iconografia

- shadow-none: superfícies planas.
- shadow-sm: controles e elementos pequenos.
- shadow-md: menus e popovers.
- shadow-lg: modais e superfícies flutuantes.
- shadow-glow: iluminação decorativa exclusiva do site público.
- Valores numéricos das sombras serão definidos e testados na implementação; não foram aprovados previamente.
- Bordas simples de 1 px, iconografia Lucide linear e minimalista.
- Fotografia natural e profissional, sem filtros excessivos.

#### 6. Linguagem gráfica

Trajetória é a assinatura gráfica principal da marca. Os seis motivos aprovados compartilham precisão, geometria e ritmo.

| Elemento | Forma | Movimento | Implementação sugerida |
|---|---|---|---|
| Trajetória | Linhas curvas ou em perspectiva | Deformação por mouse, scroll e transições | SVG + GSAP |
| Campo modular | Grid fino e segmentos destacados | Iluminação progressiva de células/linhas | CSS + Motion |
| Interseção | Linhas cruzadas e pontos de conexão | Conexões e nós reativos | SVG + Motion |
| Pulso | Sequências de linhas com comprimento variável | Ritmo e ondas de intensidade | SVG + CSS |
| Moldura técnica | Contorno e marcações nos cantos | Desenho e expansão nas interações | CSS |
| Luz ambiente | Brilho azul difuso | Movimento controlado em resposta à interação | CSS radial-gradient |

| Graphic token | Dark | Light |
|---|---|---|
| graphic-line-width | 1 px | 1 px |
| graphic-grid-size | 40 px | 40 px |
| graphic-grid-opacity | 0.10 | 0.07 |
| graphic-line-opacity | 0.65 | 0.45 |
| graphic-glow-opacity | 0.18 | 0.08 |
| graphic-glow-blur | 80 px | 80 px |
| graphic-accent | #3B82F6 | #2563EB |

Usar as mesmas formas nos dois temas e adaptar opacidade, contraste e iluminação. Evitar todos os motivos competindo simultaneamente.

#### 7. Motion design

Três comportamentos: movimento ambiente contínuo, reativo à interação e narrativo vinculado ao scroll e navegação.

| Token de duração | Valor |
|---|---:|
| motion-instant | 0 ms |
| motion-fast | 150 ms |
| motion-normal | 250 ms |
| motion-slow | 450 ms |
| motion-reveal | 600 ms |
| motion-page | 900 ms |
| motion-cinematic | 1500 ms |

| Token | Curva |
|---|---|
| ease-linear | linear |
| ease-standard | cubic-bezier(0.4, 0, 0.2, 1) |
| ease-enter | cubic-bezier(0.16, 1, 0.3, 1) |
| ease-exit | cubic-bezier(0.4, 0, 1, 1) |
| ease-expressive | cubic-bezier(0.22, 1, 0.36, 1) |

| Token | Valor |
|---|---:|
| motion-stagger | 60 ms |
| motion-ambient | 12 s |
| motion-pulse | 3 s |
| motion-parallax | 0.15 |
| motion-cursor-strength | 24 px |
| motion-reveal-distance | 24 px |

São valores de referência; ajustar mediante testes sem descaracterizar a identidade.

##### Distribuição aprovada

| Área | Intensidade de referência | Aplicação |
|---|---:|---|
| Hero | 100% | Trajetória, luz, tipografia cinética e reação ao cursor |
| Sobre mim | 65% | Campo modular e revelações |
| Projetos selecionados | 95% | Molduras, transições, parallax controlado |
| Stack tecnológica | 85% | Interseções, conexões e pulsos |
| Últimos artigos | 50% | Revelações e microinterações |
| Página do blog | 30% | Discrição e foco na leitura |
| Contato | 65% | Trajetória e microinterações |
| Painel administrativo | 0% | Nenhum movimento decorativo |

As porcentagens representam intenção de intensidade, não métricas de execução.

#### 8. Painel administrativo

Compartilha cores semânticas, tipografia, identidade tipográfica e componentes essenciais. Priorizar produtividade, clareza e acessibilidade.

- Sem animações decorativas, hero animada, glow, parallax ou efeitos imersivos.
- Duração zero para transições decorativas.
- Manter feedbacks funcionais de foco, processamento, sucesso e erro.
- Preservar a separação dos módulos gráficos e bibliotecas de animação do site público.

#### 9. Fundação técnica

Implementar três níveis de tokens: primitivos, semânticos e específicos de componentes quando necessários. CSS Custom Properties como fonte central; Tailwind CSS consome os valores, sem duplicação. TypeScript para presets de movimento.

Estrutura proposta:

```text
src/
├── styles/
│   ├── globals.css
│   └── tokens/
│       ├── primitives.css
│       ├── semantic.css
│       ├── typography.css
│       ├── layout.css
│       ├── motion.css
│       └── graphics.css
├── components/
│   ├── ui/
│   └── graphics/
└── lib/
    └── motion/
        └── presets.ts
```

Tecnologias candidatas: Motion para microinterações e layout, GSAP/ScrollTrigger para sequências, CSS para efeitos leves. Lenis é opcional; Three.js/React Three Fiber apenas mediante necessidade demonstrada. Não introduzir WebGL para a família atual de elementos. A seleção final de bibliotecas e sua integração depende da implementação. Utilizar npm.

#### 10. Critérios de validação

- Layouts responsivos, com legibilidade e hierarquia em dispositivos móveis e desktop.
- Testar ambos os temas e estados interativos, inclusive foco por teclado, contraste de textos e componentes.
- Respeitar prefers-reduced-motion; oferecer comportamento estático ou reduzido para efeitos intensos e mecanismo de controle de movimento contínuo quando necessário.
- Não bloquear rolagem, navegação nem acesso a conteúdo por animações. Não depender de hover em dispositivos de toque.
- Carregar progressivamente efeitos pesados, evitar trabalho de renderização fora de tela e medir Core Web Vitals.
- Manter conteúdo indexável e acessível sem dependência das animações.
- Validar favicon em tamanhos reduzidos; validar consistência de todos os tokens.
- Verificar que as dependências de animação e os elementos decorativos não sejam carregados no painel administrativo.
- Não confundir os estudos conceituais com layouts definitivos, nem alterar a arquitetura de páginas já definida pelo projeto.

#### 11. Estado das decisões

**Aprovado:** direção visual, paletas, fontes, temas, formato e composição do logotipo, conceito bicolor do favicon, elementos gráficos animados, distribuição de movimento e design tokens.

**Pendente de execução/validação:** desenho e exportação final do favicon, desenvolvimento dos elementos gráficos, integração CSS/TS, escolha definitiva das bibliotecas, composição das páginas e testes de contraste, performance e acessibilidade.

As pranchas visuais já produzidas — “Identidade visual de Miguel Alvares.png” e “Elementos gráficos: precisão em movimento.png” — são referências artísticas complementares. Em caso de divergência entre os textos dos estudos e as decisões aprovadas, prevalece este manual.

---

<a id="parte-2-especificacao-funcional"></a>

## Parte II — Especificação funcional

> Fonte incorporada: `SPEC-FUNCIONAL-PORTFOLIO-MIGUEL.md`. Status e referências temporais abaixo pertencem ao documento de origem. Aplicar o guia de precedência da seção 0.

### SPEC funcional — Portfólio Miguel Alvares

**Versão:** 1.0 | **Data:** 16/12/2026 | **Fase:** 03 — Especificação funcional  
**Status:** decisões funcionais aprovadas; consolidação com esclarecimentos de implementação identificados na seção 12.  
**Responsável pelo produto:** Miguel Alvares Vitorino.

#### 1. Propósito e escopo

Portfólio pessoal profissional, objetivo e interativo, que demonstre competências de desenvolvimento full-stack e engenharia de software por meio de projetos, decisões técnicas, artigos e estudos de caso. Deve facilitar oportunidades profissionais, propostas, parcerias e networking.

O site público será vivo, animado e responsivo; o painel será um CMS especializado, objetivo e produtivo, sem animações decorativas. Atualizações editoriais não devem exigir alteração de código ou novo deploy.

Esta SPEC consolida as etapas 3.1 a 3.7. Não substitui o manual de identidade visual já aprovado nem determina bibliotecas, schema SQL, infraestrutura, algoritmos, contratos HTTP ou componentes finais. Essas decisões pertencem às próximas fases. O PostgreSQL é a base de persistência prevista; o acesso administrativo será exclusivo de Miguel por meio de controle de identidade no proxy, com autorização no servidor.

##### 1.1 Escopo do MVP

- Site público: Home, Sobre mim, projetos selecionados, últimos artigos, contato e footer; blog; leitura individual de artigos; página de contato; case studies opcionais por projeto.
- Painel: dashboard, gerenciamento da Home, projetos e cases, catálogo de tecnologias, blog, categorias, tags, mensagens, assuntos, mídias e configurações.
- Recursos comuns: temas claro e escuro independentes, responsividade, navegação, estados, acessibilidade, SEO e compartilhamento.
- Português brasileiro, com preparação arquitetural para tradução futura; sem conteúdo traduzido no MVP.

##### 1.2 Fora do MVP

Experiência profissional como seção ou módulo; listagem independente de projetos em /projetos; tecnologias isoladas na seção Sobre mim; comentários; publicação agendada; analytics público ou integrado ao dashboard; PWA, offline e push; CRM, cliente de e-mail próprio, multiusuário, cadastro, recuperação de senha, RBAC, gerenciador genérico de páginas, editor visual de layouts, CSS e animações editáveis, reordenação livre de seções, versionamento histórico completo, lixeira/restauração, documentos/vídeos e arquivos genéricos na biblioteca, editor exclusivo de cases, pesquisa global.

##### 1.3 Perfis

| Perfil | Permissões |
|---|---|
| Visitante | Navegar e ler conteúdos publicados, pesquisar no blog, alternar tema, compartilhar, enviar mensagem e acessar links públicos. |
| Administrador | Miguel, identidade autorizada; gerenciar conteúdo, mídia, mensagens e configurações, visualizar rascunhos e publicar. |

Não haverá autenticação própria para visitantes. Sessões próprias e tabelas de usuários/sessões não são necessárias se o provedor externo suprir integralmente identidade e sessão.

#### 2. Mapa funcional de rotas

| Rota | Finalidade |
|---|---|
| / | Home |
| /#sobre | Sobre mim |
| /#projetos | Projetos selecionados |
| /#artigos | Últimos artigos |
| /#contato | Chamada para contato |
| /blog | Listagem, filtros e busca |
| /blog/[slug] | Artigo |
| /projetos/[slug] | Case study, quando disponível |
| /contato | Formulário e canais de contato |
| /admin | Dashboard |
| /admin/home | Conteúdo e visibilidade da Home |
| /admin/projetos | Projetos e ordenação |
| /admin/projetos/novo | Novo projeto |
| /admin/projetos/[id] | Editar projeto e case study |
| /admin/blog | Artigos |
| /admin/blog/novo | Novo artigo |
| /admin/blog/[id] | Editar artigo |
| /admin/blog/categorias | Categorias |
| /admin/blog/tags | Tags |
| /admin/mensagens | Caixa de entrada |
| /admin/mensagens/[id] | Mensagem |
| /admin/midias | Biblioteca |
| /admin/configuracoes | Configurações gerais |

Catálogo de tecnologias e assuntos serão gerenciáveis pelo painel; sua rota ou aba específica será definida na arquitetura de navegação. Previews privados também terão fluxo protegido, sem fixar URL nesta fase. Âncoras acima são convenções propostas; manter links válidos quando seções forem ocultadas.

#### 3. Etapa 3.1 — Página principal (aprovada)

##### RF-HOME-01 — Header

Logotipo textual bicolor «Miguel Alvares», conforme manual visual; navegação entre seções e páginas, rota ativa, menu móvel, alternância claro/escuro. Header fixo com comportamento de ocultar ao descer e reaparecer ao subir, sem impedir acesso pelo teclado. Âncoras funcionam inclusive a partir de páginas internas; links de seção oculta não aparecem.

##### RF-HOME-02 — Hero

Nome, posicionamento profissional, headline, apresentação breve, CTA para projetos, CTA para contato e elemento gráfico animado conforme identidade. Animações de entrada, movimento suave contínuo, interação sutil com cursor e adaptação para mobile. Textos e CTAs editáveis pelo painel. Hero e header permanecem visíveis; CTA para projetos não deve apontar para seção indisponível.

##### RF-HOME-03 — Sobre mim

Foto profissional exclusivamente nesta seção, biografia breve, competências e áreas de atuação (sem listagem de stacks/tecnologias), links GitHub e LinkedIn. Editável e ocultável. Não incluir experiência profissional. Tecnologias serão demonstradas apenas nos seus projetos, inclusive nos respectivos cases.

##### RF-HOME-04 — Projetos selecionados

Card: nome, capa, resumo, tecnologias, links opcionais (demo e repositório) e acesso ao case study quando disponível. Exibir somente projetos publicados selecionados para destaque, por ordem manual e limite configurável no painel. Projetos privados aceitos sem links ou detalhes confidenciais. Microinterações e animações nos cards. Se não houver projetos elegíveis, não apresentar cards fictícios nem links quebrados.

##### RF-HOME-05 — Últimos artigos

Título, resumo, categoria, data de publicação, tempo estimado de leitura e capa quando disponível. Selecionar artigos publicados por data da primeira publicação, mais recentes primeiro; quantidade configurável e CTA para blog. Artigos sem capa têm layout adaptado.

##### RF-HOME-06 — Contato

Chamada de conversão, CTA para /contato, e-mail e LinkedIn. WhatsApp será também canal de contato disponível na página específica. Sem formulário duplicado na Home.

##### RF-HOME-07 — Footer

Logotipo textual, direitos autorais, navegação válida, redes sociais e ação voltar ao topo. Conteúdo institucional gerenciável.

##### RF-HOME-08 — Gerenciamento

Módulo próprio, edição de texto, imagens, CTAs, quantidade de projetos/artigos e visibilidade opcional; ordem do layout fixa. Header, hero e footer obrigatórios; Sobre mim, Projetos, Últimos artigos e Contato ocultáveis. Não permitir criação arbitrária de seções, edição de tokens ou reordenação visual. Alterações públicas somente após publicação explícita.

**Aceite:** edição de rascunho não altera a Home; publicar atualiza a página sem deploy; ocultar seção não deixa lacunas nem links inválidos; quantidade configurada limita apenas os conteúdos elegíveis; foto somente no Sobre mim; nenhuma lista de tecnologias fora dos projetos/cases.

#### 4. Etapa 3.2 — Blog (aprovada)

##### RF-BLOG-01 — Listagem

- Rota /blog, artigo principal em destaque selecionado manualmente e listagem dos artigos publicados.
- Busca por título e resumo; filtros por categoria e tags; ordenação por data de primeira publicação (mais recentes primeiro); paginação tradicional; filtros e página na URL, compartilháveis.
- Cards: título, resumo, categoria, data, tempo de leitura e capa opcional. Sem capa, layout específico sem imagem padrão fictícia.
- Estados de carregamento, erro e vazio. Um único artigo em destaque; se despublicado, não mostrar destaque inválido. Não duplicar o destaque na mesma apresentação inicial de lista.
- Não criar rotas próprias de categoria, tag ou autor no MVP.

##### RF-BLOG-02 — Leitura individual

Rota /blog/[slug], título, autor, data de publicação e atualização quando aplicável, tempo estimado, capa opcional e corpo Markdown. Sumário automático, âncoras de títulos, indicador de progresso de leitura, tabelas, imagens, listas, citações, syntax highlighting, botão de copiar código, compartilhamento e artigos relacionados automaticamente por categoria e tags (somente publicados, excluir o atual). Animações discretas de leitura; sem comentários.

##### RF-BLOG-03 — Conteúdo e publicação

Criar, editar, duplicar como rascunho, excluir definitivamente com confirmação, salvar automaticamente ao sair do campo e visualizar preview privado; editor Markdown com pré-visualização simultânea, inserção de mídia, contagem de palavras e cálculo de tempo. Publicação/despublicação manual, independente do autosave. Alterações de artigo publicado permanecem em rascunho até publicação explícita. Título, slug, resumo, categoria principal e conteúdo obrigatórios para publicar; capa e tags opcionais. Gerir categorias, tags, SEO, destaque e slug editável.

##### RF-BLOG-04 — RSS e SEO

RSS de artigos publicados, metadados individuais, canonical e imagem social padrão ou personalizada; exclusão de rascunhos de listagem, feed e sitemap. Alteração de slug publicado cria redirecionamento permanente. Data da primeira publicação preservada; atualização registrada à parte.

**Aceite:** filtros permanecem na URL; destaque manual só aparece publicado; edição não vaza antes de publicar; sem capa não há espaço reservado; related exclui artigo atual e rascunhos; feed atualiza após publicação/despublicação; Markdown é renderizado de forma segura.

#### 5. Etapa 3.3 — Contato (aprovada)

##### RF-CONT-01 — Página

Rota /contato; apresentação objetiva, e-mail profissional, LinkedIn e WhatsApp; localização profissional Franca–SP, se preenchida. Sem indicador de disponibilidade. Identidade animada, efeitos sutis e feedback acessível.

##### RF-CONT-02 — Formulário

| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| Nome | Texto | Sim | 2–100 caracteres |
| E-mail | E-mail | Sim | Formato válido, até 254 caracteres |
| Assunto | Seleção | Sim | Opção cadastrada e ativa |
| Mensagem | Texto longo | Sim | 10–3.000 caracteres |

Assuntos configuráveis; sugestões iniciais: oportunidade profissional, proposta de projeto, parcerias, networking, outros assuntos. Nenhum telefone, empresa, orçamento ou anexo no formulário.

##### RF-CONT-03 — Envio e proteção

Validar frontend e backend; antispam, rate limiting, limites de tamanho, prevenção de envios duplicados e renderização segura de texto. Persistir no PostgreSQL antes de notificar destinatário administrativo por e-mail. Confirmar sucesso na interface após persistência; não enviar confirmação automática ao visitante. Falha da notificação não deve apagar mensagem, gerar falso erro de persistência nem induzir reenvio. Apresentar feedback de processamento, validação e erro recuperável. Aviso de privacidade e uso dos dados; retenção manual com revisão periódica.

##### RF-CONT-04 — Caixa de entrada

Listagem, busca por nome/e-mail/conteúdo, filtros por assunto, status e data, paginação quando necessária, visualização detalhada, marcação lida/não lida, respondida manualmente, arquivar/desarquivar, excluir com confirmação e ações em lote. Resposta pelo cliente de e-mail externo com destinatário e assunto preenchidos; sem CRM ou cliente próprio. Arquivamento, leitura e resposta independentes; indicador de não lidas na sidebar. Preservar assunto histórico mesmo quando opção é renomeada/desativada.

**Aceite:** mensagem válida persiste uma vez; inválida não persiste; falha de e-mail não perde mensagem; não há exposição pública; resposta externa não marca automaticamente como respondida; arquivar não apaga os demais estados.

#### 6. Etapa 3.4 — Case studies (aprovada)

##### RF-CASE-01 — Disponibilidade e apresentação

Extensão opcional por projeto, sem módulo independente, no máximo um case por projeto. Rota /projetos/[slug]. Só disponível quando projeto e case estiverem publicados. Card permite demo/repositório quando disponíveis e link para case publicado. Não criar /projetos como página de listagem.

##### RF-CASE-02 — Estrutura flexível

Dados estruturados compartilhados com o projeto: nome, slug, resumo, capa, tecnologias, categoria, ano, papel desempenhado e links. Conteúdo Markdown com seções conforme necessidade: visão geral, atuação, contexto/desafio, solução, arquitetura, decisões/trade-offs, funcionalidades, galeria, resultados verificáveis, aprendizados e links. Respeitar confidencialidade; não inventar indicadores. Não exigir todas as seções em todos os cases.

##### RF-CASE-03 — Leitura

Sumário e âncoras, progresso de leitura, syntax highlighting, cópia de código, imagens e diagramas Mermaid, galeria em grid com lightbox acessível; compartilhamento, SEO, links externos e retorno à seção de projetos, além de projetos relacionados. Animações de entrada e transições sem comprometer leitura. Mermaid e Markdown tratados como conteúdo não confiável, sem execução de código arbitrário.

##### RF-CASE-04 — Edição

Reutilizar editor Markdown do blog e biblioteca de imagens. Publicação, despublicação e rascunho independentes do projeto, com preview protegido. Publicar case associado a projeto não publicado não o torna acessível; despublicar projeto preserva case e o torna indisponível. Exclusão definitiva do projeto exclui seu case e referências, preservando mídias compartilhadas.

**Aceite:** case opcional; projeto publicado sem case não gera link inválido; case publicado com projeto despublicado inacessível; galeria, Mermaid, retorno e relacionados funcionam; links privados podem ser omitidos; edição do case não muda o projeto público.

#### 7. Etapa 3.5 — Painel administrativo (aprovada)

##### RF-ADM-01 — Estrutura, acesso e navegação

Sidebar recolhível e responsiva, header, breadcrumbs em telas internas, rotas ativas, conta administrativa, alternância claro/escuro independente do site, atalho para visualizar site. Desktop-first adaptado a tablet e celular. Sem animações decorativas; apenas feedback e transições funcionais. Acesso exclusivo da identidade autorizada via proxy, com validação no servidor em todas as rotas/APIs/ações/preview; sem tela própria de login, cadastro, recuperação ou papéis.

##### RF-ADM-02 — Dashboard

Indicadores administrativos: projetos publicados, artigos publicados, rascunhos e mensagens não lidas. Mensagens recentes, conteúdos recentemente atualizados, ações rápidas criar projeto/artigo e visitar site. Sem analytics, gráficos decorativos ou métricas fictícias.

##### RF-ADM-03 — Home

Módulo dedicado conforme RF-HOME-08: hero, Sobre mim, projetos, artigos, contato e footer; preview e publicação manual. Editar conteúdos, não a estrutura visual ou animações.

##### RF-ADM-04 — Projetos e catálogo

Listar, buscar, filtrar, ordenar manualmente, destacar, criar, editar, duplicar como rascunho, publicar/despublicar e excluir definitivamente com confirmação. Exibir status do projeto e do case. Editor com abas Informações gerais, Tecnologias, Mídias, Links, Case study, SEO. Capa e galeria da biblioteca; links opcionais. Catálogo de tecnologias reutilizável com nome, slug, ícone, categoria e URL opcional; CRUD protegido, sem excluir itens referenciados.

##### RF-ADM-05 — Blog

Listagem e busca/filtros/paginação; CRUD, duplicação, categorias e tags, destaque, editor Markdown com preview simultâneo e preview privado completo, SEO, mídia, contagem de palavras, tempo de leitura, autosave ao sair do campo, publicação/despublicação manual. Exclusão definitiva confirmada; sem lixeira, agendamento ou versionamento completo.

##### RF-ADM-06 — Mensagens

Conforme RF-CONT-04, contagem de não lidas, histórico das mensagens e assuntos, sem cliente de e-mail próprio. Retenção manual e revisão; nenhuma exclusão automática de mensagens por idade.

##### RF-ADM-07 — Biblioteca de mídias

Centralizada, reutilizável; upload individual/múltiplo com drag and drop, até 10 arquivos simultâneos, formatos JPEG, PNG, WebP, AVIF, 10 MB por original, imagem otimizada com maior dimensão até 2.560 px (sem ampliação desnecessária). Busca por nome, filtros por tipo, grid/lista, preview, edição de nome de exibição/alt, cópia de URL apenas quando autorizado, seletor em editores, referências de uso e exclusão protegida. Limpeza automática de mídias sem vínculos após 30 dias, considerando todos os rascunhos e versões públicas (inclusive Markdown, capas, galeria, SEO e configurações). Proteção de uploads ainda em edição e checagem final de vínculos antes de excluir; falhas de limpeza não devem deixar mídia ativa sem arquivo.

##### RF-ADM-08 — Configurações

Geral (nome, descrição), perfil (informações profissionais), redes (GitHub, LinkedIn e demais links), contato (e-mail, WhatsApp, assuntos), SEO (título, descrição e imagem padrão), notificações (destinatário), aparência (tema do painel). Dados institucionais editáveis; segredos, tokens, credenciais e banco permanecem nas configurações seguras do ambiente. Nenhuma senha exibida por este módulo.

##### RF-ADM-09 — UX compartilhada

Busca contextual, filtros, paginação quando adequada, loading, vazio, erros compreensíveis, feedback de sucesso/falha, validação, confirmação de exclusão definitiva, alerta de mudanças não salvas, componentes reutilizáveis, acessibilidade e layout responsivo. Autosave ao sair do campo: salvar rascunho válido/estado incompleto permitido, sem publicar; indicar salvando/salvo/erro, alertar navegação quando mudanças ainda não persistidas, evitar sobrescrita concorrente. Para editor composto, considerar saída do bloco/editor, sem disparar gravações a cada tecla. Publicar deve considerar alterações pendentes, não somente o último autosave.

**Aceite:** acesso direto a API e preview sem identidade é bloqueado; edição no painel nunca publica sozinha; exclusões dependentes são confirmadas; upload e limpeza não quebram conteúdos; estado de salvamento verdadeiro e conflitos detectados; tema do painel não muda o tema público.

#### 8. Etapa 3.6 — Funcionalidades globais (aprovada)

| ID | Requisito |
|---|---|
| RF-GLOB-01 | Alternância claro/escuro, escolha persistente e independente entre site e painel, sem flash de tema. Não oferecer opção «sistema» na seleção de tema; tema padrão inicial a definir na prototipação. |
| RF-GLOB-02 | Header público oculta ao descer e reaparece ao subir, menu móvel, âncoras, rota ativa, breadcrumbs em páginas internas, voltar ao topo, rolagem suave e histórico nativo. Painel com sidebar recolhível. |
| RF-GLOB-03 | Animações ambientais contínuas, reveal, microinterações e transições elaboradas entre páginas públicas. Simplificar em mobile quando necessário; blog/case discretos durante leitura. Não bloquear conteúdo, navegação, foco ou histórico. |
| RF-GLOB-04 | Respeitar preferência de movimento reduzido do sistema; sem seletor global manual de animações. Movimento automático prolongado sujeito a controle contextual de pausa/parada quando necessário à acessibilidade, ou limitado a duração compatível. |
| RF-GLOB-05 | Português brasileiro; arquitetura preparada para inglês, sem traduções/rotas multilíngues no MVP. |
| RF-GLOB-06 | SEO: metadados, títulos/descrições, canonical, Open Graph, Twitter Cards, sitemap XML, robots.txt, JSON-LD adequado ao conteúdo, RSS e redirecionamentos. Somente conteúdo público publicado indexável. |
| RF-GLOB-07 | Imagem social padrão e personalizável por artigo/case; artigo sem capa continua sem capa no layout, podendo usar imagem social padrão como metadado. |
| RF-GLOB-08 | Loading/skeleton conforme layout, estados vazios, erro e retry quando aplicável, 404 personalizada e tratamento de falhas/permissão negada. Respostas e feedback acessíveis. |
| RF-GLOB-09 | Meta WCAG 2.2 AA: teclado, foco visível, contraste, semântica, labels, erros acessíveis, leitores de tela, textos alternativos, controles de diálogos/menu/lightbox e movimento reduzido. |
| RF-GLOB-10 | Site mobile-first, fluido e otimizado para toque. Painel desktop-first responsivo. |
| RF-GLOB-11 | Compartilhar blog/cases por copiar link, LinkedIn, WhatsApp, X e compartilhamento nativo quando disponível. |
| RF-GLOB-12 | Busca contextual por módulo; sem busca global. |
| RF-GLOB-13 | Sem analytics público ou PWA no MVP. |

**Aceite:** tema permanece entre visitas e não interfere no outro contexto; navegação e modais operáveis por teclado; preferência de movimento reduzido é respeitada; estados e erros não vazam dados privados; sitemap e RSS coerentes com estados de publicação.

#### 9. Etapa 3.7 — Regras de negócio (aprovada)

As regras abaixo preservam a numeração RN-001 a RN-084 aprovada. Os esclarecimentos de conflito são registrados na seção 12. Em caso de conflito com propostas iniciais, prevalece a escolha final de Miguel.

##### 9.1 Ciclo de vida e publicação

| ID | Regra |
|---|---|
| RN-001 | Todo novo conteúdo começa como rascunho. |
| RN-002 | Somente conteúdos publicados podem ser acessados publicamente, sujeitos às regras de disponibilidade do módulo. |
| RN-003 | Salvamento automático não altera conteúdo público. |
| RN-004 | Publicação e republicação exigem ação explícita do administrador. |
| RN-005 | A publicação exige preenchimento e validação de todos os campos obrigatórios. |
| RN-006 | Despublicar remove a disponibilidade pública sem apagar o conteúdo. |
| RN-007 | Conteúdo excluído definitivamente não é recuperável pelo painel; confirmar antes da operação. |
| RN-008 | Duplicação gera novo rascunho com identidade e slug próprios e sem publicação automática. |

Estados: rascunho (ainda não publicado), publicado (há versão pública) e despublicado (versão não disponível). Rascunho de edição e status público são dimensões independentes. Um item publicado pode ter alterações pendentes em rascunho; salvar rascunho não altera a versão publicada, inclusive capa, metadados, slug e relacionamentos públicos. Publicar alterações substitui a versão pública atomicamente. Não manter histórico completo de revisões; guardar apenas o estado publicado e o rascunho atual, conforme necessário. As mídias dos dois estados são consideradas em uso. Despublicar e republicar são ações explícitas; manter a data da primeira publicação.

##### 9.2 Página principal

| ID | Regra |
|---|---|
| RN-009 | Seções possuem estrutura e ordenação fixas. |
| RN-010 | Administrador edita conteúdos previstos pelo layout. |
| RN-011 | Somente seções opcionais podem ser ocultadas: Sobre mim, Projetos, Últimos artigos, Contato; Header, Hero, Footer permanentes. |
| RN-012 | Seção oculta não deixa espaços vazios nem links inválidos na navegação. |
| RN-013 | Quantidade de projetos e artigos é configurável pelo painel. |
| RN-014 | Se houver menos conteúdos elegíveis que o limite, apresentar apenas os disponíveis. |
| RN-015 | Alterações da Home são disponibilizadas mediante publicação explícita. |

##### 9.3 Projetos

| ID | Regra |
|---|---|
| RN-016 | Todo projeto possui identificador único. |
| RN-017 | Nome, descrição resumida, imagem de capa e pelo menos uma tecnologia são obrigatórios para publicar. |
| RN-018 | Tecnologias selecionadas a partir do catálogo reutilizável. |
| RN-019 | Links externos são opcionais. |
| RN-020 | Somente projetos publicados e selecionados para destaque aparecem na Home. |
| RN-021 | Ordenação de projetos definida manualmente. |
| RN-022 | Limite de projetos visíveis na Home configurável. |
| RN-023 | Projetos privados podem ser apresentados sem repositório ou demonstração pública. |
| RN-024 | Tecnologia vinculada a projetos não pode ser excluída sem remover/substituir vínculos de rascunhos e versões públicas. |

##### 9.4 Case studies

| ID | Regra |
|---|---|
| RN-025 | Cada projeto possui no máximo um case study. |
| RN-026 | Existência do case é opcional. |
| RN-027 | Conteúdo armazenado em Markdown. |
| RN-028 | Projeto e case possuem controles de publicação independentes. |
| RN-029 | Case acessível somente quando ele e seu projeto estiverem publicados. |
| RN-030 | Despublicar projeto torna case indisponível sem apagar seu conteúdo. |
| RN-031 | Excluir projeto definitivamente exclui seu case, preservando mídias compartilhadas. |
| RN-032 | Resultados quantitativos devem representar informações reais e verificáveis. |

| Projeto publicado? | Case publicado? | Elegível para card se destaque? | Página do case acessível? |
|---|---|---|---|
| Não | Não | Não | Não |
| Não | Sim | Não | Não |
| Sim | Não ou inexistente | Sim | Não |
| Sim | Sim | Sim | Sim |

##### 9.5 Blog

| ID | Regra |
|---|---|
| RN-033 | Título, slug, resumo, categoria e conteúdo obrigatórios para publicação. |
| RN-034 | Imagem de capa opcional; layout sem imagem quando ausente. |
| RN-035 | Cada artigo possui uma categoria principal para publicação. |
| RN-036 | Artigo pode possuir múltiplas tags (inclusive nenhuma). |
| RN-037 | Conteúdo armazenado em Markdown. |
| RN-038 | Tempo estimado de leitura calculado automaticamente. |
| RN-039 | Somente um artigo pode ocupar o destaque principal. |
| RN-040 | Artigo em destaque precisa estar publicado para ser exibido. |
| RN-041 | Artigos relacionados selecionados automaticamente por categorias e tags; somente publicados. |
| RN-042 | RSS inclui somente artigos publicados. |
| RN-043 | Categorias vinculadas devem ser desvinculadas ou substituídas antes da exclusão, mantendo exigência de categoria nos artigos publicados. |
| RN-044 | Exclusão de tag não exclui artigos vinculados. |

A primeira data de publicação é preservada em atualizações/republicações. A data de atualização é registrada separadamente. Despublicação/exclusão do destaque não promove implicitamente outro artigo; a escolha é manual.

##### 9.6 Slugs e URLs

| ID | Regra |
|---|---|
| RN-045 | Slugs únicos dentro do módulo, incluindo reservas necessárias para URLs anteriores. |
| RN-046 | Slugs normalizados em letras minúsculas, números e hífens. |
| RN-047 | Slugs duplicados ou reservados rejeitados. |
| RN-048 | Alteração efetivamente publicada de slug anteriormente publicado gera redirecionamento permanente HTTP 301. |
| RN-049 | Redirecionamentos não criam ciclos ou cadeias desnecessárias. |
| RN-050 | Páginas inexistentes/despublicadas retornam estado HTTP apropriado, sem revelar rascunhos. |

Redirecionar para o último endereço público válido; alteração apenas no rascunho não muda URL pública. Após despublicação/exclusão não exibir destino privado; rotas não disponíveis terão tratamento de ausência de conteúdo, sem redirecionamento enganoso. O case usa o slug do projeto.

##### 9.7 Contato

| ID | Regra |
|---|---|
| RN-051 | Todos os quatro campos do formulário são obrigatórios. |
| RN-052 | Validação no backend obrigatória independentemente do frontend. |
| RN-053 | Assunto selecionado precisa estar ativo. |
| RN-054 | Mensagem persistida antes da tentativa de notificação. |
| RN-055 | Falha da notificação por e-mail não exclui a mensagem recebida. |
| RN-056 | Toda nova mensagem começa como não lida. |
| RN-057 | Resposta realizada pelo cliente de e-mail externo. |
| RN-058 | Estado de respondida definido manualmente. |
| RN-059 | Mensagens arquivadas permanecem acessíveis no painel. |
| RN-060 | Exclusão definitiva exige confirmação. |
| RN-061 | Reclassificar/desativar assunto não altera mensagens anteriormente recebidas. |

Leitura, resposta e arquivamento são propriedades independentes. Retenção manual com revisão periódica, sem prazo automático de exclusão nesta fase. Comprimento e formato dos campos definidos em RF-CONT-02.

##### 9.8 Mídias

| ID | Regra |
|---|---|
| RN-062 | Somente formatos autorizados (JPEG, PNG, WebP e AVIF) podem ser enviados. |
| RN-063 | Todos os uploads validados no servidor (tipo real, tamanho e integridade, não apenas extensão). |
| RN-064 | Mídia possui chave de armazenamento única. |
| RN-065 | Imagens de conteúdo possuem texto alternativo adequado antes da publicação. |
| RN-066 | Imagens estritamente decorativas podem possuir texto alternativo vazio. |
| RN-067 | Mídia vinculada a conteúdo não pode ser excluída diretamente. |
| RN-068 | Excluir projeto ou artigo não exclui suas mídias imediatamente; sem referências passam a ser elegíveis à limpeza após 30 dias. |
| RN-069 | Mídias reutilizáveis em diferentes conteúdos. |
| RN-070 | Imagens exclusivas de rascunhos não ficam acessíveis indevidamente por URLs públicas. |

Limites: 10 MB por arquivo original; até 10 uploads simultâneos; otimização com maior dimensão de 2.560 px. A limpeza automática selecionada pelo usuário significa a opção oferecida de 30 dias sem uso. Contar o prazo desde o momento em que a mídia ficou sem qualquer vínculo (ou desde upload, se nunca vinculada). Vínculo novo cancela elegibilidade; referência removida reinicia prazo de 30 dias. Considerar todas as referências estruturadas, Markdown, galerias, SEO, configurações, publicados e rascunhos. Proteger uploads e operações em andamento. Antes de remover metadados/objeto, revalidar inexistência de referências de forma concorrente segura. A limpeza deve ser repetível sem perdas ou duplicações; falha precisa ser detectável e reconciliável, sem prometer atomicidade entre banco e armazenamento externo. Arquivos de rascunho exigem acesso autorizado; disponibilização pública somente quando efetivamente referenciados por conteúdo publicado. Detalhes do agendador e armazenamento ficam para arquitetura.

##### 9.9 Acesso administrativo

| ID | Regra |
|---|---|
| RN-071 | Somente a identidade autorizada pode acessar o painel. |
| RN-072 | Toda operação administrativa exige autorização no servidor. |
| RN-073 | MVP não possui cadastro público de usuários. |
| RN-074 | MVP não possui múltiplos administradores ou níveis de permissão. |
| RN-075 | Rascunhos e previews só acessíveis pela identidade autorizada. |
| RN-076 | Credenciais e segredos não expostos na interface nem em respostas públicas. |

##### 9.10 Consistência, atualização e concorrência

| ID | Regra |
|---|---|
| RN-077 | Alterações em registros relacionados preservam integridade dos dados. |
| RN-078 | Publicações atômicas no estado persistido; falha não expõe publicação parcial. |
| RN-079 | Publicação não exige novo deploy. |
| RN-080 | Páginas, listagens e caches afetados atualizados após publicação, despublicação e exclusão. |
| RN-081 | Rascunhos ausentes do sitemap, RSS e buscas públicas. |
| RN-082 | Falhas de salvamento informadas ao administrador. |
| RN-083 | Autosave não sobrescreve silenciosamente alterações mais recentes de outra aba. |
| RN-084 | Datas de criação, atualização e publicação armazenadas consistentemente. |

Autosave aprovado: ao sair de campo/editável, não com debounce de dois ou cinco segundos por digitação. Operações explícitas como publicar devem considerar o conteúdo em edição e rejeitar conflitos de revisão; exibir feedback real. A falha de invalidação de cache após publicação bem-sucedida exige tratamento e reconciliação na arquitetura, não rollback fictício da publicação. Recomendação de representação temporal: UTC em persistência e America/Sao_Paulo na exibição pt-BR.

##### 9.11 Exclusões e vínculos

| Operação | Efeito |
|---|---|
| Excluir projeto | Excluir case e relações próprias de projeto; preservar mídias/catálogos compartilhados. |
| Excluir artigo | Excluir relações com tags; preservar biblioteca e cadastros compartilhados; reparar destaque e links dependentes. |
| Excluir mídia em uso | Bloqueado até remoção/substituição de todas as referências. |
| Excluir categoria/tecnologia em uso | Bloqueado até substituição/desvinculação válida. |
| Excluir tag | Remover vínculos sem excluir artigos. |
| Desativar assunto | Impedir novas mensagens com o assunto; preservar o histórico recebido. |
| Mídia sem vínculo por 30 dias | Limpeza automática sujeita às proteções descritas; exclusão manual permitida se sem uso. |
| Excluir mensagem | Exclusão definitiva com confirmação. |

#### 10. Requisitos não funcionais e critérios globais de aceite

| Área | Critério funcional verificável |
|---|---|
| Segurança | Acesso administrativo e previews validados no servidor; rascunhos, segredos e dados de mensagens não vazam; rich content e uploads tratados com segurança. |
| Privacidade | Aviso de uso de dados no contato; acesso administrativo exclusivo; retenção manual de mensagens sujeita a revisão. |
| Acessibilidade | Objetivo WCAG 2.2 AA, navegação teclado/foco, contraste, semântica, formulários e galerias acessíveis, redução de movimento e testes manuais. |
| Performance | Conteúdo disponível sem esperar efeitos; mídia otimizada; transições não atrapalham navegação; budget e métricas mensuráveis definidos na arquitetura. |
| Consistência editorial | Publicação explícita, snapshots separados do rascunho, autosave confiável, integridade de relações e cache atualizado sem deploy. |
| Responsividade | Site mobile-first; painel desktop-first funcional em telas menores. |
| SEO | Somente publicados indexáveis; metadata, canonical, sitemap, RSS, compartilhamento e redirecionamentos coerentes. |
| Manutenibilidade | CMS especializado, editor Markdown e biblioteca reutilizados, sem duplicação desnecessária de módulos. |

##### 10.1 Cenários mínimos de aceite integrados

| Cenário | Resultado esperado |
|---|---|
| Criar projeto com campos incompletos | Rascunho permitido; publicação bloqueada até nome, descrição, capa e tecnologia válidos. |
| Alterar título, capa, slug e tecnologia de projeto publicado | Site mantém valores antigos até publicação; referências das duas versões protegidas. |
| Sair de campo editado | Autosave do rascunho; indicador fiel ao resultado; não publica. |
| Duas abas editam o mesmo conteúdo | Atualização antiga não sobrescreve silenciosamente a recente. |
| Publicar alteração de slug | URL nova disponível, anterior redireciona permanentemente; sitemap e canonical atualizados. |
| Despublicar projeto com case publicado | Card e página deixam de estar disponíveis; case mantido no painel. |
| Excluir projeto | Remover case e vínculos próprios mediante confirmação; nenhuma mídia ainda usada é apagada. |
| Publicar artigo sem capa | Layout completo sem imagem; metadado social usa padrão ou personalizado. |
| Buscar/filtrar blog e atualizar página | Filtros recuperados da URL; paginação consistente; rascunhos ausentes. |
| Receber contato válido, serviço de e-mail indisponível | Mensagem única persistida e exibida no painel; visitante recebe confirmação na interface; falha de notificação rastreável. |
| Desativar/renomear assunto | Novos envios aceitam só os ativos; histórico mantém assunto original. |
| Limpar mídia vinculada só a rascunho | Mídia permanece; acesso externo continua protegido. |
| Limpar mídia órfã há 30 dias e vinculada pouco antes da execução | Operação não exclui a mídia agora referenciada. |
| Tentar acessar admin/API/preview sem autorização | Acesso negado sem revelar dados. |
| Alternar tema do site e painel | Preferências claro/escuro independentes, preservadas entre visitas. |
| Ativar preferência de movimento reduzido no SO | Efeitos reduzidos/removidos, navegação e leitura mantidas. |
| Publicar/despublicar sem deploy | Home, URLs, blog, relacionados, sitemap, RSS e cache refletem novo estado. |
| Acessar celular/teclado | Conteúdos, navegação, formulários e controles acessíveis sem depender de hover. |

#### 11. Registro das decisões finais da Fase 03

| Etapa | Decisões específicas aprovadas |
|---|---|
| 3.1 Home | Header oculta ao descer/reaparece ao subir; foto somente Sobre mim; projetos e artigos com quantidades configuráveis; tecnologias somente nos projetos; formulário somente /contato. |
| 3.2 Blog | Markdown com preview; destaque manual; paginação; sem comentários; publicação manual; capa opcional; relacionados automáticos; RSS incluído. |
| 3.3 Contato | Quatro campos; painel e e-mail para novas mensagens; confirmação na interface; resposta por e-mail externo; e-mail, LinkedIn e WhatsApp; sem disponibilidade; assuntos configuráveis. |
| 3.4 Cases | Opcionais no MVP; listagem na Home; editor Markdown reutilizado; grid/lightbox; imagens e Mermaid; publicação independente; retorno e relacionados. |
| 3.5 Painel | Home em módulo próprio; conteúdo/visibilidade sem reordenação; indicadores administrativos; autosave e publicação manual; exclusão definitiva; sem histórico completo; imagens; desktop-first responsivo; temas independentes; catálogo de tecnologias. |
| 3.6 Globais | Claro e escuro sem terceiro modo; pt-BR preparado para tradução; transições elaboradas; movimento reduzido conforme sistema, sem seletor global; busca contextual; analytics futuro; PWA fora; imagem social padrão e personalizada. |
| 3.7 Regras | Versão pública e rascunho independente; nome, descrição, capa e tecnologia obrigatórios; redirecionamento automático; artigo sem capa com layout adaptado; 10 MB; autosave ao sair do campo; limpeza automática após 30 dias sem uso; retenção de mensagens manual com revisão; RN-001–RN-084 aprovadas. |

#### 12. Esclarecimentos da consolidação e decisões ainda abertas

##### 12.1 Esclarecimentos derivados, não novas escolhas de produto

- RN-017 foi atualizado para incluir pelo menos uma tecnologia, conforme decisão final, e RN-034 para explicitar layout sem capa.
- RN-068 passou a distinguir exclusão imediata de limpeza automática depois de 30 dias sem referências; o prazo provém da opção escolhida. Contar dias desde o último vínculo removido/desde upload se nunca usado, e verificar referências de rascunho/publicado antes de apagar. Isso resolve a tensão entre mídia reutilizável, exclusão definitiva de conteúdo e limpeza automática.
- RN-003 e RN-083 foram detalhados com autosave ao sair do campo e concorrência, sem introduzir versionamento histórico.
- Modo claro e escuro é uma decisão de tema distinta da preferência de movimento reduzido do sistema. A ausência de seletor global manual não dispensa pausa/parada contextual quando necessária à acessibilidade; alternativamente, limitar o movimento automático prolongado.
- Estados de leitura, resposta e arquivamento independentes preservam o histórico sem adicionar módulo de e-mail.
- A manutenção da URL pública até publicação do slug editado, a ausência de promoção automática de destaque, a eliminação de links inválidos e a proteção de publicações privadas são consequências das regras aprovadas.
- Como convenções funcionais de baixo impacto, esta consolidação propõe âncoras semânticas, ausência de duplicação do destaque na listagem inicial, ocultação de elementos vazios e representação temporal UTC/pt-BR. Podem ser refinadas sem alterar o escopo.

##### 12.2 Não congelado nesta fase

- Fase 04: wireframes, layout final, microinterações, duração/estilo de transições, disposição mobile, tema inicial, comportamento visual detalhado, conteúdo real, iconografia e aplicação dos tokens do manual de identidade.
- Fase 05: schema PostgreSQL, migrations, estratégia física de rascunho/versão pública, camada de dados, contratos API, cache/invalidação, política de concorrência, armazenamento de imagens e imagens privadas, proteção de origem/identidade do proxy, serviço de e-mail, antispam e rate limiting, agendador da limpeza, estratégia de backup e recuperação fora do painel, métricas de performance, testes e CI/CD.
- Definir padrões numéricos de paginação, limites máximos de seções, fórmula de tempo de leitura, critérios de related e ordem de desempate; implementar de forma determinística.
- Definir frequência operacional de revisão da retenção de mensagens e aviso de privacidade conforme tratamento efetivo.
- Definir navegação final para tecnologias e assuntos e URLs de previews privados.
- Estratégia de conteúdo inicial: foto, textos, projetos, artigos, demonstrações e links profissionais reais.

#### 13. Encerramento e próximo passo

Fase 03 concluída: as sete etapas têm decisões aprovadas. Usar este documento como referência funcional e rastreabilidade de requisitos, juntamente com o manual de identidade visual aprovado. A fase seguinte é **04 — UX/UI e prototipação**, começando pela estrutura e wireframes da Home, depois blog, leitura de artigos, contato, cases e painel. Depois, validar arquitetura e modelagem, consolidar SPEC técnica e roadmap, e implementar incrementalmente.

**Não iniciar a implementação com detalhes técnicos ainda em aberto tratados como requisitos congelados.** Alterações no escopo funcional deverão ser registradas nesta SPEC antes de refletir em schema, testes e implementação.

---

<a id="parte-3-ux-ui"></a>

## Parte III — UX/UI e prototipação

> Fonte incorporada: `SPEC-UX-UI-PORTFOLIO-MIGUEL.md`. Status e referências temporais abaixo pertencem ao documento de origem. Aplicar o guia de precedência da seção 0.

### SPEC UX/UI — Portfólio Miguel Alvares

**Versão:** 1.0  
**Data:** 17/12/2026  
**Fase:** 04 — UX/UI e prototipação  
**Responsável pelo produto:** Miguel Alvares Vitorino  
**Status:** etapas 4.1–4.8 aprovadas; etapa 4.9 consolidada para aceite final. Wireframes conceituais definidos; prototipação de alta fidelidade e validações empíricas ainda pendentes.

#### 1. Propósito, escopo e precedência

Este documento consolida as decisões de UX/UI tomadas nas oito etapas de definição das interfaces do MVP e os critérios de prototipação e aceite da etapa 4.9. Deve ser lido junto com:

- [SPEC-FUNCIONAL-PORTFOLIO-MIGUEL.md](https://chatgpt.com/library?file_id=libfile_12938c84b3648191899f4a7ff78aa2a7&account_id=personal) — requisitos RF e regras RN-001 a RN-084.
- [MANUAL-IDENTIDADE-VISUAL-MIGUEL-ALVARES.md](https://chatgpt.com/library?file_id=libfile_c5649eefe46c81918800cb599112814d&account_id=personal) — direção artística, cores, tipografia, formas e tokens.

As decisões posteriores explicitamente aprovadas neste documento prevalecem sobre as descrições visuais conflitantes dos documentos anteriores, nos pontos enumerados na seção 12. Não alteram os requisitos de segurança, persistência, publicação e integridade funcional. As propostas complementares e valores de referência identificados como tais não constituem requisitos de produto congelados.

O site público será vivo, profissional e objetivo; o painel será produtivo, claro e sem animações decorativas. Português brasileiro, preparado para futura internacionalização. Sem experiência profissional, seção independente de tecnologias, listagem pública /projetos, analytics no painel, PWA, comentários, CMS genérico ou autenticação própria no MVP.

#### 2. Fundação visual e identidade

##### 2.1 Direção artística

**Precision in Motion:** minimalismo premium tecnológico, precisão geométrica, tipografia expressiva, espaços generosos, superfícies sólidas, bordas discretas. Evitar estética hacker/gamer, neon excessivo e animações concorrentes. Motivos aprovados: trajetória (principal), campo modular, interseção, pulso, moldura técnica e luz ambiente. Aplicar cores semânticas de forma consistente; conteúdo jamais depende da decoração para ser compreendido.

##### 2.2 Marca — revisão aprovada

- Marca principal: monograma geométrico MA (A sobrepondo o M) acompanhado do nome Miguel Alvares, bicolor.
- M em cor neutra, A em azul; Miguel em cor neutra e Alvares em azul. Adaptar neutros ao fundo, utilizar azul com contraste suficiente.
- Animação pública: M estático, A desce sobre M até encaixar, com desaceleração suave. A posição final corresponde ao desenho estático do favicon. Proposta: executar na entrada inicial e, opcionalmente, em interação deliberada com a marca; não exigir animação em toda navegação.
- Favicon: monograma estático em fundo escuro #09090B, M #F4F4F5, A #3B82F6. Validar legibilidade em 16, 32, 48 px; exportar SVG e ICO na implementação.
- Header mobile mantém monograma e nome bicolor. Marca é link para a Home.
- Painel utiliza a marca estática; no modo recolhido, monograma. Movimento reduzido: marca já composta.
- A geometria, curva de queda e duração final não estão desenhadas/validadas; os estudos conceituais anteriores não são arquivos finais de marca.

##### 2.3 Tokens (referência do manual)

Paleta Graphite & Electric Blue. Primitivos nas escalas 50–950 permanecem os do manual.

| Semântico | Escuro | Claro |
|---|---|---|
| background | #09090B | #FAFAFA |
| foreground | #F4F4F5 | #18181B |
| surface | #18181B | #FFFFFF |
| surface-elevated | #27272A | #F4F4F5 |
| muted | #27272A | #E4E4E7 |
| muted-foreground | #A1A1AA | #52525B |
| primary | #60A5FA | #1D4ED8 |
| primary-foreground | #09090B | #FFFFFF |
| accent-brand | #3B82F6 | #3B82F6 |
| border | #27272A | #E4E4E7 |
| input-border | #71717A | #71717A |
| ring | #60A5FA | #1D4ED8 |
| success | #4ADE80 | #15803D |
| warning | #FBBF24 | #A16207 |
| destructive | #F87171 | #B91C1C |

Space Grotesk: marca e títulos; Geist Sans: interface e artigos; Geist Mono: código, metadados e tecnologias. Títulos fluidos; hierarquia semântica independente do estilo visual.

Escala: 4/8/12/16/20/24/32/40/48/64/80/96/128 px. Grid 12 colunas, gap de referência 24 px; containers content 768, default 1200, wide 1440 px (máximos). Padding 20 mobile, 32 tablet, 64 desktop; intervalo entre seções 64 mobile e 128 desktop como referência. Radius 0/4/6/8/12/16/999 px. Botões moderadamente arredondados; pill reservado aos CTAs públicos especiais, não implica proibição de pills no header, badges ou controles que precisem dessa geometria. Iconografia linear Lucide; utilizar elevação discreta. Glow apenas no site público. Validar contraste dos tokens nas combinações reais; não usar accent-brand automaticamente como texto.

##### 2.4 Temas e navegação compartilhada

Claro e escuro, sem terceira opção de seleção. Primeira visita usa preferência do sistema; escolha explícita persiste. Preferências pública e administrativa independentes. Não bloquear leitura durante resolução do tema; evitar flashes inadequados. Header público flutuante, centralizado, arredondado, ocultado ao descer e exibido ao subir, sem prejudicar foco ou acesso a controles. Marca bicolor, Projetos (âncora /#projetos), Blog (/blog), toggle e Contato (/contato), com Contato destacado como CTA. Remover link para seção oculta, inclusive em páginas internas. Link Home via marca. Sobre mim não é item obrigatório do header, mas permanece seção e destino acessível quando publicada.

Mobile mantém marca, toggle e botão de menu expansível flutuante abaixo do header; menu fecha após navegação, admite Escape e gerenciamento de foco. Não adicionar itens sem finalidade. Footer: marca, links válidos, redes sociais, copyright, voltar ao topo. RSS acessível no blog. Transições entre páginas públicas elaboradas, sem bloquear navegação ou mascarar carregamento excessivo. Rolagem fluida e efeitos vinculados ao scroll, sem captura forçada da rolagem.

#### 3. Etapa 4.1 — Home e navegação (aprovada)

**Rota:** /; âncoras #sobre, #projetos, #artigos, #contato, quando as respectivas seções estiverem disponíveis.

##### 3.1 Composição e wireframe

Ordem fixa: Header, Hero, Sobre mim, Projetos selecionados, Últimos artigos, Contato, Footer.

```text
DESKTOP                           MOBILE
[Header flutuante]                [Marca | tema | menu]
[Hero texto/CTAs | arte]          [Hero texto/CTAs]
[Foto | Sobre mim]                [Arte]
[Descrição | imagem de projeto]   [Sobre mim]
[Controles do slideshow]          [Descrição projeto]
[Card artigo][Card][Card]         [Imagem / controles]
[CTA contato]                     [Cards verticais]
[Footer]                          [CTA contato / footer]
```

- Hero assimétrica, texto à esquerda e trajetória/luz/arte geométrica animada à direita. Altura mínima de referência 100svh; crescer caso texto, zoom ou viewport exijam. Nome, posicionamento, headline, breve apresentação, CTAs Projetos e Contato. Entrada tipográfica e reação sutil ao cursor onde houver ponteiro compatível. Não incluir foto de perfil na Hero.
- Sobre mim: foto profissional, breve biografia, competências e áreas de atuação, GitHub e LinkedIn; sem lista independente de stack ou histórico profissional. Campo modular e revelação suave. Foto também pode aparecer no card de autor do blog (decisão posterior); a restrição de foto exclusiva vale para a composição da Home.
- Projeto: um projeto por slide, descrição e tecnologias à esquerda, capa à direita, links demo/repositório opcionais e acesso ao case somente se disponível. Mobile: **descrição acima da imagem** (substitui imagem acima da descrição sugerida inicialmente).
- Slideshow cinematográfico, reprodução automática com controles manuais, pausa/retomada explícitas, setas, indicador de posição/progresso, teclado e gestos mobile. Máscaras, entradas escalonadas e parallax controlado; intensidade adaptada no mobile. Não prender scroll, não alterar foco ao avançar automaticamente, não impedir leitura. Pausar quando movimento reduzido, interação/foco ou visibilidade assim exigirem; retomada após pausa explícita somente por ação do visitante. Se houver apenas um item, não simular navegação; sem itens, ocultar seção/controles e links inválidos.
- Somente projetos publicados e destacados, ordem manual e limite administrável. Não inventar capa, projeto ou tecnologias. Quantidade menor que limite não gera preenchimento artificial.
- Últimos artigos em cards sólidos com bordas sutis, três colunas desktop, duas tablet, uma mobile. Título, resumo, categoria, data, tempo de leitura, capa opcional. Sem capa: layout tipográfico real, sem placeholder de imagem. Ordenar pela primeira publicação, mais recentes; CTA Blog.
- Contato: CTA destacado, e-mail e LinkedIn, sem formulário repetido.
- Header, Hero e Footer permanentes; Sobre mim, Projetos, Artigos e Contato ocultáveis conforme regras funcionais, sem lacunas. Edição de conteúdo no painel não permite alterar layout, ordem, tokens ou efeitos.

##### 3.2 Aceite

Home publicada e rascunho independentes; cards e links correspondem ao estado público. Header reaparece sem esconder foco. Autoplay pode ser pausado, operado manualmente e reduzido. Navegação para seção oculta não ocorre. Em mobile, descrição precede imagem e CTAs antes da arte da Hero. Temas e conteúdo permanecem legíveis durante animações.

#### 4. Etapa 4.2 — Blog (aprovada)

**Rota:** /blog.

```text
[Header]
[Hero média: título/descrição | arte animada]
[Destaque: texto | capa]
[Busca | Filtro tags] [Categorias horizontais]
[Card][Card][Card]
[Card][Card][Card]
[Anterior] [Página atual] [Próximo]
[Footer]
```

- Hero de tamanho médio com arte animada e introdução editorial. Tamanho final a validar; não exigir viewport inteira.
- Artigo selecionado manualmente: texto à esquerda e imagem à direita quando disponível; título, resumo, categoria, data, tempo e CTA. Sem capa, composição tipográfica; sem destaque publicado, omitir área. Não promover outro automaticamente nem duplicar o destaque na apresentação inicial.
- Busca por título/resumo abaixo do destaque junto aos filtros. Categorias em botões horizontais, filtro de tags em popover com seleção múltipla; permitir limpar filtros. Preservar busca, categoria, tags e paginação na URL; ao alterar filtro, voltar à primeira página quando necessário. Definir semântica de múltiplas tags (AND/OR) e tamanho de página na fase técnica, com decisão documentada.
- Cards três colunas desktop, duas tablet, uma mobile; metadados consistentes com Home. Ordenação cronológica por primeira publicação, mais recente primeiro. Paginação apenas Anterior/Próximo (sem botões numéricos de salto); indicar posição, desabilitar limites. Estado vazio contextual com limpeza de filtros.
- Mobile: destaque vertical, categorias com área horizontal rolável e sem clipping, busca larga, popover adaptado à viewport. Não exigir hover.
- Motion moderado: entrada tipográfica, destaque por máscara, cards escalonados, hover sutil, filtros e navegação discretos. Sem autoplay no blog.
- RSS de publicados, compartilhamento, canonical e SEO respeitam estados públicos.

**Aceite:** URL recupera busca/filtros/página; navegadores anterior/próximo funcionam; paginação e resultados consistentes; zero resultados e erros não são confundidos; artigos privados não aparecem; layout sem capa não reserva espaço vazio; destaque publicado somente.

#### 5. Etapa 4.3 — Leitura de artigos (aprovada)

**Rota:** /blog/[slug].

```text
[Header / Voltar ao blog]
[Categoria / título editorial / resumo / metadados]
[Imagem de capa ampla (opcional)]
[Corpo Markdown <= 768 px | Sumário sticky à direita]
[Compartilhar / Card autor]
[3 cards relacionados]
[Footer]                  (progresso circular flutuante)
```

- Cabeçalho à esquerda, estilo editorial; autor, data da primeira publicação, atualização quando pertinente, tempo de leitura. Capa abaixo do título, mais larga que o corpo, dentro do container wide; sem capa, eliminar espaço.
- Corpo com largura máxima 768 px. Referências: H1 48–64, H2 32–40, H3 24–28, texto 18, metadados 14, código 14, legendas 13–14 px; ajustar fluidamente. Espaçamento e comprimento de linha voltados ao conforto.
- Sumário automático H2/H3, âncoras identificáveis e seção ativa, sidebar sticky à direita. Mobile: accordion antes do corpo. Âncoras consideram header fixo e foco.
- Progresso circular flutuante, calculado sobre corpo do artigo; proposta: canto inferior direito, posicionar sem encobrir conteúdo, controles, safe area ou foco; indicar percentual acessível sem anunciar cada atualização.
- Markdown seguro: títulos, parágrafos, listas, citações, tabelas, código inline, imagens e legendas. Blocos de código com syntax highlighting adaptado ao tema, linguagem, numeração sempre visível, cópia com confirmação inline, rolagem horizontal localizada; não contaminar texto copiado com números.
- Imagens abrem lightbox acessível: navegação quando pertinente, fechamento por Escape, foco devolvido, descrição e interação por toque.
- Compartilhamento: LinkedIn, WhatsApp e copiar link; compartilhar URL pública/canonical, não preview privado.
- Card do autor ao final, nome, foto profissional, apresentação breve, links e acesso ao Sobre mim se disponível; conteúdo real proveniente do perfil, sem duplicação desnecessária.
- Três cards relacionados no padrão do Blog, seleção automática apenas de publicados pela categoria/tags, excluir atual; se menos, exibir quantidade efetiva. Reorganizar 2/1 colunas em telas menores.
- Motion: transição de rota, entrada tipográfica/capa discreta, indicador e sumário responsivos; corpo estático para leitura prolongada.

**Aceite:** sumário funciona em desktop e mobile; progresso não depende de posição da página fora do corpo; código é copiável exatamente; lightbox operável por teclado; ausência de capa ou relacionados não gera lacunas; slug antigo aprovado redireciona sem revelar rascunhos.

#### 6. Etapa 4.4 — Contato (aprovada)

**Rota:** /contato.

- Composição de duas colunas com altura mínima da viewport, adaptável ao conteúdo. Esquerda: apresentação breve, e-mail, LinkedIn, WhatsApp em lista vertical de ícones e descrições, localização profissional opcional (Franca–SP), trajetórias convergentes animadas. Direita: painel sólido de formulário com bordas sutis. Sem hero independente que atrase acesso ao formulário.
- Mobile: apresentação breve, formulário e canais de contato, nesta ordem; evitar duplicar elementos focáveis.
- Formulário com campos verticais: Nome (2–100 caracteres), E-mail (válido, até 254), Assunto (seleção cadastrada ativa), Mensagem (10–3000 caracteres). Todos obrigatórios, aviso de privacidade e contador de mensagem; sem telefone, empresa, orçamento ou anexos.
- Validação ao sair do campo e no envio; indicação inline vinculada ao campo. Validar também no servidor, antispam e rate limiting. Preservar dados em erro recuperável e prevenir envio duplicado durante processamento.
- Após persistência confirmada no PostgreSQL, substituir painel de formulário por estado de sucesso; opção de nova mensagem. Não confirmar sucesso antes da persistência. Falha de notificação administrativa não invalida mensagem recebida; sem confirmação automática por e-mail ao visitante.
- Motion moderado, arte ambiente mais expressiva, entrada suave dos canais, microinterações e feedback funcional; controles e texto sempre legíveis.

**Aceite:** mensagem válida é persistida uma vez; inválida não persiste; erro preserva preenchimento; sucesso é acessível e não depende do e-mail; campos e canais operáveis por teclado/toque.

#### 7. Etapa 4.5 — Case studies (aprovada)

**Rota:** /projetos/[slug], disponível somente quando projeto e case publicados. No máximo um case por projeto, opcional; gerenciar dentro do módulo de Projetos. Sem página de listagem /projetos.

```text
[Header / Voltar aos projetos]
[Descrição / CTAs | Capa com moldura técnica]
[Card atuação][Card categoria][Card ano]
[Tecnologias agrupadas por categoria]
[Markdown <= 768 px | Sumário sticky]
[Galeria: imagem destacada + miniaturas]
[Resultados / aprendizados se aplicáveis]
[Compartilhamento / 3 cards relacionados]
[Retorno / Footer]            (progresso circular)
```

- Hero: descrição à esquerda, capa ampla à direita, moldura técnica sutil. Nome, resumo e links demo/repositório quando disponíveis; não mostrar link inexistente. Continuidade visual da capa do slideshow para a Hero na navegação, com alternativa discreta em acesso direto/movimento reduzido. Em mobile, empilhar descrição e capa.
- Informações gerais em cards independentes (papel, categoria, ano, quando fornecidos). Tecnologias agrupadas por categoria com ícones e nomes (catálogo reutilizável).
- Conteúdo flexível Markdown, com mesmo padrão editorial do artigo, sumário direita, accordion mobile, progresso circular, código, imagens e lightbox, compartilhamento. Suporte a Mermaid com renderização restrita e tratamento de erros; sem execução arbitrária. Contexto, atuação, desafio, solução, arquitetura, decisões/trade-offs, funcionalidades, resultados verificáveis e aprendizados: usar apenas se relevantes; não criar conteúdo fictício ou expor informação confidencial.
- Galeria: uma imagem grande e miniaturas em grid, lightbox acessível; proposta complementar: clicar em miniatura altera imagem principal, depois click/tap abre lightbox. Legendas opcionais, screenshots de diferentes proporções, não cortar informação relevante. Se uma imagem, sem miniaturas redundantes; se nenhuma, omitir galeria.
- Resultados editoriais flexíveis, nenhum indicador inventado. Três projetos relacionados em grid (somente elegíveis e publicados, sem atual); links para cases disponíveis ou externos válidos, conforme RF-CASE.
- Retorno à seção de projetos da Home quando disponível; fallback para Home sem âncora inválida. Motion alta na abertura, moderada no conteúdo; leitura estática e galeria com interações. Sem alterar ordem funcional de publicação.

**Aceite:** publicar case isolado não torna projeto privado acessível; despublicar projeto oculta case; ausência de links/galeria/seções não gera lacunas; conteúdo Markdown/Mermaid seguro; transição compartilhada não bloqueia navegação; compartilhamento usa URL pública.

#### 8. Etapa 4.6 — Painel administrativo (aprovada)

##### 8.1 Layout, acesso e navegação

- Desktop-first de produtividade, responsivo. Sidebar fixa recolhível a ícones, labels acessíveis/tooltips; header com breadcrumbs, rotas ativas, conta, toggle independente, acesso ao site. Marca estática.
- Mobile: sidebar vira sheet lateral com fechamento/foco adequados.
- Sem login próprio, cadastro, RBAC, recuperação ou tela de credenciais. Acesso exclusivo de Miguel via proxy/identidade e autorização no servidor para todas as ações/APIs/previews. Não simular autenticidade apenas por UI.
- Sem animação decorativa, glow, parallax, transições imersivas ou dependências decorativas; feedback funcional permitido. Pulso de skeleton discreto respeita movimento reduzido.

| Item | Subitens / destino |
|---|---|
| Dashboard | /admin |
| Home | /admin/home |
| Projetos | Todos os projetos /admin/projetos; Tecnologias |
| Blog | Todos os artigos /admin/blog; Categorias /admin/blog/categorias; Tags /admin/blog/tags |
| Mídias | /admin/midias |
| Mensagens | /admin/mensagens (contagem não lidas) |
| Assuntos | Item independente |
| Configurações | /admin/configuracoes |
| Visualizar site | / |

Rotas de tecnologias e assuntos propostas para arquitetura: /admin/projetos/tecnologias e /admin/assuntos, sem conflito com rotas dinâmicas; URLs finais de preview privado ainda abertas. As telas de criação/edição seguem as rotas funcionais /novo e /[id].

##### 8.2 Dashboard

Quatro indicadores administrativos (projetos publicados, artigos publicados, rascunhos, mensagens não lidas), ações rápidas novo projeto/artigo e visitar site, mensagens recentes e conteúdos recentemente atualizados lado a lado. Mobile: indicadores em duas colunas, listas empilhadas. Sem gráficos ou analytics, sem dados ilustrativos em produção. Definir contagem de rascunhos sem dupla contagem indevida na arquitetura.

##### 8.3 Home

Navegação lateral por seções, formulários estruturados para conteúdo/visibilidade/quantidades fixadas no layout, previsualização protegida. Header/Hero/Footer obrigatórios; não implementar editor visual de layout. Mobile: navegação compacta e seções selecionáveis. Publicar explicitamente.

##### 8.4 Projetos, tecnologias e cases

Tabela com miniaturas, busca, filtros, status projeto/case separados, destaque, ordenação manual (drag-and-drop e alternativa acessível por teclado/botões), ações principais visíveis, secundárias em menu. Criar, editar, duplicar como rascunho, publicar/despublicar e excluir mediante confirmação. Ordenação persistida conforme RN, sem confundir filtro com reordenação global; conflitos e falhas informados inline.

Editor em página dedicada, abas horizontais: Informações gerais, Tecnologias, Mídias, Links, Case study e SEO. Nome, descrição, capa e ao menos uma tecnologia obrigatórios para publicar; links opcionais. Catálogo de tecnologias CRUD com nome, slug, ícone, categoria e URL opcional; exclusão bloqueada enquanto houver vínculo. Case opcional integra editor, com status, rascunho e publicação independentes, Markdown e biblioteca. Exclusão de projeto confirma impacto no case, preservando mídias compartilhadas.

##### 8.5 Blog, categorias e tags

Tabela/listagem administrativa com busca, filtros, paginação, status público/rascunho, destaque manual, CRUD, duplicação, SEO e mídia. Campos obrigatórios de publicação: título, slug, resumo, categoria principal, conteúdo. Tags e capa opcionais. Editor Markdown em tela dividida com modos Editor / Dividido / Preview; toolbar e recursos de texto/código/imagens, contagem de palavras e cálculo de tempo; pré-visualização integral protegida. Mobile alterna Editor e Preview, sem painéis estreitos obrigatórios. Categorias e tags em submenus; respeitar vínculos e exclusões funcionais.

##### 8.6 Barra de ações, salvamento e publicação

Barra superior fixa ao rolar, contexto/breadcrumb, status, preview, salvar rascunho e publicar conforme módulo. Autosave ao sair do campo/editável, inclusive bloco de editor composto; não a cada tecla. Feedback inline temporário de sucesso junto ao campo, estado de operação visível também em contexto quando necessário. Falhas e conflitos permanecem identificáveis até resolução, sem falso sucesso. Alertar saída com alterações não persistidas; publicação considera edição ainda pendente, valida requisitos e não sobrescreve silenciosamente mudanças de outra aba. Rascunho independente da versão pública; salvar nunca publica sozinho. Sem toasts administrativos. Confirmação explícita de exclusão em modal com mensagem de impacto e botão destrutivo; sem digitação ou checkbox obrigatório adicional.

##### 8.7 Mídias

Lista padrão (miniatura, nome, tipo/tamanho, vínculos/estado e ações relevantes), opção grid, busca e filtros; seleção reutilizável nos editores. Upload por seleção/drag-and-drop, até 10 simultâneos, JPEG/PNG/WebP/AVIF, 10 MB por original, otimização até 2560 px na maior dimensão. Sheet lateral de detalhes: preview, nome/alt, metadados, vínculos, URL apenas quando autorizado, ações. Em mobile ocupa largura adequada. Estados de processamento/erro por arquivo, feedback inline, sem falso upload concluído.

Imagens vinculadas não podem ser apagadas; incluir vínculos de versão pública, rascunho, Markdown, galerias, SEO, configurações. Limpeza automática após 30 dias sem vínculo com revalidação e proteção de upload em andamento, conforme RN; não exibir URL pública de mídia privada. Limites e limpeza não são implementados apenas na interface.

##### 8.8 Mensagens e assuntos

Master-detail lista/detalhes lado a lado; busca, filtros assunto/status/data, agrupamento visual, paginação e operações em lote. Mobile: lista e detalhes em telas sucessivas, preservar filtros/posição ao voltar. Lida, respondida e arquivada são propriedades independentes; responder abre cliente externo com destinatário/assunto sem marcar automaticamente como respondida. Excluir exige confirmação; retenção manual com revisão. Assuntos gerenciáveis em item independente, preservar histórico mesmo quando desativados/renomeados. Indicador de não lidas reflete dados reais.

##### 8.9 Configurações

Abas verticais: Geral, Perfil, Redes, Contato, SEO, Notificações, Aparência. Mobile: seletor compacto de categoria (detalhe a validar). Dados institucionais e preferência de tema, não segredos/credenciais, nem CSS/animações. Preview/estado de salvamento conforme contexto; alterações que afetam público obedecem regras funcionais aplicáveis.

**Aceite administrativo:** acesso direto bloqueado sem identidade; todos os módulos essenciais operáveis mobile; sidebar e submenus consistentes; autosave, publicação, exclusão e conflitos possuem feedback inline verdadeiro; mídia privada/protegida e vínculos respeitados; status de mensagens independentes; não carregar decoração pública no admin.

#### 9. Etapa 4.7 — Componentes e estados (aprovada)

##### 9.1 Fundação compartilhada

Primitivos sem regras de negócio ou dependências decorativas; especializações public/admin; tokens centralizados. Botões Primary, Secondary, Outline, Ghost, Destructive, Link; tamanhos small/default/large, estados focus/hover/active/disabled/loading. Moderadamente arredondados, pill nos CTAs especiais. Densidade administrativa confortável; altura padrão de campo 40 px, ajustar alvos e espaçamentos no mobile. Field composto integra label, obrigatório com asterisco e indicação acessível, descrição e erro; validação próxima do campo.

| Família | Inventário conceitual |
|---|---|
| Entrada | Field, Input, Textarea, Select, Combobox, MultiSelect, Checkbox, RadioGroup, Switch, NumberInput, DatePicker, Dropzone, SlugInput |
| Navegação | Breadcrumb, Tabs, Sidebar, Pagination, Accordion, DropdownMenu |
| Overlay | Dialog, AlertDialog, Sheet, Popover, Tooltip, Lightbox |
| Dados | Card, ArticleCard, ProjectCard, StatCard, ProjectInfoCard, Badge, DataTable, DataTableToolbar, SortableTable |
| Estados | Skeleton, EmptyState, ErrorState, LoadingButton, InlineFeedback, SaveStatus, PublicationStatus |
| Editorial | Markdown renderer, CodeBlock, TableOfContents, ReadingProgress, ShareActions, AuthorCard, ProjectGallery, Mermaid preview seguro |
| Público | AnimatedLogo, FloatingHeader, AnimatedTrajectory, ProjectSlideshow, FeaturedArticle, ContactForm |
| Administrativo | AdminSidebar, AdminHeader, EditorActionBar, MarkdownEditor, MediaPicker, MediaLibrary, MediaDetailsSheet, TechnologyPicker, MessageInbox |

Nomes e organização física são indicativos, escolha técnica posterior. Composição e reuso por domínio; não generalizar prematuramente. Proposta de camadas: components/ui (primitivos), common/forms/feedback/data-display/editorial, graphics e layouts/public/admin; features por domínio; styles/tokens. Evitar duplicidade, não impor a árvore antes da Fase 05.

##### 9.2 Estados e feedback

- Carregamento inicial: skeleton específico do layout, pulso discreto durante carregamento administrativo, estático em movimento reduzido; ações em andamento têm indicador. Não simular dados.
- Vazio: ícone, título, descrição objetiva e CTA quando útil; diferenciar ausência de registros de busca sem resultado.
- Erro: contexto, recuperação e preservação de dados; não utilizar cor como único sinal.
- Status: badges suaves com texto. Publicação e rascunho são dimensões distintas (Publicado + Alterações pendentes); despublicado não equivale a excluído. Leitura/resposta/arquivamento independentes. Mídia em uso/sem vínculos/processamento/erro.
- Tabelas: ações principais visíveis e menu para secundárias; tooltips para ações apenas com ícone, nomes acessíveis mesmo sem tooltip. Seleções e ordenação com alternativas ao arraste.
- Exclusão: alerta claro, impacto, cancelar e botão destrutivo. Sem confirmação implícita; não recuperar via lixeira no MVP.
- Feedback exclusivamente inline no admin; sucesso temporário junto ao campo/ação, falhas persistentes até resolução; não esconder erro atrás de timeout. Site público também privilegia feedback contextual.
- Overlay: foco inicial adequado, Escape quando aplicável, retorno de foco; modal/sheet bloqueiam interação de fundo quando modais, popover não aprisiona foco indevidamente.

#### 10. Etapa 4.8 — Responsividade e acessibilidade (aprovada)

##### 10.1 Breakpoints e adaptações

Base desde mobile; sm 640, md 768, lg 1024, xl 1280, 2xl 1536 px (referência, fluidez por conteúdo). Máximos 768/1200/1440 px.

| Área | Desktop | Tablet | Mobile |
|---|---|---|---|
| Header público | Flutuante completo | Compacto conforme largura | Monograma + nome + toggle + menu expansível |
| Hero | Duas colunas, 100svh referência | Adaptativa | Texto/CTAs antes da arte |
| Slideshow Home | Descrição esquerda | Adaptativo | Descrição acima da imagem; autoplay com pausa |
| Cards de artigos | 3 colunas | 2 | 1 |
| Sumário editorial | Sticky direita | Conforme espaço | Accordion antes do corpo |
| Contato | Duas colunas | Adaptativo | Apresentação, formulário, canais |
| Galeria | Destaque + miniaturas | Grid adaptativo | Miniaturas sem overflow global |
| Sidebar admin | Fixa/recolhível | Compacta | Sheet lateral |
| Dashboard | 4 indicadores; 2 listas | Grid adaptativo | 2 indicadores por linha; listas empilhadas |
| Tabelas admin | Colunas completas | Prioritárias | Colunas prioritárias e scroll horizontal localizado |
| Editor Markdown | Modos, tela dividida | Adaptativo | Editor ou Preview |
| Mensagens | Master-detail | Adaptativo | Lista e detalhes sucessivos |
| Abas | Horizontais/verticais conforme módulo | Adaptativo | Rolagem/seleção compacta |
| Sheets | Lateral | Adaptativo | Largura adequada/full width se necessário |

##### 10.2 Acessibilidade

Meta WCAG 2.2 AA (não conformidade certificada). Referência normativa: https://www.w3.org/TR/WCAG22/ . Validar contraste textual normal 4,5:1, texto grande 3:1, componentes visuais relevantes 3:1 nos contextos aplicáveis; alvo interno de 44 × 44 CSS px sempre que possível (mínimo AA de 24 × 24 com exceções, critério 2.5.8). Campo visual 40 px não reduz necessidade de área interativa e espaçamento acessíveis. Garantir reflow a 320 CSS px, zoom de texto 200% e zoom 400% nos cenários de reflow, sem rolagem bidimensional da página salvo conteúdo inerentemente bidimensional (ex.: tabelas/código/diagramas com scroll localizado). Não bloquear zoom.

- HTML semântico, títulos hierárquicos, landmarks, link para pular ao conteúdo, foco visível e não obscurecido, ordem lógica de foco e sem armadilhas.
- Nome/label para ícones e controles, estados acessíveis, mensagens de erro associadas, anúncios de carregamento/sucesso/erro apropriados sem interrupção a cada mudança de progresso.
- Imagens informativas com alt; decorativas vazias/ocultas de tecnologia assistiva. Legendas quando informativas. Ícones e texto além de cor para status.
- Navegação por teclado e toque, alternativa ao arraste e ao gesto. Não depender de hover, cursor ou visão de cor.
- Testar formulários, menus, carrossel, modais, sheet, lightbox, sumário, código, popovers, tabelas e foco em transições de rota/ocultação header. Controles de pausa para movimento automático prolongado conforme critério aplicável (2.2.2).
- Preferência do sistema prefers-reduced-motion: desativar movimento decorativo, manter feedback essencial; não introduzir seletor global de animações. Controles contextuais de pausa não contradizem essa regra. Evitar flashes e efeitos de risco, manter conteúdo acessível sem animação.

##### 10.3 Movimento e desempenho

Tokens do manual (ms): instant 0, fast 150, normal 250, slow 450, reveal 600, page 900, cinematic 1500; stagger 60, ambient 12s, pulse 3s, parallax 0,15, cursor 24 px, reveal distance 24 px, curvas do manual. Referências ajustáveis após testes; duração de autoplay, queda do A e transição compartilhada ainda abertas. Não interpretar intensidade como métrica de execução. Hero/Projetos expressivos; Sobre mim/Contato moderados; Blog/Leitura discretos; Case alta abertura, moderado conteúdo; painel 0% decorativo. Carregar efeitos progressivamente, interromper loops fora da tela, evitar layout shift, otimizar imagens, medir Core Web Vitals na fase técnica/implementação.

| Efeito | Desktop | Mobile | Movimento reduzido |
|---|---|---|---|
| Logo | A descendo | Adaptado | Composto estático |
| Trajetórias | Ambiente e reação | Complexidade adaptada | Estáticas |
| Cursor/parallax | Controlado | Sem cursor em touch, parallax reduzido | Desativados |
| Slideshow | Auto + manual + pausa | Auto + manual + pausa | Manual |
| Transição de rota | Elaborada | Adaptada | Instantânea ou mínima funcional |
| Scroll narrativo | Fluido | Adaptado | Nativo sem efeito decorativo |
| Skeleton | Pulso discreto | Pulso discreto | Estático |
| Feedback funcional | Preservado | Preservado | Preservado |

#### 11. Etapa 4.9 — Consolidação, plano de prototipação e aceite

Os wireframes nesta SPEC documentam a composição e os exemplos conceituais apresentados durante as etapas. Não são um protótipo navegável integrado, arte final, implementação ou comprovação de acessibilidade. A prototipação final deverá materializar esses padrões, sem reabrir decisões aprovadas.

##### 11.1 Escopo de validação visual

| Área | Cenários obrigatórios |
|---|---|
| Home | Desktop/mobile, ambos temas, slideshow 0/1/N, seção oculta, links opcionais |
| Blog | Destaque com/sem capa, sem destaque, busca/filtro/paginação, artigo sem imagem |
| Artigo | Com/sem capa, sumário/âncoras, código longo, tabelas, lightbox, relacionados 0–3 |
| Contato | Inicial, campo inválido, envio, erro recuperável, confirmação verdadeira |
| Case | Capa/transição da Home, acesso direto, galeria 0/1/N, diagramas, links opcionais |
| Admin | Dashboard vazio/populado, sidebar expandida/recolhida/sheet, filas/erros, tabelas |
| Editores | Rascunho novo, publicado + rascunho, autosave/erro/conflito, preview, publicação |
| Mídias | Lista/grid, sheet, upload em curso/falha, vinculada/órfã, exclusão bloqueada |
| Mensagens | Não lida/lida/respondida/arquivada, histórico de assunto, master-detail/mobile |
| Configurações | Categorias, persistência, validação, tema independente |

##### 11.2 Matriz mínima de avaliação

Viewports de referência (CSS px): 320×568, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1440×900, 1920×1080, 2560×1440. Testar ambos os temas, zoom, orientação, mouse, toque, teclado e leitores de tela nos fluxos principais. Verificar com conteúdo curto/longo, ausência de mídia, muitos filtros ou tecnologias, textos quebrando linha, estados persistentes, preferências de movimento.

##### 11.3 Critérios transversais de aceite

- [ ] Hierarquia visual consistente, títulos sem clipping, sem sobreposição de controles, sem overflow global indevido.
- [ ] Header e barra de ação não ocultam foco; mobile preserva operações essenciais.
- [ ] Tokens semânticos, contraste e legibilidade verificados nos dois temas; marca final testada em favicon e header.
- [ ] Navegação pública não exibe links para conteúdo oculto, privado ou indisponível; transições não bloqueiam ações.
- [ ] Autoplay controlável; movimento reduzido e efeitos em toque testados; admin sem animações decorativas.
- [ ] Estados de dados e feedback reais, sem números fictícios, sem toasts administrativos; campos conservados em erro.
- [ ] Rascunhos e previews privados, publicação somente explícita e íntegra, autosave sem sobrescrita silenciosa.
- [ ] Mídias, mensagens e cadastros respeitam vínculos e regras funcionais; UI não substitui autorização no servidor.
- [ ] Markdown/código/diagrama e galeria acessíveis e seguros.
- [ ] WCAG 2.2 AA avaliada por testes automatizados e verificação manual; registrar achados e corrigir antes do aceite de implementação.

##### 11.4 Estratégia de validação e entrega

Usar dados de exemplo claramente identificados na prototipação, sem copiar interfaces de terceiros. Antes da implementação final, elaborar protótipo de alta fidelidade das composições críticas e revisar em desktop/mobile com os dois temas; testar fluxo de navegação, estados, acessibilidade e motion. Não considerar imagens de referência ou screenshots ilustrativos como arte dos projetos. Usar capturas próprias e conteúdos reais de Miguel. Não declarar resultados técnicos ou métricas não medidos.

#### 12. Registro de divergências e decisões de precedência

| Documentos anteriores / proposta | Decisão consolidada |
|---|---|
| Manual: assinatura apenas textual, monocromática; monograma só favicon | Marca principal monograma MA animado + nome bicolor, favicon estático; admin estático |
| Manual: intensidade para seção stack separada | Não criar seção própria; tecnologias apenas em projetos/cases |
| Home: grade de projetos ou scroll-linked sugerido | Slideshow um por vez, autoplay + controles manuais; scroll não comanda obrigatoriamente troca |
| Proposta inicial mobile: imagem antes da descrição | Descrição acima da imagem no slideshow mobile |
| Spec: header navega entre seções/páginas | Header explícito marca, Projetos, Blog, tema, Contato; manter links válidos |
| Layout inicial de artigos em lista | Cards três colunas desktop |
| Proposta de barra linear de leitura | Indicador circular flutuante |
| Foto só em Sobre mim | Permanece na Home; card de autor do artigo pode usar foto de perfil |
| Proposta de galeria uniforme/assimétrica | Imagem grande + miniaturas |
| Proposta de dois projetos relacionados | Três cards |
| Proposta admin de tags/categorias/tecnologias independentes | Submenus Blog/Projetos; Assuntos independente |
| Proposta de grid padrão de mídias | Lista padrão com grid opcional |
| Proposta de toasts + inline | Somente inline |
| Proposta de skeleton estático admin | Pulso funcional discreto; estático quando movimento reduzido |
| Proposta de indicador fixo de salvamento | Sucesso temporário próximo do campo; manter falha e conflito identificáveis |
| Manual: escuro como direção artística | Primeira visita usa preferência do sistema em cada ambiente, sem eliminar direção artística |

Os documentos originais não foram editados nesta consolidação; a tabela é o adendo aprovado e resolve sua leitura em conjunto. Divergências de comportamento não enumeradas devem ser tratadas com Miguel, não decididas silenciosamente; regras RN-001–RN-084 continuam válidas.

#### 13. Pendências para Fase 05 e implementação

- Geometria/exportação da marca e favicon, ativos gráficos, textos reais, imagens dos projetos, conteúdo inicial e protótipo navegável de alta fidelidade.
- Dimensões finais da Hero média, header/sidebar, pontos de quebra por conteúdo, sombras, intervalos e duração do slideshow/transições, comportamento preciso do indicador circular e galeria; manter escolhas aprovadas.
- Bibliotecas de componentes, animação, editor Markdown, renderização Mermaid, ícones, schema PostgreSQL/migrations, estratégias de publicação/rascunho, contratos e cache.
- Validar segurança do proxy/origem e autorização em todas rotas, mídia privada, upload, limpeza, antispam, rate limiting, serviço de e-mail, backup, concorrência e invalidação.
- Definir tamanhos de página, semântica de tags múltiplas, critérios e desempates de relacionados, fórmula de tempo de leitura, definição de contagens do dashboard, rotas privadas de preview e gerenciamento, política operacional de retenção, observabilidade e testes.
- Validar protótipo e implementação com critérios da seção 11; metas quantitativas de performance e CI/CD pertencem à arquitetura técnica.

#### 14. Encerramento

| Etapa | Estado |
|---|---|
| 4.1 Home | Aprovada |
| 4.2 Blog | Aprovada |
| 4.3 Leitura de artigos | Aprovada |
| 4.4 Contato | Aprovada |
| 4.5 Case studies | Aprovada |
| 4.6 Painel | Aprovada |
| 4.7 Componentes e estados | Aprovada |
| 4.8 Responsividade e acessibilidade | Aprovada |
| 4.9 Consolidação | Documento entregue para aceite; protótipo de alta fidelidade e verificações ainda pendentes |

Após aceite desta consolidação, a próxima fase de especificação é **05 — Arquitetura técnica e modelagem**. Não iniciar desenvolvimento tratando sugestões técnicas ou verificações pendentes como implementação já aprovada. Qualquer alteração de escopo deve ser rastreada na especificação correspondente.

---

<a id="parte-4-especificacao-tecnica"></a>

## Parte IV — Especificação técnica

> Fonte incorporada: `SPEC-TECNICA-PORTFOLIO-MIGUEL.md`. Status e referências temporais abaixo pertencem ao documento de origem. Aplicar o guia de precedência da seção 0.

### SPEC técnica — Portfólio Miguel Alvares

**Versão:** 1.0  
**Data:** 17/12/2026  
**Responsável pelo produto:** Miguel Alvares Vitorino  
**Fase:** 05 — Planejamento técnico  
**Status:** Aprovada nas etapas 5.1, 5.2, 5.3 e 5.4. Planejamento concluído; implementação ainda não iniciada.

#### 1. Objetivo, escopo e fontes de verdade

Orientar a implementação do MVP de um portfólio pessoal profissional, interativo e animado, com blog, projetos, cases opcionais, contato e CMS administrativo exclusivo. Consolidar em um único Markdown as decisões de stack, arquitetura, banco e roadmap sem introduzir novas funcionalidades ou complexidade antecipada.

Documentos complementares do mesmo projeto:

- `MANUAL-IDENTIDADE-VISUAL-MIGUEL-ALVARES.md`: identidade, tokens, tipografia, elementos gráficos e movimento.
- `SPEC-FUNCIONAL-PORTFOLIO-MIGUEL.md`: requisitos RF, regras RN-001–RN-084 e aceite funcional.
- `SPEC-UX-UI-PORTFOLIO-MIGUEL.md`: estrutura visual, navegação, interações e experiência.
- Este documento: decisões técnicas da Fase 05 e execução das Fases 06–11.

Em conflitos, não alterar silenciosamente requisitos anteriores; registrar o conflito e solicitar decisão do responsável. As especificações são complementares. A estrutura pública inclui Home, Sobre mim, projetos selecionados, últimos artigos, contato, footer, blog, leitura individual, contato e case opcional. O CMS inclui dashboard, Home, projetos/cases/tecnologias, blog/categorias/tags, mensagens/assuntos, mídias e configurações. O site público deve ser vivo; o CMS, objetivo, sem animações decorativas. Não há seção ou módulo de experiência profissional, página independente de listagem de projetos, PWA, comentários, analytics, multiusuário, autenticação pública, editor genérico de páginas, agendamento de publicação ou histórico completo de versões no MVP.

#### 2. Etapa 5.1 — Stack tecnológica aprovada

| Área | Decisão |
|---|---|
| Framework | Next.js 16, App Router, React 19, TypeScript strict |
| Runtime e gerenciador | Node.js 24 e npm exclusivamente; lockfile versionado |
| Arquitetura | Monólito modular, um repositório e uma aplicação |
| Design System | Tailwind CSS 4, shadcn/ui e Base UI |
| Movimento | Motion, GSAP, CSS e SVG; sem WebGL |
| Banco | PostgreSQL no Neon; PostgreSQL local via Docker |
| ORM e migrations | Drizzle ORM e Drizzle Kit |
| Estado assíncrono | TanStack Query |
| Formulários e validação | React Hook Form e Zod |
| Markdown | CodeMirror 6, React Markdown, Shiki e Mermaid |
| Imagens | Cloudflare R2, AWS SDK v3 e Sharp |
| Identidade administrativa | Cloudflare Access + Google, JWT validado no servidor |
| Rate limiting | PostgreSQL |
| Notificações | Resend |
| Hospedagem | Vercel Hobby, condicionada à elegibilidade e limites efetivos |
| Lint e formatação | Biome |
| Testes | Vitest, React Testing Library, Playwright e axe-core |
| CI/CD | GitHub Actions e deploy automatizado |

Sem microsserviços, Express, NestJS, GraphQL, Redis, monorepo de pacotes, CMS externo, Redux/Zustand inicialmente, sistema próprio de autenticação, DDD ou Clean Architecture com todas as camadas formais. Aplicar Clean Code, SOLID quando útil e separação de responsabilidades. Não fixar versões menores de bibliotecas sem conferir compatibilidade na Fase 06. Não adicionar pacotes redundantes ou infraestrutura paga sem justificar e obter aprovação quando houver impacto de custo/escopo.

#### 3. Etapa 5.2 — Arquitetura de software

##### 3.1 Visão geral

```mermaid
flowchart TD
  V[Visitante] --> PUB[Site público]
  M[Miguel] --> CF[Cloudflare Access + Google]
  CF --> AUTH[Validação JWT e identidade no servidor]
  AUTH --> ADM[Painel administrativo]
  PUB --> SVC[Serviços de aplicação]
  ADM --> API[Route Handlers protegidos]
  API --> SVC
  SVC --> REPO[Repositories / Drizzle ORM]
  REPO --> DB[(PostgreSQL / Neon)]
  SVC --> R2[Cloudflare R2 / AWS SDK / Sharp]
  SVC --> MAIL[Resend]
```

O site público, o CMS e os endpoints pertencem à mesma aplicação Next.js. O acesso administrativo depende de autorização independente da rede de origem. Não confiar no proxy isoladamente.

##### 3.2 Convenção de diretórios

```text
portfolio-miguel/
├── AGENTS.md
├── CLAUDE.md
├── README.md
├── .env.example
├── compose.yaml
├── package.json
├── package-lock.json
├── docs/
├── drizzle/
├── public/
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   ├── (admin)/
│   │   │   └── admin/
│   │   └── api/
│   ├── modules/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── motion/
│   ├── db/
│   ├── lib/
│   ├── hooks/
│   ├── providers/
│   ├── config/
│   └── styles/
└── tests/
```

Route groups não substituem proteção nem definem segmentos de URL. `app` contém composição de páginas, layouts, endpoints, loading/error/not-found; não deve acumular regras de negócio. `modules` reúne funcionalidades; `components` apenas elementos compartilhados de verdade; `db` contém conexão e schemas; `lib` integrações/utilitários; `config` valida configurações. Criar arquivos conforme necessidade; não produzir scaffolds vazios sem função.

Módulos: `home`, `profile`, `projects` (inclui tecnologias e cases), `blog` (inclui categorias/tags), `media`, `contact`, `messages`, `settings`, `dashboard`. Auth, banco, e-mail e storage são infraestrutura compartilhada. `profile` e `home` compartilham a identidade institucional versionada; não duplicar fontes de verdade.

Exemplo de módulo:

```text
modules/projects/
├── components/
├── hooks/
├── schemas/
├── server/
│   ├── projects.service.ts
│   └── projects.repository.ts
└── types.ts
```

- Componentes: apresentação e interação; hooks: consultas e mutações client-side; schemas: contratos Zod; services: regras e transações; repositories: operações Drizzle; types: tipos específicos.
- Dependência: UI/route → service → repository → DB; integração externa atrás de funções server-side. Evitar importações circulares e chamadas de uma camada inferior à UI. Reutilizar lógica pelo serviço; abstrações somente quando necessárias.

##### 3.3 Rotas e interfaces

| Público | Administrativo |
|---|---|
| `/`, âncoras `#sobre`, `#projetos`, `#artigos`, `#contato` | `/admin`, `/admin/home` |
| `/blog`, `/blog/[slug]` | `/admin/blog`, `/admin/blog/novo`, `/admin/blog/[id]`, `/admin/blog/categorias`, `/admin/blog/tags` |
| `/projetos/[slug]` (case disponível) | `/admin/projetos`, `/admin/projetos/novo`, `/admin/projetos/[id]` |
| `/contato` | `/admin/mensagens`, `/admin/mensagens/[id]`, `/admin/midias`, `/admin/configuracoes` |

Rotas/abas de tecnologias e assuntos e URL de preview protegido seguem a SPEC UX/UI; contratos HTTP exatos serão definidos por módulo, não congelados antecipadamente. Preferir endpoints administrativos claramente agrupados em `/api/admin/...`; contato público e leitura de mídias autorizadas em endpoints próprios. Não criar listagem independente `/projetos`.

##### 3.4 Comunicação e rendering

- Server Components First; páginas/layouts e conteúdo consultam serviços diretamente no servidor, sem HTTP para a própria aplicação.
- Client Components para interações, Motion/GSAP, editores, formulários, gestão de estado local e APIs do navegador. Manter limites de client pequenos; animações não bloqueiam leitura/navegação.
- Route Handlers para consultas/mutações efetuadas pelo cliente; serviços compartilhados. Server Actions não necessárias inicialmente. Toda operação Drizzle e credencial server-side; marcar módulos sensíveis como server-only.
- Route Handlers autenticam/autorizam quando necessário, validam parâmetros/body com Zod, chamam serviço e convertem resultado/erro em HTTP coerente. Nunca revelar SQL, stack trace, segredos ou rascunhos em respostas públicas. Validar parâmetros no servidor mesmo se já validados no cliente. Invalidar query keys afetadas após mutações.
- TanStack Query para consultas interativas do painel; React Hook Form + Zod para formulários; React Hooks para estado local; contexto React para tema; filtros e paginação compartilháveis na URL. Usar pt-BR, preparar traduções sem criar rotas multilíngues no MVP.
- Temas claros/escuros independentes entre público e CMS, persistentes, sem flash; sem terceiro modo no seletor. Respeitar prefers-reduced-motion. Site mobile-first, CMS desktop-first responsivo.

##### 3.5 Publicação, consistência e cache (RN-001–008, RN-077–084)

Rascunho independente da versão pública, sem histórico completo; publicar explicitamente em transação PostgreSQL. Autosave ao sair de campo/bloco, não a cada tecla. Rascunho incompleto permitido; validação integral para publicação. `revision` controla concorrência otimista; versão anterior de outra aba é rejeitada sem sobrescrita silenciosa. Publicar inclui alterações pendentes do editor e vínculos; não publicar sem resolver conflito de revisão. Duplicar cria nova identidade/slug e rascunho. Despublicar preserva a edição e última versão armazenada, mas remove acesso público; excluir definitivamente conforme confirmação e relações.

Começar privilegiando consistência, sem cache público de dados cuja revogação imediata não esteja assegurada. Usar cache apenas quando houver necessidade medida, com invalidadores após commits de publicação/despublicação/exclusão/alteração compartilhada. Identificar dependências (Home, listagens, detalhe, relacionados, sitemap, RSS, slug e mídias); falha de invalidação é rastreável e reconciliável, não rollback fictício de transação já commitada. Rascunhos, previews, mensagens e operações administrativas nunca em cache público compartilhado. Não fazer deploy para atualizar conteúdo. Não confiar em estado/cache client-side como fonte oficial de autorização.

##### 3.6 Identidade administrativa e proteção da origem

Cloudflare Access + Google com allowlist exclusiva de Miguel. Validar JWT do cabeçalho `Cf-Access-Jwt-Assertion` no servidor contra chaves de assinatura confiáveis e rotativas, emissor configurado, audiência do Access, expiração, nbf quando presente e identidade permitida. Não aceitar e-mail isolado nem domínio recebido como fonte de confiança. Falhar fechado se ausente, inválido ou não autorizado. Aplicar guard a todas as rotas, serviços administrativos, APIs, mutações e previews; não depender de sidebar, layout ou `proxy.ts` como único controle. Acesso direto ao domínio Vercel, preview ou caminho alternativo não pode contornar autorização. Validar origem de mutações e proteger contra CSRF; nunca expor chaves em `NEXT_PUBLIC_`, URL ou logs. Sem usuários, sessões, RBAC ou login próprios. Simulação de identidade somente em desenvolvimento local explicitamente ativado, impossível em preview/produção.

##### 3.7 Imagens e armazenamento (RN-062–070)

Bucket R2 privado; PostgreSQL armazena metadados e vínculos. Limite de 10 MB por original, até 10 uploads simultâneos; JPEG, PNG, WebP, AVIF. Como a função Vercel tem limite padrão de payload de 4,5 MB, o navegador envia diretamente ao R2 por URL PUT assinada e temporária emitida pelo servidor após autorização, para chave única de staging. Depois, solicitar finalização por identificador: backend verifica o objeto real, formato, dimensões, integridade e limite de bytes (não apenas MIME/extensão do cliente), processa com Sharp no runtime Node e grava versão otimizada de maior dimensão até 2560 px, sem ampliação desnecessária. Não disponibilizar staging ou arquivo não validado. Limitar recursos de decodificação e concorrência; testar no plano/runtime escolhido. A URL de upload não é autorização de leitura e não garante sozinha limite real de bytes; remover uploads inválidos/abandonados.

Metadados de mídia prontos e objeto otimizado devem existir antes do uso em conteúdo publicado; prevenir chave reutilizável e revogar disponibilidade por controle de vínculos. Mídia exclusiva de rascunho/preview só acessível por guard administrativo. Leitura pública somente com vínculo efetivamente publicado; URLs assinadas curtas quando necessárias, sem expor credenciais ou usar links expirados como canonical. Limitação: URL já emitida pode permanecer válida até expirar; revogação estrita exige caminho que revalide a autorização, não cache/URL permanente. Estratégia final de entrega e limites de resposta será validada na integração (9.1). Markdown usa IDs/referências internas de mídia estáveis; extrair referências do conteúdo validado, não regex isolada em URL arbitrária.

Limpeza automática após 30 dias sem vínculo, desde upload quando nunca usado ou remoção do último vínculo. Verificar referências diretas e adicionais em ambas as versões, inclusive SEO, catálogo, perfil e galerias. Novo vínculo cancela elegibilidade. Bloquear exclusão de mídia referenciada e proteger upload/processamento em andamento. Revalidar sob controle concorrente antes de iniciar exclusão (links e deleção devem cooperar com mesmo lock/transação/estado); operação idempotente e reconciliável, pois R2 e PostgreSQL não compartilham transação. Registrar falhas e evitar remover metadados antes de confirmar estado recuperável do objeto. Rotina e agendador definidos/testados em 9.10.

##### 3.8 Contato, e-mail e rich content

Formulário público com Zod (nome 2–100, e-mail válido até 254, assunto ativo, mensagem 10–3000), aviso de privacidade, antispam e rate limiting PostgreSQL com atualização atômica; idempotência evita duplicação. Identificador de limite com hash e política de expiração; não confiar em cabeçalho de IP arbitrário. Persistir antes de tentar Resend; erro da notificação não apaga mensagem nem induz reenvio; rastrear status e permitir reconciliação. Sem confirmação automática por e-mail ao visitante; resposta externa e marcação manual. Retenção manual com revisão periódica (não incluir mensagens na rotina de limpeza de mídias).

Markdown não confiável deve ser renderizado com sanitização, protocolos seguros e sem código arbitrário/HTML perigoso. Shiki e Mermaid reutilizados em blog/case; SVG/diagramas seguros, sem execução de scripts ou links indevidos. Reutilizar editor e biblioteca; não criar editor de cases separado.

##### 3.9 Ambientes

| Recurso | Desenvolvimento | Produção |
|---|---|---|
| Aplicação | localhost:3000 | Vercel |
| Banco | PostgreSQL Docker isolado | Neon PostgreSQL |
| ORM | Drizzle | Drizzle |
| Storage | Bucket R2 separado | Bucket R2 de produção |
| Auth | Simulação local explicitamente restrita | Cloudflare Access |
| E-mail | Simulado | Resend |
| Configuração | `.env.local` (ignorado) | Variáveis Vercel |
| Versionamento | Git | GitHub |

Sem infraestrutura permanente de homologação inicialmente. Preview isolado de dados e credenciais reais, guard fail-closed, sem envio real de e-mail por padrão. Configuração Zod validada e `.env.example` sem segredos; configuração de conexão compatível com ambiente e suporte a transações. Aplicar migrations em procedimento controlado, não em cada requisição nem automaticamente contra banco errado. Definir backup e ensaio de recuperação antes do lançamento. Plano Hobby condicionado à elegibilidade; não aprovar custos implicitamente.

#### 4. Etapa 5.3 — Modelagem de dados

##### 4.1 Convenções gerais

Inglês, nomes de tabelas no plural (mantido o nome aprovado `site_content` para o singleton), snake_case, UUID para identidades, TIMESTAMPTZ em UTC; apresentar datas em pt-BR/America/Sao_Paulo. Markdown como TEXT. JSONB apenas para estrutura flexível tipada; relacionamentos e invariantes críticas em colunas/FKs. Constraints PK, UNIQUE, CHECK, NOT NULL adequadas. Exclusão definitiva respeitando relações. Drizzle Kit, migrations e seeds. Campos de conteúdo podem ficar incompletos no rascunho; publicação exige validação integral.

Modelo de identidade estável + versões: no máximo um registro `draft` e um `published` por identidade; UNIQUE(identity_id, version_type). Estados de publicação propostos: draft, published, unpublished; `publication_status` é independente da existência de versão publicada armazenada. Salvar não muda o estado público. Datas de primeira e última publicação preservam significado; atualizar versão pública não reinicia a primeira data. Revisão inteira crescente por edição. Filtragem pública exige estado publicado e snapshot publicado, além das regras do módulo. O esquema abaixo é o modelo lógico aprovado, não DDL executável; precisão de tamanhos/defaults/enums/índices e nomes de constraints serão implementados e testados na Fase 08.

##### 4.2 Inventário das 20 tabelas

| Domínio | Tabelas | Total |
|---|---|---:|
| Site e configurações | site_content, site_content_versions, settings | 3 |
| Projetos e cases | projects, project_versions, technologies, project_version_technologies, case_studies, case_study_versions | 6 |
| Blog | posts, post_versions, categories, tags, post_version_tags | 5 |
| Mídias | media, media_references | 2 |
| Contato | contact_subjects, contact_messages | 2 |
| Infraestrutura | content_slugs, rate_limits | 2 |
| **Total** | | **20** |

```mermaid
erDiagram
  SITE_CONTENT ||--|{ SITE_CONTENT_VERSIONS : possui
  PROJECTS ||--|{ PROJECT_VERSIONS : possui
  PROJECTS ||--o| CASE_STUDIES : inclui
  CASE_STUDIES ||--|{ CASE_STUDY_VERSIONS : possui
  PROJECT_VERSIONS ||--o{ PROJECT_VERSION_TECHNOLOGIES : vincula
  TECHNOLOGIES ||--o{ PROJECT_VERSION_TECHNOLOGIES : reutiliza
  POSTS ||--|{ POST_VERSIONS : possui
  CATEGORIES ||--o{ POST_VERSIONS : classifica
  POST_VERSIONS ||--o{ POST_VERSION_TAGS : vincula
  TAGS ||--o{ POST_VERSION_TAGS : reutiliza
  MEDIA ||--o{ MEDIA_REFERENCES : vincula
  SITE_CONTENT_VERSIONS o|--o{ MEDIA_REFERENCES : usa
  PROJECT_VERSIONS o|--o{ MEDIA_REFERENCES : usa
  CASE_STUDY_VERSIONS o|--o{ MEDIA_REFERENCES : usa
  POST_VERSIONS o|--o{ MEDIA_REFERENCES : usa
  CONTACT_SUBJECTS ||--o{ CONTACT_MESSAGES : classifica
```

O desenho mostra relações principais; FKs diretas de capa, SEO, ícone, destaque e slugs estão discriminadas nas tabelas a seguir. As cardinalidades das versões são restritas a dois estados, não histórico ilimitado.

##### 4.3 Site, perfil e settings (3 tabelas)

**`site_content`** — identidade singleton institucional:

| Campo | Tipo |
|---|---|
| id | UUID PK |
| published_at | TIMESTAMPTZ nullable antes de publicar |
| created_at, updated_at | TIMESTAMPTZ |

**`site_content_versions`** — conteúdo publicado e rascunho da Home/perfil/configuração institucional:

| Campo | Tipo |
|---|---|
| id | UUID PK |
| site_content_id | UUID FK |
| version_type | ENUM draft/published |
| revision | INTEGER |
| profile, hero, about | JSONB |
| projects_section, articles_section, contact_section | JSONB |
| header, footer, seo, social_links | JSONB |
| profile_media_id, og_media_id | UUID FK media, opcionais conforme conteúdo |
| created_at, updated_at | TIMESTAMPTZ |

Schema Zod por seção; sem page_sections genérico ou editor de layouts. Ordem fixa, hero/header/footer permanentes; demais seções conforme RF-HOME. Campos de mídia importantes em FK, não somente JSONB, e referências adicionais rastreadas. `profile` é parte do site versionado, não tabela duplicada. Perfil/canais/SEO públicos sujeitos à publicação. Foto exclusivamente no Sobre mim.

**`settings`** — singleton de configuração operacional, sem senhas/tokens:

| Campo | Tipo |
|---|---|
| id | UUID PK |
| notification_email | VARCHAR |
| featured_post_id | UUID FK posts, nullable |
| created_at, updated_at | TIMESTAMPTZ |

Destaque manual explícito; sem promoção automática. Exibir apenas artigo publicado; não duplicar no destaque/listagem inicial. Tema do site e CMS persistido no navegador. Configurações privadas não aparecem na versão pública.

##### 4.4 Projetos, tecnologias e case studies (6 tabelas)

**`projects`** — identidade: id UUID PK; publication_status ENUM; first_published_at, last_published_at nullable; created_at, updated_at TIMESTAMPTZ.

**`project_versions`**:

| Campo | Tipo |
|---|---|
| id | UUID PK |
| project_id | UUID FK projects |
| version_type | ENUM draft/published |
| revision | INTEGER |
| name, slug | VARCHAR |
| description | TEXT |
| cover_media_id | UUID FK media |
| category, role | VARCHAR |
| year | SMALLINT |
| repository_url, demo_url | TEXT opcionais |
| is_featured, is_private | BOOLEAN |
| display_order | INTEGER |
| seo_title | VARCHAR |
| seo_description | TEXT |
| og_media_id | UUID FK media opcional |
| created_at, updated_at | TIMESTAMPTZ |

Nome, descrição, capa válida e pelo menos uma tecnologia obrigatórios para publicar. Destaque e ordem pertencem à versão; apenas publicados e destacados aparecem na Home, respeitando ordem/limite. Projeto privado pode ser apresentado sem links ou informações confidenciais; `is_private` não autoriza vazamento nem substitui publication_status.

**`technologies`**: id UUID PK; name, slug, category VARCHAR; icon_media_id UUID FK media; website_url TEXT opcional; created_at, updated_at TIMESTAMPTZ. Catálogo compartilhado; slug único; exclusão bloqueada se referenciada em qualquer versão.

**`project_version_technologies`**: project_version_id UUID FK; technology_id UUID FK; display_order INTEGER; PK composta (project_version_id, technology_id). Relação N:N vinculada à versão, não à identidade.

**`case_studies`**: id UUID PK; project_id UUID FK UNIQUE; publication_status ENUM; first_published_at, last_published_at nullable; created_at, updated_at TIMESTAMPTZ. Máximo um case opcional por projeto.

**`case_study_versions`**: id UUID PK; case_study_id UUID FK; version_type ENUM; revision INTEGER; content TEXT (Markdown); seo_title VARCHAR; seo_description TEXT; og_media_id UUID FK opcional; created_at, updated_at TIMESTAMPTZ. Herda informações e slug do projeto, sem slug separado; acesso somente se projeto e case publicados. Despublicar projeto preserva case e bloqueia rota. Excluir projeto remove seu case e relações próprias sem excluir mídias compartilhadas.

##### 4.5 Blog (5 tabelas)

**`posts`**: id UUID PK; publication_status ENUM; first_published_at, last_published_at nullable; created_at, updated_at TIMESTAMPTZ.

**`post_versions`**:

| Campo | Tipo |
|---|---|
| id | UUID PK |
| post_id | UUID FK posts |
| version_type | ENUM |
| revision | INTEGER |
| title, slug | VARCHAR |
| summary, content (Markdown) | TEXT |
| category_id | UUID FK categories |
| cover_media_id | UUID FK media, opcional |
| reading_time, word_count | INTEGER calculados |
| seo_title | VARCHAR |
| seo_description | TEXT |
| og_media_id | UUID FK media, opcional |
| created_at, updated_at | TIMESTAMPTZ |

Título, slug, resumo, categoria e conteúdo obrigatórios para publicar. Capa opcional com layout adaptado, imagem social independente. Tags opcionais. Related por categoria/tags somente publicados, sem o artigo atual. Ordenar por primeira publicação mais recente, desempate determinístico; publicação/republicação preserva primeira data. RSS e sitemap somente publicados.

**`categories`** e **`tags`**: cada uma com id UUID PK; name, slug VARCHAR (slug único por catálogo); created_at, updated_at TIMESTAMPTZ. Categoria principal única por artigo; bloquear exclusão quando não substituída/desvinculada validamente, sem invalidar artigo publicado. Remover tag não remove artigos; remover vínculos explicitamente conforme regra funcional.

**`post_version_tags`**: post_version_id UUID FK + tag_id UUID FK; PK composta. N:N por versão. Mudança de tags do rascunho não afeta publicada.

##### 4.6 Mídias (2 tabelas)

**`media`**:

| Campo | Tipo |
|---|---|
| id | UUID PK |
| storage_key | TEXT UNIQUE |
| original_filename, display_name, mime_type | VARCHAR |
| size_bytes | BIGINT |
| width, height | INTEGER |
| alt_text | TEXT |
| checksum | VARCHAR |
| status | ENUM de ciclo de upload/processamento/pronto/falha/exclusão |
| orphaned_at | TIMESTAMPTZ nullable |
| created_at, updated_at | TIMESTAMPTZ |

**`media_references`**:

| Campo | Tipo |
|---|---|
| id | UUID PK |
| media_id | UUID FK media |
| site_content_version_id | UUID FK nullable |
| project_version_id | UUID FK nullable |
| case_study_version_id | UUID FK nullable |
| post_version_id | UUID FK nullable |
| usage_type | ENUM |
| display_order | INTEGER |

CHECK exige exatamente um dos quatro proprietários. FKs explícitas, sem ID polimórfico sem integridade. Índices/restrições evitam vínculos duplicados indevidos conforme tipo/ordem e permitem múltiplas aparições quando necessário. Referências diretas de capa, SEO, perfil e ícone permanecem nas tabelas correspondentes e também contam na limpeza; referências adicionais abrangem Markdown/galerias. Alteração de Markdown e vínculos na mesma transação. Excluir conteúdo elimina relações próprias, nunca apaga arquivo ainda usado. Alt obrigatório para mídia informativa em publicação; vazio apenas decorativa. Referência a ícone de tecnologia no catálogo conta para retenção, mas só concede acesso público se derivar de conteúdo publicado.

##### 4.7 Contato e mensagens (2 tabelas)

**`contact_subjects`**: id UUID PK; name VARCHAR; is_active BOOLEAN; display_order INTEGER; created_at, updated_at TIMESTAMPTZ.

**`contact_messages`**:

| Campo | Tipo |
|---|---|
| id | UUID PK |
| name | VARCHAR(100) |
| email | VARCHAR(254) |
| subject_id | UUID FK contact_subjects |
| subject_snapshot | VARCHAR |
| message | TEXT |
| read_at, replied_at, archived_at | TIMESTAMPTZ nullable, independentes |
| notification_status | ENUM |
| notification_sent_at | TIMESTAMPTZ nullable |
| idempotency_key | UUID UNIQUE |
| created_at, updated_at | TIMESTAMPTZ |

Novas mensagens não lidas; status independentes, resposta manual. Assunto ativo validado no envio; snapshot preserva histórico em renome/desativação. Notificação somente depois de commit. Exclusão definitiva confirmada e retenção manual.

##### 4.8 Infraestrutura (2 tabelas)

**`content_slugs`**: id UUID PK; scope ENUM blog/projetos; slug VARCHAR; project_id UUID FK nullable; post_id UUID FK nullable; was_published BOOLEAN; created_at TIMESTAMPTZ. UNIQUE(scope, slug), slug normalizado. Reserva pertence à identidade, com escopo e vínculo coerentes; draft e published podem usar mesma reserva da mesma identidade. Slug nunca publicado e abandonado pode ser liberado; publicado anteriormente mantém reserva, mesmo após exclusão via registro sem proprietário como tombstone (não criar rota fantasma). Implementar CHECK de escopo/proprietário/tombstone e ações FK coerentes. Na troca efetivamente publicada, atualizar reserva/snapshot na mesma transação. URL antiga publicada e conteúdo ainda acessível → HTTP 301 direto ao slug público atual, não cadeia nem ciclo; não redirecionar slug somente rascunho ou destino indisponível. Despublicado/excluído → ausência apropriada sem revelar conteúdo. HTTP 301 é requisito funcional; verificar mecanismo do Next.js que efetivamente entregue 301, não substituir por 308 sem decisão.

**`rate_limits`**: id UUID PK; scope VARCHAR; identifier_hash VARCHAR; request_count INTEGER; window_started_at, expires_at TIMESTAMPTZ. Unicidade da chave de janela/escopo/identificador; incrementos atômicos, expiração e limpeza segura. Limites concretos e política de abuso a definir e testar no módulo de contato, sem Redis.

##### 4.9 Restrições e índices prioritários

- UNIQUE por identidade e version_type; CHECK valores e revisão válida; publicação exige conteúdo integral e FKs válidas, incluindo cardinalidade mínima de tecnologia, garantida transacionalmente no service quando não expressável por CHECK de linha.
- Singleton de site_content/settings; uma categoria principal por versão e um case por projeto. PK composta nas junções; FKs restritivas para dados compartilhados, CASCADE apenas em dependências próprias; destaque pode ser limpo ao excluir artigo. Slugs reservados e tombstones permanecem conforme 4.8.
- Publicação copia dados e vínculos completos para o slot published na transação; serviço verifica revisão/lock antes de alterar. Catálogos compartilhados são geridos por ações administrativas explícitas; mudanças em tags/categorias/tecnologias não podem quebrar conteúdo existente; não confundir edição do rascunho de um conteúdo com alteração global de um catálogo.
- Índices iniciais: status e primeira data de publicação de posts; destaque e ordem de project_versions e associação ao estado público; (scope, slug); mensagens por leitura/arquivamento/data; media por status/orphaned_at; FKs consultadas e expiração rate_limits. Avaliar planos reais antes de adicionar índices de busca especializados. Definir paginação e desempate determinístico no módulo específico.
- Sem tabelas users, sessions, roles, permissions, permissions_roles, experiences, comments, analytics, page_views, audit_logs genéricos, histórico completo, configurações de animação/Design System ou dashboard materializado. Indicadores derivados de dados reais.

#### 5. Etapa 5.4 — Plano de implementação aprovado

Sequência híbrida: fundação → interfaces navegáveis com dados simulados tipados → infraestrutura → integração vertical por módulo → refinamento → publicação. Dados simulados usam os contratos previstos e não simulam autenticação/persistência em produção. Não desenvolver todo o backend antes de validar visual nem deixar integrações para um único big bang. Animações fundamentais desde a construção visual; polimento ao final. Deploys preliminares permitidos com acesso seguro, dados isolados e elegibilidade da hospedagem; sem exposição de admin/desenvolvimento.

##### Fase 06 — Fundação

| Etapa | Entrega |
|---|---|
| 6.1 | Criar repositório GitHub e inicializar Next.js 16/React 19/TS strict com npm/Node 24 |
| 6.2 | Biome, TypeScript, scripts, lockfile, ignore, README e .env.example |
| 6.3 | Estrutura modular, AGENTS.md, CLAUDE.md, docs e limites server/client |
| 6.4 | Tailwind 4, shadcn/ui, Base UI |
| 6.5 | Tokens/identidade e tipografia conforme manual |
| 6.6 | Temas claro/escuro independentes |
| 6.7 | Componentes fundamentais e configuração de Motion/GSAP/CSS/SVG |
| 6.8 | PostgreSQL local via Docker Compose, sem credenciais reais no Git |
| 6.9 | Base de Vitest/RTL/Playwright/axe-core e GitHub Actions |

Gate 06: aplicação local inicia na porta 3000; lint, typecheck e build passam; estrutura modular e componentes fundamentais disponíveis; temas operacionais; Docker PostgreSQL acessível ao backend; CI inicial funcional. Docs carregados antes de implementar, nenhuma dependência fora da stack sem justificativa. Banco ainda sem integrações de domínio definitivas; provisionamento externo na fase 08. Próxima conversa começa aqui, não na Fase 07.

##### Fase 07 — Desenvolvimento visual

| Etapa | Entrega |
|---|---|
| 7.1 | Header, navegação, footer |
| 7.2 | Hero e elementos gráficos animados |
| 7.3 | Sobre mim |
| 7.4 | Projetos selecionados |
| 7.5 | Últimos artigos |
| 7.6 | Página blog |
| 7.7 | Leitura individual de artigo |
| 7.8 | Case study |
| 7.9 | Contato |
| 7.10 | Vazio, erro, loading, 404 |
| 7.11 | Layout admin, sidebar, header |
| 7.12 | Dashboard |
| 7.13 | Gerenciamento Home |
| 7.14 | Projetos e cases (tecnologias) |
| 7.15 | Blog, categorias e tags |
| 7.16 | Biblioteca de mídias |
| 7.17 | Mensagens/assuntos |
| 7.18 | Configurações |

Gate 07: experiência visual navegável e responsiva conforme UX/UI e manual, com mock tipado e claramente simulado; acessibilidade básica e animações principais; estados completos, sem falsos indicadores/publicação de dados fictícios em produção. Não criar autenticação fake em ambientes externos. Validar no desktop e celular; não construir fluxos descartáveis complexos apenas para simular backend.

##### Fase 08 — Infraestrutura e segurança

| Etapa | Entrega |
|---|---|
| 8.1 | Schema Drizzle |
| 8.2 | Migrations das 20 tabelas |
| 8.3 | Constraints, índices e relações |
| 8.4 | Seeds locais de desenvolvimento |
| 8.5 | Neon e conexão |
| 8.6 | Cloudflare Access + Google |
| 8.7 | JWT e proteção de todas as superfícies administrativas |
| 8.8 | R2 e buckets isolados |
| 8.9 | Resend |
| 8.10 | Configuração e separação dos ambientes |

Gate 08: migrations em banco local limpo verificadas; seeds isolados; conexão segura; autenticação válida e tentativas inválidas/diretas negadas; integrações provisionadas e configuradas sem vazar segredos; nenhum custo/serviço não autorizado. Antecipar apenas testes mínimos de viabilidade de serviços; integração real por módulo na fase 09.

##### Fase 09 — Integração funcional incremental

| Ordem | Módulo | Entrega de ponta a ponta |
|---|---|---|
| 9.1 | Mídias | Upload direto, validação, Sharp, R2 privado, metadados, referências, seletor e acesso autorizado |
| 9.2 | Perfil e configurações | Dados profissionais, redes, SEO, configurações operacionais; edição institucional versionada |
| 9.3 | Projetos e tecnologias | CRUD, catálogo, ordem, destaque, rascunho/publicação e slugs |
| 9.4 | Blog | Categorias/tags, CodeMirror, preview Markdown/Shiki/Mermaid, publicação, related, filtros/paginação |
| 9.5 | Case studies | Editor compartilhado, galeria/lightbox, diagramas, preview e publicação independente |
| 9.6 | Home | Conteúdo, visibilidade, publicação e módulos publicados |
| 9.7 | Contato e mensagens | Validação, antispam, rate limit, idempotência, persistência, Resend, administração |
| 9.8 | Dashboard | Indicadores e dados recentes reais |
| 9.9 | SEO e compartilhamento | Metadata, canonical, Open Graph, Twitter Cards, JSON-LD, RSS, sitemap, robots, 301 |
| 9.10 | Rotinas | Limpeza automática de órfãs após 30 dias, uploads pendentes, reconciliação, expiração de limites e tratamento de falhas |

Ciclo por módulo: interface existente → schema/validação → repository → service → Route Handler quando necessário → integração frontend → testes/aceite. Substituir mocks por dados reais; verificar leitura/escrita, erros, permissões, responsividade, integridade, publicação e vínculos. Não avançar com módulo parcialmente integrado, salvo dependência explicitamente planejada (p.ex. rotina agendada em 9.10, mas proteção de arquivos em 9.1). Gate 09: todas as funções essenciais MVP reais, sem mocks de domínio em produção, aceite integrado conforme regra funcional.

##### Fase 10 — Refinamento e qualidade

| Etapa | Entrega |
|---|---|
| 10.1 | Refinamento visual |
| 10.2 | Motion/GSAP e microinterações |
| 10.3 | Transições elaboradas entre páginas públicas |
| 10.4 | Responsividade e toque |
| 10.5 | Acessibilidade WCAG 2.2 AA como meta |
| 10.6 | Performance e Core Web Vitals |
| 10.7 | Revisão de segurança |
| 10.8 | Testes integrados e E2E |
| 10.9 | Conteúdo real e validação |

Metas de Core Web Vitals: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1; metas, não resultados. Medir em condições representativas, documentar ambiente e limitações (INP real requer interações/telemetria de campo, não inferir a partir de um Lighthouse isolado). Reduzir JS e layouts deslocados, otimizar imagens, evitar builders/pacotes desnecessários e loops animados pesados. Preservar movimento reduzido, foco e leitura; CMS sem animação decorativa. Gate 10: regressões resolvidas, testes relevantes passam, desempenho e acessibilidade medidos, falhas documentadas e aprovadas antes de lançar.

##### Fase 11 — Publicação

Configurar Vercel definitivamente e verificar elegibilidade Hobby, domínio/DNS, Cloudflare Access, migrations controladas em produção, conteúdo real, integrações, backup/recuperação, SEO/indexação e checklist. Previews podem existir antes, sem dados reais nem bypass de segurança. Gate 11: aplicação pública funcional no domínio, admin protegido inclusive na origem, dados íntegros, formulário persiste/notifica conforme regra, SEO somente publicados, procedimento de backup/recuperação verificado, deploy automatizado e limitações conhecidas registradas. Não lançar se segurança/consistência críticas falharem.

#### 6. Testes, CI/CD e definição de pronto

Evitar testes sem objetivo. Biome (lint/formatação), tsc (tipos), Vitest (regras/serviços), RTL (componentes críticos), Playwright (E2E), axe-core (acessibilidade), Lighthouse (performance). Testes acompanham cada módulo; fase 10 amplia integração e verifica qualidade global. Scripts npm com nomes consistentes, lockfile e `npm ci` na CI. GitHub Actions verifica lint, tipo, testes pertinentes e build; deploy automatizado condicionado às verificações e ambientes apropriados. Não desabilitar teste para mascarar regressão. Seeds e DB de testes isolados; mocks de R2/Resend para casos controlados e testes de integração no ambiente autorizado quando necessários.

| Caso prioritário | Aceite |
|---|---|
| Público/rascunho | Alterar rascunho, capa, slug e relações sem alterar qualquer saída pública; publicar atualiza tudo sem deploy |
| Concorrência | Revisão obsoleta não sobrescreve; publicação considera conteúdo pendente |
| Despublicar/excluir | Case indisponível quando projeto despublicado; sem dados privados ou links quebrados |
| Slug | 301 direto para destino vigente; sem cadeia/ciclo; rascunhos não redirecionam; reserva histórica |
| Mídias | Tipo/tamanho real verificados; 10 MB direto R2; buckets privados; vínculo em rascunho preserva; corrida de limpeza não remove objeto em uso |
| Auth | Requisição admin, API e preview sem identidade ou com JWT inválido, expirado, outra audiência/emissor ou e-mail negado falha; origem Vercel não contorna |
| Contato | Validação e limite atômico; uma persistência por chave; Resend falha sem perder mensagem; assunto histórico preservado |
| Markdown | Sem código arbitrário ou URLs perigosas; conteúdo seguro, tabelas, diagramas, blocos de código, imagens |
| Blog | Filtros URL, artigos sem capa, destaque, relacionados, RSS e sitemap somente publicados |
| UX | Temas independentes sem flash, teclado/foco, toque/mobile, reduced motion, estados claros |
| Desempenho | Medir metas, documentar páginas/dispositivo/condições e corrigir gargalos relevantes |
| Deploy | Migração controlada, isolamento, verificação de backup e de recuperação |

Cada etapa deve ter: escopo cumprido; requisitos rastreáveis; código revisável; verificações pertinentes executadas com resultados reais; segurança e dados preservados; sem mudança lateral; documentação atualizada quando pertinente. Se teste não puder rodar, informar razão e consequência; não declarar sucesso fictício.

#### 7. Fluxo de trabalho com agentes

1. Ler os quatro documentos de referência e instruções do repositório antes de iniciar. Confirmar estado real e dependências, sem reabrir decisões aprovadas.
2. Apresentar plano curto quando houver decisão relevante; implementar somente escopo autorizado. Utilizar npm, não pnpm/yarn/bun.
3. Reutilizar componentes, schemas e serviços; não introduzir mudanças laterais, bibliotecas redundantes, padrões genéricos prematuros ou recursos fora do MVP.
4. Executar as verificações pertinentes; comunicar testes efetivamente executados, resultados, falhas, arquivos criados/modificados, alterações em dependências/infra e limitações.
5. Registrar decisões não previstas com impacto e documentação pertinente. Aguardar aprovação para avançar de fase; não solicitar autorização para cada função/componente. Não realizar ações externas com custo, credenciais de produção ou publicação não autorizada.
6. Manter um único arquivo de especificação técnica e os três documentos complementares; instruções de AGENTS.md/CLAUDE.md devem apontar para eles e evitar copiar fontes de verdade de maneira divergente.

#### 8. Registro de decisões e esclarecimentos de consolidação

| Etapa | Decisão |
|---|---|
| 5.1 | Stack tecnológica aprovada integralmente, incluindo Biome, testes e GitHub Actions/deploy automatizado |
| 5.2 | Dez decisões de arquitetura aprovadas integralmente: monólito, diretórios, camadas, acesso a dados, RSC, estado, publicação, auth, R2 e ambientes |
| 5.3 | Dez decisões de modelagem aprovadas integralmente: convenções, versão, site, projetos, blog, mídias, mensagens, infraestrutura, integridade e escopo de 20 tabelas |
| 5.4 | Roadmap 06–11, testes e fluxo de trabalho aprovados integralmente; consolidar um arquivo técnico |

Esclarecimentos de engenharia desta consolidação, derivados das regras já aprovadas (não novos recursos): isolamento dos previews, fail-closed de auth, slug histórico com tombstone, preservação do HTTP 301, revisão/ordem de publicação, autorização de mídia por vínculo e limites de URL assinada, reconciliação de efeitos externos, distinção entre metas e medidas de desempenho. A especificação UX/UI existente foi incluída entre as referências complementares. O modelo de 20 tabelas é lógico; se restrições/suporte a transações, storage seguro ou requisitos funcionais exigirem mudança estrutural, documentar e validar antes de alterar o escopo aprovado. Não congelar prematuramente detalhes como contratos HTTP por módulo, tamanhos SQL opcionais, fórmula de leitura, parâmetros de rate limiting, TTL das URLs, algoritmo de related, cron, política de backup ou budgets por rota; defini-los de forma objetiva na fase aplicável, sem violar regras anteriores. Validar versões, limites, condições de hospedagem e disponibilidade reais antes de provisionar.

Referências técnicas consultadas nas decisões de arquitetura/modelagem (revalidar comportamento durante implantação):

- Next.js, Backend for Frontend: https://nextjs.org/docs/app/guides/backend-for-frontend
- Next.js, Server and Client Components: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Next.js, cache invalidation: https://nextjs.org/docs/app/api-reference/functions/revalidateTag
- Cloudflare Access, Validate JWTs: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
- Cloudflare R2, Presigned URLs: https://developers.cloudflare.com/r2/api/s3/presigned-urls/
- Vercel Functions, limitações: https://vercel.com/docs/functions/limitations
- PostgreSQL, constraints: https://www.postgresql.org/docs/current/ddl-constraints.html

#### 9. Encerramento e início da implementação

**Fase 05 concluída — 100% das quatro etapas aprovadas.**

Próxima fase: **06 — Fundação do projeto**, iniciando pela Etapa 6.1: criação/validação do repositório, inicialização Next.js 16 + React 19 + TypeScript e configuração Node.js 24/npm. Em seguida seguir 6.2–6.9; entrar na Fase 07 após o Gate 06 aprovado. Não reabrir planejamento geral nem começar integrações antes do momento previsto. Nenhum repositório, código de aplicação ou serviço de produção foi criado por esta consolidação.

---

## Encerramento da SPEC Master

Planejamento técnico concluído. A SPEC Master é uma consolidação, não um relatório de implementação. O próximo trabalho é **Fase 06 — Fundação do projeto**, iniciando por 6.1 e observando o Gate 06. Os documentos originais permanecem intactos; esta é a referência central de execução.
