"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function BlogCodeBlock({
  code,
  html,
  language,
}: {
  code: string;
  html: string | null;
  language?: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  const feedback =
    status === "copied"
      ? "Código copiado"
      : status === "error"
        ? "Não foi possível copiar o código"
        : "Copiar código";

  return (
    <figure className="blog-code-block my-6">
      <figcaption className="border-border flex items-center justify-between gap-3 border-b px-3 py-2">
        <span className="text-muted-foreground font-mono text-xs tracking-wide uppercase">
          {language || "código"}
        </span>
        <button
          type="button"
          onClick={copyCode}
          className="text-foreground hover:text-primary focus-visible:ring-ring/50 inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm outline-none focus-visible:ring-3"
        >
          {status === "copied" ? (
            <Check aria-hidden="true" className="size-4" />
          ) : (
            <Copy aria-hidden="true" className="size-4" />
          )}
          <span>{feedback}</span>
        </button>
      </figcaption>
      <div className="blog-code-scroll">
        {html ? (
          <div
            // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki escapa o código antes de gerar o HTML destacado.
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <pre>
            <code>{code}</code>
          </pre>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {status === "idle" ? "" : feedback}
      </p>
    </figure>
  );
}
