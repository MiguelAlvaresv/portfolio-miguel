import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleView } from "@/modules/blog/components/blog-article-view";
import {
  getPublishedPostBySlug,
  listPublishedSlugs,
  listRelatedPosts,
} from "@/modules/blog/server/blog.service";

export function generateStaticParams() {
  return listPublishedSlugs();
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getPublishedPostBySlug(slug);

  if (!article) {
    return {
      title: "Artigo não encontrado | Miguel Alvares",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${article.title} | Miguel Alvares`,
    description: article.summary,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.summary,
      url: `/blog/${article.slug}`,
      type: "article",
      images: article.cover
        ? [{ url: article.cover.src, alt: article.cover.alt }]
        : undefined,
    },
  };
}

export default async function BlogArticlePage(
  props: PageProps<"/blog/[slug]">,
) {
  const { slug } = await props.params;
  const article = getPublishedPostBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main id="conteudo" className="bg-background">
      <BlogArticleView article={article} related={listRelatedPosts(article)} />
    </main>
  );
}
