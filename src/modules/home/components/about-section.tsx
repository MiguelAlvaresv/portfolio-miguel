import {
  Compass,
  type LucideIcon,
  PanelsTopLeft,
  Waypoints,
} from "lucide-react";
import { ModularField } from "@/components/graphics/modular-field";
import { Reveal } from "@/components/motion/reveal";
import { homeContent } from "@/modules/home/data/home-content";
import type { AboutQualityIcon } from "@/modules/home/types";

const qualityIcons: Record<AboutQualityIcon, LucideIcon> = {
  interfaces: PanelsTopLeft,
  systems: Waypoints,
  product: Compass,
};

export function AboutSection() {
  const { about } = homeContent;

  return (
    <section id="sobre" className="scroll-mt-28 overflow-hidden py-16 md:py-32">
      <div className="mx-auto w-full max-w-[var(--container-wide)] px-5 md:px-8 lg:px-16">
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-start gap-x-12 gap-y-12 lg:mx-0 lg:max-w-none lg:grid-cols-[minmax(18rem,26rem)_minmax(0,1fr)]">
          <div className="flex flex-col gap-6 lg:order-first">
            <Reveal>
              <figure className="relative mx-auto w-full max-w-[21rem] lg:mx-0 lg:max-w-none">
                <div className="about-portrait relative aspect-[3/4] overflow-hidden rounded-xl bg-surface shadow-lg ring-1 ring-foreground/10">
                  <div className="absolute inset-0 p-6 sm:p-8">
                    <ModularField />
                  </div>
                </div>
                <figcaption className="sr-only">{about.photoLabel}</figcaption>
              </figure>
            </Reveal>
            <Reveal>
              <ul className="flex flex-wrap gap-2">
                {about.qualities.map((quality) => {
                  const Icon = qualityIcons[quality.icon];

                  return (
                    <li
                      key={quality.name}
                      className="border-border bg-surface text-foreground inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm"
                    >
                      <Icon
                        aria-hidden="true"
                        className="text-primary size-4"
                      />
                      {quality.name}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
          <div className="lg:pt-4 lg:pl-4">
            <Reveal>
              <div className="lg:max-w-2xl">
                <h2 className="font-display text-[length:var(--text-h2-size)] leading-none font-semibold tracking-tight text-pretty">
                  Sobre mim
                </h2>
                <div className="text-muted-foreground mt-6 space-y-6 text-lg leading-relaxed">
                  {about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
