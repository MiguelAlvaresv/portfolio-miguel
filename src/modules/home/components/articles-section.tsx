"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { ProjectCover } from "@/components/graphics/project-cover";
import { homeContent } from "@/modules/home/data/home-content";
import type { SimulatedArticle } from "@/modules/home/types";

const articles = [...homeContent.articles].sort((left, right) =>
  right.publishedAt.localeCompare(left.publishedAt),
);

export function ArticlesSection() {
  const railRef = useRef<HTMLUListElement>(null);
  const [overflow, setOverflow] = useState({ previous: false, next: false });

  useLayoutEffect(() => {
    const rail = railRef.current;
    if (!rail) {
      return;
    }

    const update = () => {
      setOverflow({
        previous: rail.scrollLeft > 4,
        next: rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4,
      });
    };

    update();
    rail.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    return () => {
      rail.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  function scrollRail(direction: -1 | 1) {
    const rail = railRef.current;
    const card = rail?.querySelector("li");
    if (!rail || !card) {
      return;
    }

    const gap = Number.parseFloat(getComputedStyle(rail).columnGap || "0");
    const distance = card.getBoundingClientRect().width + gap;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    rail.scrollBy({
      left: direction * distance,
      behavior: reduced ? "auto" : "smooth",
    });
  }

  const canScroll = overflow.previous || overflow.next;

  return (
    <section id="artigos" className="scroll-mt-28 py-16 md:py-32">
      <div className="mx-auto w-full max-w-[var(--container-wide)] px-5 md:px-8 lg:px-16">
        <div className="grid items-end gap-4 sm:grid-cols-[4.5rem_minmax(0,1fr)_4.5rem]">
          <div className="hidden sm:block" />
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
              Publicações simuladas
            </p>
            <h2 className="font-display mt-3 text-[length:var(--text-h2-size)] leading-none font-semibold tracking-tight text-balance">
              Últimos artigos
            </h2>
            <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
              Ensaios e notas para a composição da home. A listagem do blog
              entra na etapa seguinte.
            </p>
          </div>
          {canScroll ? (
            <div className="flex justify-end gap-2">
              <button
                type="button"
                className="border-border rounded-full border p-2 disabled:opacity-40"
                aria-label="Artigos anteriores"
                disabled={!overflow.previous}
                onClick={() => scrollRail(-1)}
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                className="border-border rounded-full border p-2 disabled:opacity-40"
                aria-label="Próximos artigos"
                disabled={!overflow.next}
                onClick={() => scrollRail(1)}
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:block" />
          )}
        </div>
        <ul
          ref={railRef}
          className="mt-16 flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] sm:mt-20 [&::-webkit-scrollbar]:hidden"
        >
          {articles.map((article) => (
            <li
              key={article.id}
              className="w-full shrink-0 snap-start sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]"
            >
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ArticleCard({ article }: { article: SimulatedArticle }) {
  const hasCover = article.cover === "frame";

  return (
    <article
      className={`relative isolate flex h-full min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl px-8 pt-48 pb-8 sm:min-h-[22rem] sm:pt-40 lg:min-h-[26rem] lg:pt-64 ${
        hasCover ? "bg-surface" : "border-border bg-surface border"
      }`}
    >
      {hasCover ? (
        <>
          <div className="absolute inset-0 -z-10">
            <ProjectCover variant="pulse" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/45" />
          <div className="absolute inset-0 -z-10 rounded-2xl ring-1 ring-white/10 ring-inset" />
        </>
      ) : null}
      <div
        className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${
          hasCover ? "text-white/75" : "text-muted-foreground"
        }`}
      >
        <time dateTime={article.publishedAt}>{article.publishedLabel}</time>
        <span aria-hidden="true">·</span>
        <span>{article.category}</span>
        <span aria-hidden="true">·</span>
        <span>{article.readingMinutes} min de leitura</span>
      </div>
      <h3
        className={`mt-3 text-lg font-semibold tracking-tight ${
          hasCover ? "text-white" : "text-foreground"
        }`}
      >
        {article.title}
      </h3>
      <p
        className={`mt-3 line-clamp-3 text-sm leading-6 ${
          hasCover ? "text-white/75" : "text-muted-foreground"
        }`}
      >
        {article.summary}
      </p>
    </article>
  );
}
