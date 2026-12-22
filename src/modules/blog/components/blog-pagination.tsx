import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { buildBlogHref } from "@/modules/blog/query";
import type { BlogListQuery } from "@/modules/blog/types";

export function BlogPagination({
  query,
  page,
  pageCount,
}: {
  query: BlogListQuery;
  page: number;
  pageCount: number;
}) {
  if (pageCount <= 1) {
    return null;
  }

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Paginação"
      className="mt-8 flex flex-wrap items-center justify-center gap-2"
    >
      <PaginationControl
        href={buildBlogHref({ ...query, page: page - 1 })}
        disabled={page <= 1}
        label="Anterior"
      >
        <ChevronLeft aria-hidden="true" className="size-4" />
      </PaginationControl>
      {pages.map((pageNumber) => (
        <PaginationControl
          key={pageNumber}
          href={buildBlogHref({ ...query, page: pageNumber })}
          current={pageNumber === page}
        >
          {pageNumber}
        </PaginationControl>
      ))}
      <PaginationControl
        href={buildBlogHref({ ...query, page: page + 1 })}
        disabled={page >= pageCount}
        label="Próxima"
      >
        <ChevronRight aria-hidden="true" className="size-4" />
      </PaginationControl>
    </nav>
  );
}

function PaginationControl({
  href,
  children,
  label,
  current = false,
  disabled = false,
}: {
  href: string;
  children: ReactNode;
  label?: string;
  current?: boolean;
  disabled?: boolean;
}) {
  const className =
    "focus-visible:ring-ring/50 inline-flex min-h-10 min-w-10 items-center justify-center rounded-md px-3 text-sm outline-none focus-visible:ring-3";

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        aria-label={label}
        className={`${className} text-muted-foreground/60`}
      >
        {children}
      </button>
    );
  }

  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={current ? "page" : undefined}
      className={`${className} ${
        current
          ? "bg-primary text-primary-foreground"
          : "text-foreground hover:bg-muted"
      }`}
    >
      {children}
    </Link>
  );
}
