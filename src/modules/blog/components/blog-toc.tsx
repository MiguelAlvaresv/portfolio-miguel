"use client";

import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import type { BlogHeading } from "@/modules/blog/types";

export function BlogToc({ headings }: { headings: BlogHeading[] }) {
  const activeId = useActiveHeading(headings);

  if (headings.length === 0) {
    return null;
  }

  return (
    <>
      <div className="lg:hidden">
        <Accordion.Root className="border-border bg-surface rounded-xl border">
          <Accordion.Item>
            <Accordion.Header>
              <Accordion.Trigger className="group focus-visible:ring-ring/50 flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium outline-none focus-visible:ring-3">
                Neste artigo
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 transition-transform duration-[var(--motion-fast)] group-data-panel-open:rotate-180"
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="border-border border-t px-4 py-3">
              <BlogTocList headings={headings} activeId={activeId} />
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion.Root>
      </div>
      <aside className="sticky top-28 hidden lg:block">
        <p className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
          Neste artigo
        </p>
        <div className="mt-4">
          <BlogTocList headings={headings} activeId={activeId} />
        </div>
      </aside>
    </>
  );
}

function BlogTocList({
  headings,
  activeId,
}: {
  headings: BlogHeading[];
  activeId: string | null;
}) {
  return (
    <nav aria-label="Sumário do artigo">
      <ol className="space-y-2">
        {headings.map((heading) => {
          const current = heading.id === activeId;
          return (
            <li
              key={heading.id}
              className={heading.level === 3 ? "pl-3" : undefined}
            >
              <a
                href={`#${heading.id}`}
                aria-current={current ? "location" : undefined}
                className={`focus-visible:ring-ring/50 block rounded-md py-1 text-sm outline-none focus-visible:ring-3 ${
                  current
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function useActiveHeading(headings: BlogHeading[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(
    headings[0]?.id ?? null,
  );

  useEffect(() => {
    if (headings.length === 0) {
      return;
    }

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              left.boundingClientRect.top - right.boundingClientRect.top,
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 1],
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [headings]);

  return activeId;
}
