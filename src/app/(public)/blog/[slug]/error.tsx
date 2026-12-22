"use client";

import { Button } from "@/components/ui/button";

export default function BlogArticleError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main id="conteudo" className="bg-background">
      <div className="mx-auto w-full max-w-[var(--container-wide)] px-5 pt-28 pb-20 md:px-8 md:pt-36 lg:px-16">
        <p className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
          Blog
        </p>
        <h1 className="font-display mt-4 text-[length:var(--text-h1-size)] leading-none font-semibold tracking-tight">
          Não foi possível carregar o artigo
        </h1>
        <p className="text-muted-foreground mt-4 max-w-xl text-lg leading-relaxed">
          A leitura falhou neste momento. Tente novamente em instantes.
        </p>
        <Button
          type="button"
          size="lg"
          className="mt-8 rounded-md px-4"
          onClick={() => retry()}
        >
          Tentar novamente
        </Button>
      </div>
    </main>
  );
}
