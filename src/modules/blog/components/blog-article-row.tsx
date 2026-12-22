import { Monogram } from "@/components/graphics/monogram";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { BlogReadLink } from "@/modules/blog/components/blog-read-link";
import { blogAuthor } from "@/modules/blog/data/blog-author";
import type { BlogListItem } from "@/modules/blog/types";

export function BlogArticleRow({
  article,
  index,
}: {
  article: BlogListItem;
  index: number;
}) {
  return (
    <ScrollReveal delay={Math.min(index, 4) * 0.06}>
      <article className="grid w-full gap-4 py-7 md:grid-cols-[minmax(11rem,13.5rem)_minmax(0,1fr)] md:items-start md:gap-8 md:py-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="bg-surface ring-foreground/10 flex size-9 items-center justify-center rounded-full ring-1">
              <Monogram className="size-5" />
              <span className="sr-only">{blogAuthor.photoLabel}</span>
            </span>
            <span className="text-sm font-medium">{blogAuthor.name}</span>
          </div>
          <div className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs tracking-wide uppercase md:flex-col md:gap-1.5">
            <time dateTime={article.publishedAt}>{article.publishedLabel}</time>
            <span>{article.categoryName}</span>
          </div>
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-[length:var(--text-h3-size)] leading-tight font-semibold tracking-tight text-pretty">
            {article.title}
          </h2>
          <p className="text-muted-foreground mt-2 max-w-3xl text-base leading-relaxed">
            {article.summary}
          </p>
          <BlogReadLink slug={article.slug} title={article.title} />
        </div>
      </article>
    </ScrollReveal>
  );
}
