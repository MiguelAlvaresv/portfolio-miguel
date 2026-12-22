import Link from "next/link";
import type { BlogRelatedItem } from "@/modules/blog/types";

export function BlogRelated({ items }: { items: BlogRelatedItem[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="border-border mt-16 border-t pt-10">
      <h2 className="font-display text-[length:var(--text-h3-size)] leading-tight font-semibold tracking-tight">
        Artigos relacionados
      </h2>
      <ul className="divide-border mt-6 divide-y">
        {items.map((item) => (
          <li key={item.id} className="py-5">
            <p className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs tracking-wide uppercase">
              <time dateTime={item.publishedAt}>{item.publishedLabel}</time>
              <span>{item.categoryName}</span>
              <span>{item.readingLabel}</span>
            </p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight">
              <Link
                href={`/blog/${item.slug}`}
                className="hover:text-primary focus-visible:ring-ring/50 rounded-md outline-none focus-visible:ring-3"
              >
                {item.title}
              </Link>
            </h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
