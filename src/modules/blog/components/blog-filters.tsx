"use client";

import { useRouter } from "next/navigation";
import {
  type FormEvent,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { buildBlogHref } from "@/modules/blog/query";
import type { BlogListQuery } from "@/modules/blog/types";

const SEARCH_DEBOUNCE_MS = 280;

const fieldClassName =
  "border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 mt-2 block w-full max-w-sm rounded-md border px-3 py-2 text-sm outline-none focus-visible:ring-3";

export function BlogFilters({ query }: { query: BlogListQuery }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const lastApplied = useRef(query.search);
  const [pending, startTransition] = useTransition();
  const [value, setValue] = useState(query.search);
  const hasActiveFilters = value.trim().length > 0 || query.search.length > 0;

  useEffect(() => {
    if (document.activeElement === inputRef.current) {
      return;
    }

    lastApplied.current = query.search;
    setValue(query.search);
  }, [query.search]);

  useEffect(() => {
    const nextSearch = value.trim();
    if (nextSearch === lastApplied.current) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      lastApplied.current = nextSearch;
      startTransition(() => {
        router.replace(buildBlogHref({ search: nextSearch, page: 1 }), {
          scroll: false,
        });
      });
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [router, value]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextSearch = value.trim();
    lastApplied.current = nextSearch;
    startTransition(() => {
      router.replace(buildBlogHref({ search: nextSearch, page: 1 }), {
        scroll: false,
      });
    });
  }

  return (
    <search>
      <form
        action="/blog"
        method="get"
        onSubmit={handleSubmit}
        className="max-w-sm"
        aria-busy={pending}
      >
        <label
          htmlFor="blog-busca"
          className="text-foreground block text-sm font-semibold"
        >
          Pesquisar por título
        </label>
        <input
          ref={inputRef}
          id="blog-busca"
          name="busca"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Digite um título"
          autoComplete="off"
          className={fieldClassName}
        />
        {pending ? (
          <p className="sr-only" aria-live="polite">
            Atualizando resultados
          </p>
        ) : null}
        {hasActiveFilters ? (
          <a
            href={buildBlogHref()}
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 mt-3 inline-flex rounded-md text-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3"
          >
            Limpar busca
          </a>
        ) : null}
      </form>
    </search>
  );
}
