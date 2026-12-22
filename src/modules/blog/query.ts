import type { BlogListQuery, BlogSearchParams } from "@/modules/blog/types";

export const BLOG_PAGE_SIZE = 6;

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }
  return value ?? "";
}

export function parseBlogSearchParams(params: BlogSearchParams): BlogListQuery {
  const search = firstValue(params.busca).trim();
  const parsedPage = Number.parseInt(firstValue(params.pagina), 10);
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  return { search, page };
}

export function buildBlogHref(query: Partial<BlogListQuery> = {}): string {
  const params = new URLSearchParams();
  const search = query.search?.trim() ?? "";
  const page = query.page ?? 1;

  if (search) {
    params.set("busca", search);
  }
  if (page > 1) {
    params.set("pagina", String(page));
  }

  const serialized = params.toString();
  return serialized ? `/blog?${serialized}` : "/blog";
}

export function hasActiveBlogFilters(query: BlogListQuery): boolean {
  return query.search.length > 0;
}
