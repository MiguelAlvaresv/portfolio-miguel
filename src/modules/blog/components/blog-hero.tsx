import { HeroWaves } from "@/components/graphics/hero-waves";
import { ModularField } from "@/components/graphics/modular-field";
import { Reveal } from "@/components/motion/reveal";

export function BlogHero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16">
      <HeroWaves />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-8 hidden h-48 w-36 opacity-70 lg:block"
      >
        <ModularField />
      </div>
      <div
        aria-hidden="true"
        className="from-background pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-20 bg-gradient-to-t"
      />
      <div className="relative z-10 mx-auto w-full max-w-[var(--container-wide)] px-5 md:px-8 lg:px-16">
        <Reveal>
          <div className="flex max-w-3xl flex-col gap-5">
            <p className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
              Blog
            </p>
            <h1 className="font-display text-[length:var(--text-h1-size)] leading-none font-semibold tracking-tight text-pretty">
              Engenharia de software, na prática.
            </h1>
            <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
              Reflexões, aprendizados e experiências sobre desenvolvimento,
              arquitetura de software e tecnologia.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
