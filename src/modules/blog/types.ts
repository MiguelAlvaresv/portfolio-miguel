export type PublicationStatus = "draft" | "published";

export type BlogCategory = {
  id: string;
  name: string;
  slug: string;
};

export type BlogCover = {
  src: string;
  alt: string;
  width: number;
  height: number;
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
  contentMarkdown: string;
  cover: BlogCover | null;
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

export type BlogHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type BlogArticle = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  categoryName: string;
  categorySlug: string;
  publishedAt: string;
  publishedLabel: string;
  readingTime: number;
  readingLabel: string;
  cover: BlogCover | null;
  contentMarkdown: string;
  headings: BlogHeading[];
};

export type BlogRelatedItem = {
  id: string;
  title: string;
  slug: string;
  categoryName: string;
  publishedAt: string;
  publishedLabel: string;
  readingLabel: string;
};
