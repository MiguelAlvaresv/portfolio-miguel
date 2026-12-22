import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BlogView } from "@/modules/blog/components/blog-view";
import { buildBlogHref, parseBlogSearchParams } from "@/modules/blog/query";
import { listBlogPosts } from "@/modules/blog/server/blog.service";

export const metadata: Metadata = {
  title: "Blog | Miguel Alvares",
  description:
    "Reflexões, aprendizados e experiências sobre desenvolvimento, arquitetura de software e tecnologia.",
};

export default async function BlogPage(props: PageProps<"/blog">) {
  const searchParams = await props.searchParams;
  const requested = parseBlogSearchParams(searchParams);
  const result = listBlogPosts(searchParams);

  if (result.hasResults && requested.page !== result.page) {
    redirect(buildBlogHref(result.query));
  }

  return (
    <main id="conteudo">
      <BlogView result={result} />
    </main>
  );
}
