import "@/styles/blog-article.css";
import Image from "next/image";
import Link from "next/link";
import { BlogArticleHeader } from "@/modules/blog/components/blog-article-header";
import { BlogMarkdown } from "@/modules/blog/components/blog-markdown";
import { BlogRelated } from "@/modules/blog/components/blog-related";
import { BlogToc } from "@/modules/blog/components/blog-toc";
import type { BlogArticle, BlogRelatedItem } from "@/modules/blog/types";

export function BlogArticleView({
  article,
  related,
}: {
  article: BlogArticle;
  related: BlogRelatedItem[];
}) {
  const hasToc = article.headings.length > 0;

  return (
    <article className="mx-auto w-full max-w-[var(--container-wide)] px-5 pt-28 pb-20 md:px-8 md:pt-36 lg:px-16">
      <nav aria-label="Trilha de navegação" className="text-sm">
        <ol className="text-muted-foreground flex flex-wrap items-center gap-2">
          <li>
            <Link
              href="/blog"
              className="hover:text-foreground focus-visible:ring-ring/50 rounded-md outline-none focus-visible:ring-3"
            >
              Blog
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground">{article.title}</li>
        </ol>
      </nav>

      <div className="mt-8">
        <BlogArticleHeader article={article} />
      </div>

      {article.cover ? (
        <div className="mt-10 overflow-hidden rounded-2xl">
          <Image
            src={article.cover.src}
            alt={article.cover.alt}
            width={article.cover.width}
            height={article.cover.height}
            preload
            className="h-auto w-full"
            sizes="(max-width: 1440px) 100vw, 1440px"
          />
        </div>
      ) : null}

      <div
        className={`mt-12 grid gap-10 ${
          hasToc
            ? "lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start"
            : "grid-cols-1"
        }`}
      >
        {hasToc ? (
          <div className="lg:order-2">
            <BlogToc headings={article.headings} />
          </div>
        ) : null}
        <div className="min-w-0 lg:order-1">
          <BlogMarkdown content={article.contentMarkdown} />
        </div>
      </div>

      <BlogRelated items={related} />

      <p className="mt-12">
        <Link
          href="/blog"
          className="text-primary focus-visible:ring-ring/50 rounded-md text-sm font-medium outline-none focus-visible:ring-3"
        >
          Voltar ao blog
        </Link>
      </p>
    </article>
  );
}
