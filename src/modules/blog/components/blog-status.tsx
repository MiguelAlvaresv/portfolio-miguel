import Link from "next/link";
import { buildBlogHref } from "@/modules/blog/query";

export function BlogEmptyPublications() {
  return (
    <div className="border-border rounded-xl border px-6 py-12">
      <h2 className="font-display text-2xl font-semibold tracking-tight">
        Ainda não há artigos publicados
      </h2>
      <p className="text-muted-foreground mt-3 max-w-xl leading-relaxed">
        Quando houver publicações, elas aparecem nesta lista, da mais recente
        para a mais antiga.
      </p>
    </div>
  );
}

export function BlogEmptyResults() {
  return (
    <div className="border-border rounded-xl border px-6 py-12">
      <h2 className="font-display text-2xl font-semibold tracking-tight">
        Nenhum artigo corresponde a esta busca
      </h2>
      <p className="text-muted-foreground mt-3 max-w-xl leading-relaxed">
        Ajuste o título pesquisado para ver outras publicações.
      </p>
      <Link
        href={buildBlogHref()}
        className="text-primary focus-visible:ring-ring/50 mt-6 inline-flex rounded-md text-sm font-medium outline-none focus-visible:ring-3"
      >
        Limpar busca
      </Link>
    </div>
  );
}
