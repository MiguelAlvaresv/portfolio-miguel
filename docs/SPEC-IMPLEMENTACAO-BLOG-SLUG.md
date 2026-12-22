# SPEC — Implementação da página individual do blog

**Projeto:** Portfólio Miguel Alvares  
**Rota:** `/blog/[slug]`  
**Escopo:** página pública de leitura de artigos  
**Status:** pronta para execução

## 1. Objetivo

Implementar a página individual de artigos com uma experiência editorial voltada à leitura de conteúdo técnico. O visual deve ser profissional, coerente com o restante do portfólio e adequado a textos extensos, exemplos de código e documentação de engenharia de software.

Esta especificação é independente da SPEC MASTER. Não utilizar aquele documento como referência ou requisito adicional. A implementação deve partir do código atual e das decisões descritas neste arquivo.

## 2. Arquitetura e componentes

Manter o monólito modular e a organização existentes. Antes de escrever código, localizar a rota pública do blog, os serviços de artigos, o schema do banco, os componentes compartilhados, os tokens e as convenções de testes.

| Camada | Base existente a reutilizar |
| --- | --- |
| Aplicação | Next.js 16, React 19, TypeScript, App Router |
| Dados | PostgreSQL, Drizzle ORM e camada de serviços/repositórios existente |
| UI | Tailwind CSS 4, shadcn/ui e Base UI |
| Identidade | Temas claro/escuro, tokens azuis, Space Grotesk, Geist e Geist Mono |
| Movimento | Motion, GSAP e CSS, somente quando necessários |
| Conteúdo | Markdown, React Markdown, Shiki e Mermaid, conforme a estrutura já adotada |
| Mídia | Componente de imagem e estratégia de Cloudflare R2 existentes |
| Ferramentas | npm e comandos de validação já disponíveis no projeto |

- Não reinstalar bibliotecas ou criar abstrações paralelas se a solução existente atender.
- Se algum renderizador planejado ainda não existir, criar apenas a integração necessária, com as bibliotecas acima, seguindo as convenções locais.
- Priorizar Server Components para consulta e renderização do conteúdo. Isolar em Client Components apenas as interações que precisam do navegador (por exemplo: sumário ativo, copiar código e eventual diagrama interativo).
- Não inventar nomes de tabelas, campos, arquivos ou serviços: adaptar ao código real.
- Não fazer nova migração por conveniência. Se uma informação indispensável não existir no modelo, comunicar a lacuna e propor a menor correção necessária antes de alterar o schema.
- Reaproveitar o header, o footer, o container público, os botões/links, os estados de interface, as fontes e os tokens de tema já implementados.
- Não alterar o layout das páginas anteriores, nem o painel administrativo, nesta entrega.

## 3. Organização visual

### 3.1. Ordem das seções

1. Header global existente.
2. Navegação de retorno ao blog (breadcrumb: Blog / Artigo atual).
3. Cabeçalho editorial do artigo.
4. Capa opcional.
5. Corpo do artigo e sumário.
6. Artigos relacionados, quando houver.
7. Footer global existente.

### 3.2. Cabeçalho editorial

Apresentar uma única hierarquia de leitura:

- Categoria, quando cadastrada.
- Título do artigo, como único H1 da página.
- Descrição/resumo, quando disponível.
- Data de publicação e tempo estimado de leitura.
- Capa, quando cadastrada e válida.

Usar uma tipografia expressiva e espaçamento generoso, mantendo alinhamento com o conteúdo. Não repetir o nome e a foto do autor no topo: trata-se de um blog pessoal. Não adicionar textos promocionais, CTAs de contato ou badges decorativos.

A ausência de capa não pode gerar espaço vazio, imagem substituta artificial ou alteração negativa do layout.

### 3.3. Composição desktop

O corpo utiliza duas regiões: coluna principal de leitura e sumário lateral à direita. O cabeçalho pode ocupar a largura útil do container, mantendo o título e a descrição em largura confortável.

```text
┌─────────────────────────────────────────────────────┐
│ Header global                                       │
├─────────────────────────────────────────────────────┤
│ Blog / Artigo atual                                 │
│ Categoria                                           │
│ Título do artigo                                    │
│ Descrição                                           │
│ Data · tempo de leitura                             │
│ [Imagem de capa, se houver]                         │
├─────────────────────────────────────────────────────┤
│ Conteúdo Markdown                │ Neste artigo     │
│ H2 Introdução                    │ Introdução      │
│ Texto...                         │ Arquitetura      │
│ H2 Arquitetura                   │ Implementação    │
│ Exemplo de código                │ Conclusão        │
│ H2 Implementação                 │                 │
│ ...                              │ sumário sticky  │
├─────────────────────────────────────────────────────┤
│ Artigos relacionados (quando disponíveis)           │
│ Footer global                                       │
└─────────────────────────────────────────────────────┘
```

- Coluna de leitura com aproximadamente 65–80 caracteres por linha, sem comprimir tabelas e blocos de código.
- Sumário lateral com largura suficiente para títulos longos, ancorado durante a rolagem e limitado ao corpo do artigo.
- Compensar a altura do header fixo no sticky e nos destinos das âncoras.
- Fundo, bordas e superfícies devem usar os tokens existentes. Evitar cards envolvendo cada parágrafo ou seção.
- Priorizar estabilidade visual durante a leitura.

### 3.4. Tablet e mobile

- Passar para uma coluna quando não houver espaço para manter o sumário lateral e o texto legível.
- Exibir o sumário recolhível antes do conteúdo, com o componente de disclosure/accordion existente, caso disponível.
- O título deve quebrar naturalmente, sem overflow.
- Imagens e diagramas não podem ultrapassar a largura do conteúdo.
- Tabelas e códigos extensos podem ter rolagem horizontal própria; a página como um todo não.
- Preservar alvos de interação, navegação por teclado e contraste em ambos os temas.

## 4. Dados e roteamento

### 4.1. Consulta pública

- Buscar pelo slug mediante a camada de dados já existente, preferencialmente no servidor sem uma requisição HTTP interna desnecessária.
- Retornar somente a versão publicada e autorizada para exibição pública. Nunca retornar rascunhos por engano.
- Exibir título, resumo, data, categoria, capa e Markdown a partir das fontes de dados existentes.
- Calcular o tempo de leitura de forma determinística, reutilizando o utilitário existente; se não houver, usar uma estimativa simples de 200 palavras por minuto, arredondada para cima e com mínimo de um minuto. Desconsiderar marcações de formatação e metadados.
- Reutilizar a política de cache/revalidação já adotada para artigos publicados. Não criar infraestrutura de cache adicional.

### 4.2. Slugs

- Rota canônica: `/blog/[slug]`.
- Preservar os slugs existentes e sua unicidade; não regenerar slugs durante a leitura.
- Slug inexistente, artigo não publicado ou indisponível: responder com o fluxo 404 existente do Next.js.
- Se houver mecanismo implementado para histórico de slugs, redirecionar permanentemente o slug antigo para o atual somente quando o destino estiver publicado.
- Se o histórico ainda não existir, registrar essa lacuna no retorno da execução; não criar tabela ou fluxo administrativo neste escopo.
- Garantir consistência dos links da listagem e dos artigos relacionados.

### 4.3. Metadados

Usar o mecanismo de metadados do projeto para título, descrição, URL canônica e Open Graph. Incluir imagem social quando disponível, ou fallback padrão existente. Não publicar metadados de rascunhos. Reutilizar eventual estrutura existente de dados estruturados para artigos; não introduzir uma nova infraestrutura de SEO.

## 5. Renderização Markdown

O conteúdo é o foco da página. Estilizar o renderizador com os tokens de tema e uma hierarquia tipográfica consistente.

| Elemento | Comportamento |
| --- | --- |
| Parágrafos | Leitura confortável, espaçamento vertical e links distinguíveis |
| H2–H6 | Hierarquia semântica, IDs estáveis e distância do header fixo |
| Listas | Marcadores e numeração com recuo adequado |
| Links | Estados hover/focus visíveis; URLs e protocolos validados |
| Imagens | Responsivas, texto alternativo quando informado e legenda se suportada |
| Citações | Destaque tipográfico discreto |
| Tabelas | Cabeçalhos semânticos, contraste e região de rolagem em telas estreitas |
| Código inline | Fonte monoespaçada e contraste adequado |
| Blocos de código | Shiki, linguagem quando informada e botão de copiar |
| Mermaid | Diagramas legíveis, com fallback em texto/código se falharem |
| Divisores | Separação visual discreta |

- O H1 pertence ao cabeçalho. A autoria do conteúdo deve utilizar H2 como nível inicial de seção; tratar eventual H1 importado de modo consistente, sem duplicar o H1 semântico.
- Reutilizar pipeline Markdown existente. Garantir que HTML bruto e conteúdo ativo não sejam executados sem sanitização explícita; não habilitar HTML bruto se não houver necessidade.
- Validar protocolos de links/imagens e manter Mermaid sem execução de scripts ou HTML não confiável.
- Falhas em destaque de sintaxe ou diagramas não devem impedir a leitura do restante do artigo.
- O botão de copiar deve copiar apenas o código e oferecer feedback real de sucesso/erro acessível. Não incluir números de linha no clipboard.
- Evitar carregar Shiki/Mermaid no cliente quando a execução no servidor ou o carregamento sob demanda existente atender.

## 6. Sumário (TOC)

- Gerar automaticamente a partir de H2 e H3 efetivamente renderizados, na ordem do documento.
- Os IDs das âncoras devem ser determinísticos, incluindo tratamento de acentos e títulos repetidos; usar a mesma fonte de IDs no sumário e no conteúdo.
- Clique no item navega para a seção correspondente e mantém o comportamento nativo de âncoras/URL.
- Destacar seção ativa quando o recurso couber no modelo atual, usando uma única estratégia de observação eficiente; evitar listeners de scroll redundantes.
- Ao abrir uma URL com fragmento, a seção correta deve ficar visível abaixo do header.
- Permitir navegação por teclado e foco visível.
- Não renderizar sumário vazio nem reservar sua coluna quando não houver títulos elegíveis.
- Em mobile, exibir sumário acessível e recolhível; não criar um painel flutuante que cubra o texto.

## 7. Artigos relacionados

- Ao final, exibir até três artigos publicados da mesma categoria, se existirem, excluindo o artigo atual e priorizando os mais recentes.
- Reaproveitar a representação editorial do blog adaptada a uma área compacta (título, metadado útil e link).
- Ocultar a seção se não houver resultados. Sem recomendações por IA, algoritmos de similaridade ou carrossel.
- Incluir retorno ao blog em local acessível, reutilizando a navegação já existente.

## 8. Movimento e identidade

O site deve continuar vivo, mas a experiência de leitura exige sobriedade.

- Entrada sutil do cabeçalho editorial, sem atrasar a disponibilidade do conteúdo.
- Microinterações nos links, botões e item ativo do sumário.
- Transições do tema de acordo com a implementação global.
- Não animar continuamente o texto, interferir na seleção, deslocar seções após o carregamento ou bloquear a rolagem.
- Não introduzir novo background animado exclusivo para esta rota. Reutilizar a identidade existente com tratamento discreto; a leitura permanece em primeiro plano.
- Respeitar `prefers-reduced-motion`, incluindo a rolagem até âncoras.
- Sem novas bibliotecas para animações.

## 9. Estados e acessibilidade

- Conteúdo carregado: página editorial completa.
- Busca de slug inválido ou não público: 404.
- Ausência de categoria, resumo ou capa: não renderizar o elemento correspondente.
- Ausência de headings: esconder sumário.
- Falha de infraestrutura: usar error boundary/estado de erro do projeto, sem confundir com artigo inexistente.
- Carregamento: aproveitar o padrão da rota pública, evitando skeleton excessivo.
- Acessibilidade: landmarks, hierarquia de títulos, controles com nomes acessíveis, foco visível, contraste, links distinguíveis e navegação por teclado.
- Usar formatação de data pt-BR e preservar o significado da data de publicação.

## 10. Validação e critérios de aceite

Executar os comandos npm existentes de lint, typecheck, testes e build. Utilizar os padrões de teste já presentes. Não criar uma nova infraestrutura de testes.

### Checklist funcional

- [ ] `/blog/[slug]` exibe corretamente um artigo publicado.
- [ ] Artigo inexistente e rascunho não produzem conteúdo público.
- [ ] Slug antigo redireciona corretamente, caso o mecanismo já exista.
- [ ] Artigo com e sem capa possui composição adequada.
- [ ] Markdown com títulos, listas, links, imagens, citações e tabelas é renderizado corretamente.
- [ ] Blocos de código são legíveis nos dois temas e o botão de copiar funciona.
- [ ] Mermaid válido é renderizado e diagrama inválido tem fallback sem quebrar a página.
- [ ] Sumário corresponde aos headings e não cria âncoras duplicadas.
- [ ] Âncoras, fragmentos na URL, seção ativa e comportamento do header fixo funcionam.
- [ ] Artigo sem headings não exibe sumário vazio.
- [ ] Artigos relacionados não exibem o artigo atual nem conteúdo não publicado.
- [ ] Metadados e links canônicos refletem o artigo público.
- [ ] Nenhum dado de rascunho aparece no HTML ou nos metadados públicos.
- [ ] Header, footer e listagem `/blog` continuam funcionando.

### Checklist visual

- [ ] Verificar desktop, tablet e mobile em navegador.
- [ ] Verificar tema claro e escuro.
- [ ] Verificar título longo, linhas de código extensas e tabela larga.
- [ ] Não há overflow horizontal da página ou elementos sobrepostos.
- [ ] Verificar navegação por teclado, foco e preferência de movimento reduzido.
- [ ] Executar o mecanismo de acessibilidade já disponível no projeto, quando existente.

Usar dados locais de teste, incluindo um artigo técnico extenso e um artigo simples sem mídia. Não publicar dados fictícios nem acessar banco de produção para validar a interface.

## 11. Fora de escopo

- Reformulação da página `/blog` ou das páginas existentes.
- Criação ou reformulação do painel administrativo e do editor.
- Comentários, curtidas, newsletter, compartilhamento avançado e analytics novos.
- Criação de uma nova arquitetura, design system ou serviços de infraestrutura.
- Alterações na modelagem não necessárias à leitura pública.
- Implementação dos projetos e estudos de caso.
- Commit, push ou deploy sem aprovação.

## 12. Entrega do agente

Implementar somente o escopo deste documento e manter a solução proporcional ao tamanho do projeto. Remover eventuais implementações substituídas apenas quando comprovadamente não utilizadas. Não executar refatorações generalizadas.

Ao terminar, informar objetivamente:

1. O que foi implementado.
2. Arquivos criados ou modificados.
3. Componentes e serviços reutilizados.
4. Comandos executados e resultados reais.
5. Validações visuais realizadas em ambos os temas e nos diferentes tamanhos de tela.
6. Lacunas do modelo atual ou itens não verificados, sem declarar como concluídos os testes não realizados.

Aguardar validação visual do Miguel antes de commit ou deploy.
