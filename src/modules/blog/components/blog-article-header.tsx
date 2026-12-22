import type { BlogArticle } from "@/modules/blog/types";

export function BlogArticleHeader({ article }: { article: BlogArticle }) {
  return (
    <header className="max-w-3xl">
      {article.categoryName ? (
        <p className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
          {article.categoryName}
        </p>
      ) : null}
      <h1 className="font-display mt-4 text-[length:var(--text-h1-size)] leading-none font-semibold tracking-tight text-pretty">
        {article.title}
      </h1>
      {article.summary ? (
        <p className="text-muted-foreground mt-5 max-w-2xl text-lg leading-relaxed">
          {article.summary}
        </p>
      ) : null}
      <p className="text-muted-foreground mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm">
        <time dateTime={article.publishedAt}>{article.publishedLabel}</time>
        <span aria-hidden="true">·</span>
        <span>{article.readingLabel}</span>
      </p>
    </header>
  );
}
