export function BlogMermaid({
  svg,
  source,
}: {
  svg: string | null;
  source: string;
}) {
  if (!svg) {
    return (
      <figure className="blog-code-block my-6">
        <figcaption className="border-border text-muted-foreground border-b px-3 py-2 font-mono text-xs tracking-wide uppercase">
          Diagrama indisponível
        </figcaption>
        <pre className="blog-code-scroll p-4">
          <code>{source}</code>
        </pre>
      </figure>
    );
  }

  return (
    <figure className="blog-mermaid border-border bg-surface my-6 overflow-x-auto rounded-xl border p-4">
      <div
        // biome-ignore lint/security/noDangerouslySetInnerHtml: SVG do Mermaid com securityLevel strict e sanitização adicional.
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </figure>
  );
}
