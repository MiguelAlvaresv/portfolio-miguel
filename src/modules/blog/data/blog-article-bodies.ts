import type { BlogCover } from "@/modules/blog/types";

const technicalCover: BlogCover = {
  src: "/blog/capa-artigo-tecnico.png",
  alt: "Composição geométrica azul sobre fundo grafite, usada como capa simulada do artigo.",
  width: 1600,
  height: 900,
};

const shortBody = (focus: string) => `## Contexto

Texto simulado para validar a leitura pública de ${focus}. O conteúdo existe apenas nesta etapa visual.

## Encerramento

A listagem e a página individual compartilham o mesmo slug publicado.`;

export const blogArticleBodies: Record<
  string,
  { contentMarkdown: string; cover: BlogCover | null }
> = {
  "post-01": {
    cover: technicalCover,
    contentMarkdown: `# Título importado que não deve duplicar o H1

## Introdução

Este artigo simulado descreve limites de módulo em um monólito. O texto percorre leitura, sumário, código, tabela e diagrama para validar a página pública.

A coluna principal precisa acomodar parágrafos, listas e links como [a listagem do blog](/blog). Um protocolo inseguro como [este exemplo](javascript:alert(1)) deve ser neutralizado na renderização.

Em um portfólio editorial, o artigo publicado é a única versão visível. A listagem aponta para o slug estável, e a página individual reconstitui título, resumo, data, categoria, capa opcional e o Markdown correspondente. Essa separação evita que um rascunho de edição vaze para a leitura pública.

Quando o conteúdo cresce, a hierarquia tipográfica segura o ritmo: seções em H2, detalhes em H3 e parágrafos com largura confortável. O sumário acompanha só os títulos efetivamente renderizados.

## Arquitetura

O serviço público consulta apenas a versão publicada. Rascunhos permanecem fora da rota.

A consulta acontece no servidor, sem uma volta HTTP interna. O mesmo catálogo alimenta a listagem e a leitura, então um slug da lista precisa abrir o artigo correspondente. Se o slug não existir, ou se o texto ainda for rascunho, a resposta segue o fluxo de não encontrado.

### Contratos

- A página busca o artigo pelo slug.
- O Markdown é renderizado no servidor.
- Falhas de destaque ou diagrama não interrompem o restante do texto.

\`\`\`ts
export function getPublishedPostBySlug(slug: string) {
  return catalog.posts.find((post) => post.slug === slug && post.publicationStatus === "published") ?? null;
}
\`\`\`

Uma linha longa de código precisa rolar só dentro do bloco: \`const caminhoPublicado = "/blog/artigo-simulado-limites-de-modulo?origem=listagem&revisao=composicao-editorial-muito-extensa-para-validar-overflow";\`

## Implementação

| Camada | Responsabilidade | Observação para telas estreitas |
| --- | --- | --- |
| Rota | Metadados e 404 | Sem regra de negócio |
| Serviço | Artigo publicado e relacionados | Sem rascunho |
| Interface | Leitura, sumário e código | Sem overflow da página |

> A leitura permanece estável: o texto não se desloca depois do carregamento.

![Capa simulada reutilizada no corpo do artigo](/blog/capa-artigo-tecnico.png)

\`\`\`mermaid
flowchart LR
  Listagem --> Artigo
  Artigo --> Relacionados
\`\`\`

\`\`\`mermaid
isto nao e um diagrama valido
\`\`\`

## Conclusão

Os identificadores do sumário acompanham os títulos renderizados, inclusive quando o título se repete.

## Conclusão

Segundo bloco com o mesmo título, usado para conferir âncoras distintas.
`,
  },
  "post-02": {
    cover: technicalCover,
    contentMarkdown: shortBody("um artigo com capa"),
  },
  "post-03": {
    cover: null,
    contentMarkdown: shortBody("contratos de serviço"),
  },
  "post-04": {
    cover: null,
    contentMarkdown: shortBody("estados de interface"),
  },
  "post-05": {
    cover: null,
    contentMarkdown: `Texto simulado curto para validar a leitura sem capa, sem mídia e sem títulos de seção.

Um segundo parágrafo mantém o ritmo editorial e confirma que o sumário some quando não há H2 ou H3.`,
  },
  "post-06": {
    cover: null,
    contentMarkdown: shortBody("formulários acessíveis"),
  },
  "post-07": {
    cover: null,
    contentMarkdown: shortBody("um artigo recente"),
  },
  "post-08": {
    cover: null,
    contentMarkdown: shortBody("paginação no servidor"),
  },
  "post-09": {
    cover: null,
    contentMarkdown: shortBody("leitura progressiva"),
  },
  "post-10": {
    cover: null,
    contentMarkdown:
      "Rascunho simulado. Este Markdown não pode aparecer na rota pública.",
  },
};
