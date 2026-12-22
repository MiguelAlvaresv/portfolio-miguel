import { describe, expect, it } from "vitest";
import { blogCatalog } from "@/modules/blog/data/blog-catalog";
import { extractHeadings, slugifyHeading } from "@/modules/blog/headings";
import {
  estimateReadingTimeMinutes,
  formatReadingTime,
} from "@/modules/blog/reading-time";
import {
  getPublishedPostBySlug,
  listPublishedSlugs,
  listRelatedPosts,
} from "@/modules/blog/server/blog.service";
import { isSafeUrl, sanitizeUrl } from "@/modules/blog/urls";

describe("leitura pública do artigo", () => {
  it("devolve só artigo publicado pelo slug", () => {
    const article = getPublishedPostBySlug("artigo-simulado-limites-de-modulo");

    expect(article?.title).toBe("Artigo simulado sobre limites de módulo");
    expect(article?.cover?.src).toBe("/blog/capa-artigo-tecnico.png");
    expect(
      article?.headings.some((heading) => heading.id === "introducao"),
    ).toBe(true);
    expect(getPublishedPostBySlug("rascunho-simulado-oculto")).toBeNull();
    expect(getPublishedPostBySlug("slug-inexistente")).toBeNull();
  });

  it("lista slugs publicados e omite rascunho", () => {
    const slugs = listPublishedSlugs().map((item) => item.slug);
    expect(slugs).toHaveLength(9);
    expect(slugs).not.toContain("rascunho-simulado-oculto");
  });

  it("relaciona até três publicados da mesma categoria, sem o atual", () => {
    const article = getPublishedPostBySlug("artigo-simulado-limites-de-modulo");
    expect(article).not.toBeNull();
    if (!article) {
      return;
    }

    const related = listRelatedPosts(article);
    expect(related.length).toBeGreaterThan(0);
    expect(related.length).toBeLessThanOrEqual(3);
    expect(related.some((item) => item.slug === article.slug)).toBe(false);
    expect(related.every((item) => item.categoryName === "Arquitetura")).toBe(
      true,
    );
    expect(
      related.some((item) => item.slug === "rascunho-simulado-oculto"),
    ).toBe(false);
  });

  it("esconde sumário quando o artigo não tem headings", () => {
    const article = getPublishedPostBySlug("artigo-simulado-sem-capa");
    expect(article?.cover).toBeNull();
    expect(article?.headings).toEqual([]);
  });
});

describe("utilitários do artigo", () => {
  it("gera ids estáveis, com acento e títulos repetidos", () => {
    expect(slugifyHeading("Implementação")).toBe("implementacao");
    expect(
      extractHeadings("## Conclusão\n\n## Conclusão\n\n### Detalhe").map(
        (heading) => heading.id,
      ),
    ).toEqual(["conclusao", "conclusao-2", "detalhe"]);
  });

  it("calcula tempo de leitura com mínimo de um minuto", () => {
    expect(estimateReadingTimeMinutes("")).toBe(1);
    expect(estimateReadingTimeMinutes("palavra ".repeat(200))).toBe(1);
    expect(estimateReadingTimeMinutes("palavra ".repeat(201))).toBe(2);
    expect(formatReadingTime(4)).toBe("4 min de leitura");
  });

  it("aceita só protocolos seguros em links e imagens", () => {
    expect(isSafeUrl("/blog")).toBe(true);
    expect(isSafeUrl("https://example.com")).toBe(true);
    expect(sanitizeUrl("javascript:alert(1)")).toBe("");
    expect(blogCatalog.simulated).toBe(true);
  });
});
