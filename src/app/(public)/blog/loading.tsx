export default function BlogLoading() {
  return (
    <main id="conteudo" className="bg-background" aria-busy="true">
      <div className="mx-auto w-full max-w-[var(--container-wide)] px-5 pt-28 pb-20 md:px-8 md:pt-36 lg:px-16">
        <p className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
          Blog
        </p>
        <div className="bg-muted mt-5 h-12 max-w-xl animate-pulse rounded-md motion-reduce:animate-none" />
        <div className="bg-muted mt-4 h-6 max-w-2xl animate-pulse rounded-md motion-reduce:animate-none" />
        <p className="sr-only">Carregando artigos</p>
        <div className="mt-12 max-w-sm">
          <div className="bg-muted h-4 w-36 animate-pulse rounded-md motion-reduce:animate-none" />
          <div className="bg-muted mt-2 h-9 animate-pulse rounded-md motion-reduce:animate-none" />
        </div>
        <ul className="divide-border mt-8 divide-y">
          {["a", "b", "c"].map((item) => (
            <li
              key={item}
              className="grid gap-4 py-7 md:grid-cols-[13.5rem_minmax(0,1fr)] md:gap-8 md:py-8"
            >
              <div className="space-y-3">
                <div className="bg-muted h-9 w-36 animate-pulse rounded-md motion-reduce:animate-none" />
                <div className="bg-muted h-8 w-28 animate-pulse rounded-md motion-reduce:animate-none" />
              </div>
              <div className="space-y-2">
                <div className="bg-muted h-8 max-w-lg animate-pulse rounded-md motion-reduce:animate-none" />
                <div className="bg-muted h-12 animate-pulse rounded-md motion-reduce:animate-none" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
