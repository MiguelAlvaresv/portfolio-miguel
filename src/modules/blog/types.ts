export type PublicationStatus = "draft" | "published";

export type BlogCategory = {
  id: string;
  name: string;
  slug: string;
};

export type BlogPost = {
  id: string;
  publicationStatus: PublicationStatus;
  firstPublishedAt: string | null;
  lastPublishedAt: string | null;
  title: string;
  slug: string;
  summary: string;
  categoryId: string;
  readingTime: number;
  wordCount: number;
};

export type BlogCatalog = {
  simulated: true;
  categories: BlogCategory[];
  posts: BlogPost[];
};

export type BlogSearchParams = {
  busca?: string | string[];
  pagina?: string | string[];
};

export type BlogListQuery = {
  search: string;
  page: number;
};

export type BlogListItem = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  categoryName: string;
  categorySlug: string;
  publishedAt: string;
  publishedLabel: string;
};

export type BlogListResult = {
  query: BlogListQuery;
  items: BlogListItem[];
  totalPublished: number;
  totalFiltered: number;
  page: number;
  pageCount: number;
  pageSize: number;
  hasPublications: boolean;
  hasResults: boolean;
  hasActiveFilters: boolean;
};
