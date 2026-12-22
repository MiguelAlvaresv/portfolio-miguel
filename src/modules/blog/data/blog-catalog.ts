import { blogArticleBodies } from "@/modules/blog/data/blog-article-bodies";
import type { BlogCatalog, BlogPost } from "@/modules/blog/types";

const catalogPosts: Array<Omit<BlogPost, "contentMarkdown" | "cover">> = [
  {
    id: "post-01",
    publicationStatus: "published",
    firstPublishedAt: "2026-03-18",
    lastPublishedAt: "2026-03-18",
    title: "Artigo simulado sobre limites de módulo",
    slug: "artigo-simulado-limites-de-modulo",
    summary:
      "Texto simulado para validar a listagem editorial e a busca por título.",
    categoryId: "cat-arquitetura",
    readingTime: 8,
    wordCount: 1420,
  },
  {
    id: "post-02",
    publicationStatus: "published",
    firstPublishedAt: "2026-03-12",
    lastPublishedAt: "2026-03-12",
    title: "Artigo simulado com capa na home",
    slug: "artigo-simulado-com-capa-na-home",
    summary:
      "Resumo simulado alinhado ao card da home, usado aqui sem imagem na listagem do blog.",
    categoryId: "cat-notas",
    readingTime: 6,
    wordCount: 980,
  },
  {
    id: "post-03",
    publicationStatus: "published",
    firstPublishedAt: "2026-02-27",
    lastPublishedAt: "2026-02-27",
    title: "Artigo simulado sobre contratos de serviço",
    slug: "artigo-simulado-contratos-de-servico",
    summary:
      "Descrição simulada de um texto sobre regras de negócio fora da camada de rotas.",
    categoryId: "cat-arquitetura",
    readingTime: 7,
    wordCount: 1210,
  },
  {
    id: "post-04",
    publicationStatus: "published",
    firstPublishedAt: "2026-02-14",
    lastPublishedAt: "2026-02-14",
    title: "Artigo simulado sobre estados de interface",
    slug: "artigo-simulado-estados-de-interface",
    summary:
      "Resumo simulado para exercitar metadados, hierarquia tipográfica e o link de leitura.",
    categoryId: "cat-interfaces",
    readingTime: 5,
    wordCount: 860,
  },
  {
    id: "post-05",
    publicationStatus: "published",
    firstPublishedAt: "2026-02-02",
    lastPublishedAt: "2026-02-02",
    title: "Artigo simulado sem capa",
    slug: "artigo-simulado-sem-capa",
    summary:
      "Resumo simulado para o layout tipográfico, sem espaço reservado para imagem.",
    categoryId: "cat-notas",
    readingTime: 4,
    wordCount: 640,
  },
  {
    id: "post-06",
    publicationStatus: "published",
    firstPublishedAt: "2026-01-22",
    lastPublishedAt: "2026-01-22",
    title: "Artigo simulado sobre formulários acessíveis",
    slug: "artigo-simulado-formularios-acessiveis",
    summary:
      "Texto simulado sobre rótulos, foco visível e mensagens de erro próximas ao campo.",
    categoryId: "cat-interfaces",
    readingTime: 6,
    wordCount: 1040,
  },
  {
    id: "post-07",
    publicationStatus: "published",
    firstPublishedAt: "2026-01-18",
    lastPublishedAt: "2026-01-18",
    title: "Artigo simulado recente",
    slug: "artigo-simulado-recente",
    summary: "Terceiro texto simulado da home, agora na listagem paginada.",
    categoryId: "cat-desenvolvimento",
    readingTime: 8,
    wordCount: 1360,
  },
  {
    id: "post-08",
    publicationStatus: "published",
    firstPublishedAt: "2026-01-09",
    lastPublishedAt: "2026-01-09",
    title: "Artigo simulado sobre paginação no servidor",
    slug: "artigo-simulado-paginacao-no-servidor",
    summary:
      "Resumo simulado para forçar a segunda página e conferir os parâmetros da URL.",
    categoryId: "cat-desenvolvimento",
    readingTime: 5,
    wordCount: 790,
  },
  {
    id: "post-09",
    publicationStatus: "published",
    firstPublishedAt: "2025-12-16",
    lastPublishedAt: "2025-12-16",
    title: "Artigo simulado sobre leitura progressiva",
    slug: "artigo-simulado-leitura-progressiva",
    summary:
      "Descrição simulada para o último item da coleção publicada nesta etapa visual.",
    categoryId: "cat-desenvolvimento",
    readingTime: 9,
    wordCount: 1580,
  },
  {
    id: "post-10",
    publicationStatus: "draft",
    firstPublishedAt: null,
    lastPublishedAt: null,
    title: "Rascunho simulado que não deve aparecer",
    slug: "rascunho-simulado-oculto",
    summary:
      "Este rascunho existe só para garantir que a listagem pública ignore conteúdo não publicado.",
    categoryId: "cat-notas",
    readingTime: 3,
    wordCount: 420,
  },
];

export const blogCatalog: BlogCatalog = {
  simulated: true,
  categories: [
    { id: "cat-arquitetura", name: "Arquitetura", slug: "arquitetura" },
    {
      id: "cat-desenvolvimento",
      name: "Desenvolvimento",
      slug: "desenvolvimento",
    },
    { id: "cat-interfaces", name: "Interfaces", slug: "interfaces" },
    { id: "cat-notas", name: "Notas", slug: "notas" },
  ],
  posts: catalogPosts.map((post) => {
    const body = blogArticleBodies[post.id];
    if (!body) {
      throw new Error(`Corpo simulado ausente para ${post.id}.`);
    }

    return {
      ...post,
      contentMarkdown: body.contentMarkdown,
      cover: body.cover,
    };
  }),
};
