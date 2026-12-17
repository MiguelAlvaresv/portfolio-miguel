import Link from "next/link";
import { Wordmark } from "@/components/layout/wordmark";
import { ThemeSelector } from "@/components/theme/theme-selector";
import { buttonVariants } from "@/components/ui/button";

export default function AdminFoundationPage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[var(--container-default)] flex-col gap-8 px-8 py-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Wordmark />
        <ThemeSelector scope="admin" />
      </header>
      <section className="border-border bg-surface max-w-[var(--container-content)] rounded-lg border p-6 shadow-sm">
        <p className="text-muted-foreground font-mono text-xs tracking-wide uppercase">
          Painel
        </p>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight">
          Base administrativa
        </h1>
        <p className="mt-3 leading-relaxed">
          O tema deste ambiente fica separado do site público. Movimento
          decorativo não entra aqui.
        </p>
        <Link
          href="/"
          className={buttonVariants({ variant: "outline", className: "mt-6" })}
        >
          Voltar ao site
        </Link>
      </section>
    </main>
  );
}
