import mermaid from "mermaid";

let initialized = false;
let diagramCount = 0;

function ensureMermaid(): void {
  if (initialized) {
    return;
  }

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: "neutral",
    fontFamily: "inherit",
  });
  initialized = true;
}

export function sanitizeMermaidSvg(svg: string): string {
  const cleaned = svg
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");

  if (/<title[\s>]/i.test(cleaned) || /aria-label=/i.test(cleaned)) {
    return cleaned;
  }

  return cleaned.replace(/<svg\b/i, '<svg aria-label="Diagrama do artigo"');
}

export async function renderMermaidDiagram(
  source: string,
): Promise<string | null> {
  ensureMermaid();
  diagramCount += 1;

  try {
    const { svg } = await mermaid.render(
      `blog-mermaid-${diagramCount}`,
      source,
    );
    return sanitizeMermaidSvg(svg);
  } catch {
    return null;
  }
}
