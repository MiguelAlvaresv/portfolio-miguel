import { blogCatalog } from "@/modules/blog/data/blog-catalog";
import {
  formatPublishedDate,
  normalizeSearchText,
} from "@/modules/blog/format";
import { extractHeadings } from "@/modules/blog/headings";
import {
  BLOG_PAGE_SIZE,
  hasActiveBlogFilters,
  parseBlogSearchParams,
} from "@/modules/blog/query";
import {
  estimateReadingTimeMinutes,
  formatReadingTime,
} from "@/modules/blog/reading-time";
import type {
  BlogArticle,
  BlogCatalog,
  BlogCategory,
  BlogListItem,
  BlogListQuery,
  BlogListResult,
  BlogPost,
  BlogRelatedItem,
  BlogSearchParams,
} from "@/modules/blog/types";

function publishedPosts(catalog: BlogCatalog): BlogPost[] {
  return catalog.posts
    .filter(
      (post) =>
        post.publicationStatus === "published" &&
        post.firstPublishedAt !== null,
    )
    .sort((left, right) => {
      const byDate = (right.firstPublishedAt ?? "").localeCompare(
        left.firstPublishedAt ?? "",
      );
      if (byDate !== 0) {
        return byDate;
      }
      return left.id.localeCompare(right.id);
    });
}

function categoryById(
  categories: BlogCategory[],
  categoryId: string,
): BlogCategory | undefined {
  return categories.find((category) => category.id === categoryId);
}

function matchesSearch(post: BlogPost, search: string): boolean {
  if (!search) {
    return true;
  }
  return normalizeSearchText(post.title).includes(normalizeSearchText(search));
}

function toListItem(
  post: BlogPost,
  categories: BlogCategory[],
): BlogListItem | null {
  const category = categoryById(categories, post.categoryId);
  if (!post.firstPublishedAt || !category) {
    return null;
  }

  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    summary: post.summary,
    categoryName: category.name,
    categorySlug: category.slug,
    publishedAt: post.firstPublishedAt,
    publishedLabel: formatPublishedDate(post.firstPublishedAt),
  };
}

function paginate<T>(items: T[], page: number, pageSize: number) {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * pageSize;

  return {
    page: currentPage,
    pageCount,
    items: items.slice(start, start + pageSize),
  };
}

export function listBlogPosts(
  params: BlogSearchParams,
  catalog: BlogCatalog = blogCatalog,
): BlogListResult {
  const query = parseBlogSearchParams(params);
  const published = publishedPosts(catalog);
  const filtered = published.filter((post) =>
    matchesSearch(post, query.search),
  );
  const paged = paginate(filtered, query.page, BLOG_PAGE_SIZE);
  const items = paged.items
    .map((post) => toListItem(post, catalog.categories))
    .filter((item): item is BlogListItem => item !== null);

  const resolvedQuery: BlogListQuery = {
    ...query,
    page: paged.page,
  };

  return {
    query: resolvedQuery,
    items,
    totalPublished: published.length,
    totalFiltered: filtered.length,
    page: paged.page,
    pageCount: filtered.length === 0 ? 0 : paged.pageCount,
    pageSize: BLOG_PAGE_SIZE,
    hasPublications: published.length > 0,
    hasResults: items.length > 0,
    hasActiveFilters: hasActiveBlogFilters(query),
  };
}

function toArticle(
  post: BlogPost,
  categories: BlogCategory[],
): BlogArticle | null {
  const category = categoryById(categories, post.categoryId);
  if (!post.firstPublishedAt || !category) {
    return null;
  }

  const readingTime = estimateReadingTimeMinutes(post.contentMarkdown);

  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    summary: post.summary,
    categoryName: category.name,
    categorySlug: category.slug,
    publishedAt: post.firstPublishedAt,
    publishedLabel: formatPublishedDate(post.firstPublishedAt),
    readingTime,
    readingLabel: formatReadingTime(readingTime),
    cover: post.cover,
    contentMarkdown: post.contentMarkdown,
    headings: extractHeadings(post.contentMarkdown),
  };
}

export function getPublishedPostBySlug(
  slug: string,
  catalog: BlogCatalog = blogCatalog,
): BlogArticle | null {
  const post = publishedPosts(catalog).find((item) => item.slug === slug);
  if (!post) {
    return null;
  }

  return toArticle(post, catalog.categories);
}

export function listRelatedPosts(
  article: BlogArticle,
  catalog: BlogCatalog = blogCatalog,
): BlogRelatedItem[] {
  return publishedPosts(catalog)
    .filter(
      (post) =>
        post.id !== article.id &&
        categoryById(catalog.categories, post.categoryId)?.slug ===
          article.categorySlug,
    )
    .slice(0, 3)
    .map((post) => {
      const item = toListItem(post, catalog.categories);
      if (!item || !post.firstPublishedAt) {
        return null;
      }

      const readingTime = estimateReadingTimeMinutes(post.contentMarkdown);
      return {
        id: item.id,
        title: item.title,
        slug: item.slug,
        categoryName: item.categoryName,
        publishedAt: item.publishedAt,
        publishedLabel: item.publishedLabel,
        readingLabel: formatReadingTime(readingTime),
      };
    })
    .filter((item): item is BlogRelatedItem => item !== null);
}

export function listPublishedSlugs(
  catalog: BlogCatalog = blogCatalog,
): Array<{ slug: string }> {
  return publishedPosts(catalog).map((post) => ({ slug: post.slug }));
}
