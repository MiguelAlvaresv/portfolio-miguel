import Link from "next/link";
import { Trajectory } from "@/components/graphics/trajectory";
import { Wordmark } from "@/components/layout/wordmark";
import { Reveal } from "@/components/motion/reveal";
import { ThemeSelector } from "@/components/theme/theme-selector";
import { buttonVariants } from "@/components/ui/button";

const swatches = [
  { name: "background", className: "bg-background" },
  { name: "surface", className: "bg-surface" },
  { name: "primary", className: "bg-primary" },
  { name: "accent-brand", className: "bg-accent-brand" },
];

export default function HomePage() {
  return (
    <main className="relative min-h-dvh">
      <div
        aria-hidden="true"
        className="foundation-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="foundation-glow pointer-events-none absolute inset-x-0 top-0 h-80"
      />
      <div className="relative mx-auto flex w-full max-w-[var(--container-default)] flex-col gap-16 px-5 py-16 md:px-8 lg:px-16">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Wordmark />
          <ThemeSelector scope="public" />
        </header>
        <Reveal>
          <section className="flex max-w-[var(--container-content)] flex-col gap-6">
            <p className="text-muted-foreground font-mono text-xs tracking-wide uppercase">
              Fase 06
            </p>
            <h1 className="font-display text-[length:var(--text-h1-size)] leading-none font-semibold tracking-tight">
              Fundação do projeto
            </h1>
            <p className="text-lg leading-relaxed">
              Base visual, temas independentes e movimento do site público. O
              conteúdo do portfólio entra nas fases seguintes.
            </p>
            <Trajectory />
            <Link
              href="/admin"
              className={buttonVariants({ variant: "outline" })}
            >
              Abrir base do painel
            </Link>
          </section>
        </Reveal>
        <section
          aria-label="Amostras de cor"
          className="grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {swatches.map((swatch) => (
            <div
              key={swatch.name}
              className="border-border bg-surface rounded-lg border p-3 shadow-sm"
            >
              <div
                className={`border-border h-12 rounded-md border ${swatch.className}`}
              />
              <p className="text-muted-foreground mt-2 font-mono text-xs">
                {swatch.name}
              </p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
