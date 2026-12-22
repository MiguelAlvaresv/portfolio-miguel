import { describe, expect, it } from "vitest";
import { blogCatalog } from "@/modules/blog/data/blog-catalog";
import {
  formatPublishedDate,
  normalizeSearchText,
} from "@/modules/blog/format";
import {
  BLOG_PAGE_SIZE,
  buildBlogHref,
  parseBlogSearchParams,
} from "@/modules/blog/query";
import { listBlogPosts } from "@/modules/blog/server/blog.service";
import type { BlogCatalog } from "@/modules/blog/types";

describe("parâmetros da listagem do blog", () => {
  it("lê busca e página da URL", () => {
    expect(
      parseBlogSearchParams({
        busca: "  modulo  ",
        pagina: "2",
      }),
    ).toEqual({
      search: "modulo",
      page: 2,
    });
  });

  it("reinicia valores inválidos e omite padrões no link", () => {
    expect(parseBlogSearchParams({ pagina: "0" }).page).toBe(1);
    expect(buildBlogHref({ search: "capa", page: 1 })).toBe("/blog?busca=capa");
    expect(buildBlogHref({ page: 2 })).toBe("/blog?pagina=2");
  });
});

describe("serviço da listagem do blog", () => {
  it("mostra só publicados, do mais recente ao mais antigo, em páginas de seis", () => {
    const result = listBlogPosts({});

    expect(result.pageSize).toBe(BLOG_PAGE_SIZE);
    expect(result.items).toHaveLength(6);
    expect(result.totalPublished).toBe(9);
    expect(result.pageCount).toBe(2);
    expect(result.items.map((item) => item.slug)).toEqual([
      "artigo-simulado-limites-de-modulo",
      "artigo-simulado-com-capa-na-home",
      "artigo-simulado-contratos-de-servico",
      "artigo-simulado-estados-de-interface",
      "artigo-simulado-sem-capa",
      "artigo-simulado-formularios-acessiveis",
    ]);
    expect(result.items.some((item) => item.slug.includes("rascunho"))).toBe(
      false,
    );
  });

  it("pesquisa somente pelo título", () => {
    const search = listBlogPosts({ busca: "paginacao" });
    expect(search.items.map((item) => item.slug)).toEqual([
      "artigo-simulado-paginacao-no-servidor",
    ]);
  });

  it("distingue ausência de publicações e ausência de resultados", () => {
    const emptyCatalog: BlogCatalog = {
      ...blogCatalog,
      posts: blogCatalog.posts.filter(
        (post) => post.publicationStatus === "draft",
      ),
    };

    expect(listBlogPosts({}, emptyCatalog).hasPublications).toBe(false);
    expect(listBlogPosts({ busca: "inexistente" }).hasResults).toBe(false);
    expect(listBlogPosts({ busca: "inexistente" }).hasPublications).toBe(true);
  });

  it("ajusta página acima do total e preserva o recorte", () => {
    const result = listBlogPosts({ pagina: "9" });
    expect(result.page).toBe(2);
    expect(result.items).toHaveLength(3);
  });
});

describe("formatação do blog", () => {
  it("formata data e busca sem acento", () => {
    expect(formatPublishedDate("2026-03-12")).toBe("12 de mar. de 2026");
    expect(normalizeSearchText("Paginação")).toBe("paginacao");
  });
});
