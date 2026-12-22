"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProjectCover } from "@/components/graphics/project-cover";
import { homeContent } from "@/modules/home/data/home-content";
import {
  canAutoplay,
  showsSlideshowControls,
  stepIndex,
} from "@/modules/home/slideshow";

const INTERVAL_MS = 7000;

export function ProjectsSection() {
  const projects = homeContent.projects;
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const regionRef = useRef<HTMLElement>(null);
  const project = projects[index];
  const controls = showsSlideshowControls(projects.length);
  const playing = canAutoplay({
    count: projects.length,
    reducedMotion,
    userPaused: false,
    visible,
    interacting,
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const region = regionRef.current;
    if (!region) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      { threshold: 0.4 },
    );
    observer.observe(region);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => stepIndex(current, projects.length, 1));
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [playing]);

  if (!project) {
    return null;
  }

  function go(direction: -1 | 1) {
    setIndex((current) => stepIndex(current, projects.length, direction));
  }

  return (
    <section
      id="projetos"
      ref={regionRef}
      className="scroll-mt-28 py-16 md:py-32"
    >
      <fieldset
        aria-label="Slideshow de projetos"
        className="min-w-0 border-0 p-0"
        onMouseEnter={() => setInteracting(true)}
        onMouseLeave={() => setInteracting(false)}
        onFocusCapture={() => setInteracting(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setInteracting(false);
          }
        }}
        onKeyDown={(event) => {
          if (!controls) {
            return;
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            go(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            go(-1);
          }
        }}
      >
        <div className="mx-auto flex w-full max-w-[var(--container-wide)] flex-col gap-8 px-5 md:px-8 lg:px-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
                Seleção simulada
              </p>
              <h2 className="font-display mt-3 text-[length:var(--text-h2-size)] leading-none font-semibold tracking-tight">
                Projetos
              </h2>
            </div>
            {controls ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="border-border rounded-full border p-2"
                  aria-label="Projeto anterior"
                  onClick={() => go(-1)}
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  className="border-border rounded-full border p-2"
                  aria-label="Próximo projeto"
                  onClick={() => go(1)}
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            ) : null}
          </div>
          <article className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
            <div className="flex flex-col gap-5">
              <h3 className="font-display text-[length:var(--text-h3-size)] font-medium tracking-tight">
                {project.name}
              </h3>
              <p className="text-lg leading-relaxed">{project.description}</p>
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="text-muted-foreground font-mono text-xs tracking-wide uppercase"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground font-mono text-xs">
                {project.year}
              </p>
            </div>
            <div className="project-cover relative aspect-[16/10] overflow-hidden rounded-xl bg-surface shadow-lg ring-1 ring-foreground/10">
              <ProjectCover variant={project.cover} />
            </div>
          </article>
        </div>
      </fieldset>
    </section>
  );
}
