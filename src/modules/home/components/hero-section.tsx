import { HeroWaves } from "@/components/graphics/hero-waves";
import { Reveal } from "@/components/motion/reveal";
import { homeContent } from "@/modules/home/data/home-content";

export function HeroSection() {
  const { hero } = homeContent;

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <HeroWaves />
      <div
        aria-hidden="true"
        className="from-background pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t sm:h-40"
      />
      <div className="relative z-10 mx-auto w-full max-w-[var(--container-default)] px-5 py-24 md:px-8 lg:px-16">
        <Reveal>
          <div className="flex max-w-[var(--container-content)] flex-col gap-6">
            <p className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
              {hero.positioning}
            </p>
            <h1 className="font-display text-[length:var(--text-display-size)] leading-[0.95] font-semibold tracking-tight">
              {hero.name}
            </h1>
            <p className="text-muted-foreground max-w-xl text-lg leading-relaxed">
              {hero.summary}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
