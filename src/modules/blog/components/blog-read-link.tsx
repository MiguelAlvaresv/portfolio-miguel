import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function BlogReadLink({ slug, title }: { slug: string; title: string }) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="text-primary focus-visible:ring-ring/50 group mt-4 inline-flex items-center gap-2 rounded-md text-sm font-medium outline-none focus-visible:ring-3"
    >
      Ler artigo
      <span className="sr-only">: {title}</span>
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-[var(--motion-fast)] ease-[var(--ease-enter)] motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
      />
    </Link>
  );
}
