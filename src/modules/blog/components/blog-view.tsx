import { ContactBand } from "@/components/layout/contact-band";
import { BlogArticleRow } from "@/modules/blog/components/blog-article-row";
import { BlogFilters } from "@/modules/blog/components/blog-filters";
import { BlogHero } from "@/modules/blog/components/blog-hero";
import { BlogPagination } from "@/modules/blog/components/blog-pagination";
import {
  BlogEmptyPublications,
  BlogEmptyResults,
} from "@/modules/blog/components/blog-status";
import type { BlogListResult } from "@/modules/blog/types";

export function BlogView({ result }: { result: BlogListResult }) {
  return (
    <div className="bg-background">
      <BlogHero />
      <section className="mx-auto w-full max-w-[var(--container-wide)] px-5 pb-8 md:px-8 lg:px-16">
        {result.hasPublications ? <BlogFilters query={result.query} /> : null}
        <div className="mt-8">
          <BlogResults result={result} />
        </div>
      </section>
      <ContactBand />
    </div>
  );
}

function BlogResults({ result }: { result: BlogListResult }) {
  if (!result.hasPublications) {
    return <BlogEmptyPublications />;
  }

  if (!result.hasResults) {
    return <BlogEmptyResults />;
  }

  return (
    <>
      <p className="text-muted-foreground text-sm" aria-live="polite">
        {result.totalFiltered === 1
          ? "1 artigo"
          : `${result.totalFiltered} artigos`}
      </p>
      <ul className="divide-border mt-2 w-full divide-y">
        {result.items.map((article, index) => (
          <li key={article.id} className="w-full">
            <BlogArticleRow article={article} index={index} />
          </li>
        ))}
      </ul>
      <BlogPagination
        query={result.query}
        page={result.page}
        pageCount={result.pageCount}
      />
    </>
  );
}
