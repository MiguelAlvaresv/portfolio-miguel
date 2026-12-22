import Image from "next/image";
import type { ReactNode } from "react";
import { MarkdownAsync } from "react-markdown";
import remarkGfm from "remark-gfm";
import { BlogCodeBlock } from "@/modules/blog/components/blog-code-block";
import { BlogMermaid } from "@/modules/blog/components/blog-mermaid";
import { extractAnchorHeadings } from "@/modules/blog/headings";
import { highlightCode } from "@/modules/blog/markdown/highlight";
import { renderMermaidDiagram } from "@/modules/blog/markdown/mermaid";
import { sanitizeUrl } from "@/modules/blog/urls";

function textFromChildren(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }

  if (Array.isArray(children)) {
    return children.map(textFromChildren).join("");
  }

  return "";
}

export async function BlogMarkdown({ content }: { content: string }) {
  const anchors = extractAnchorHeadings(content);
  let headingIndex = 0;

  function nextHeadingId(): string | undefined {
    const heading = anchors[headingIndex];
    headingIndex += 1;
    return heading?.id;
  }

  return (
    <div className="blog-article-body">
      <MarkdownAsync
        remarkPlugins={[remarkGfm]}
        skipHtml
        urlTransform={(url) => sanitizeUrl(url)}
        components={{
          h1: ({ children }) => <h2 id={nextHeadingId()}>{children}</h2>,
          h2: ({ children }) => <h2 id={nextHeadingId()}>{children}</h2>,
          h3: ({ children }) => <h3 id={nextHeadingId()}>{children}</h3>,
          h4: ({ children }) => <h4 id={nextHeadingId()}>{children}</h4>,
          h5: ({ children }) => <h5 id={nextHeadingId()}>{children}</h5>,
          h6: ({ children }) => <h6 id={nextHeadingId()}>{children}</h6>,
          a: ({ href, children }) => {
            const safeHref = sanitizeUrl(href);
            if (!safeHref) {
              return <span>{children}</span>;
            }

            const external = safeHref.startsWith("http");
            return (
              <a
                href={safeHref}
                {...(external
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => {
            const safeSrc = sanitizeUrl(typeof src === "string" ? src : "");
            if (!safeSrc) {
              return null;
            }

            return (
              <Image
                src={safeSrc}
                alt={alt ?? ""}
                width={1600}
                height={900}
                unoptimized={!safeSrc.startsWith("/")}
                className="h-auto w-full rounded-xl"
              />
            );
          },
          table: ({ children }) => (
            <div className="blog-table-scroll">
              <table>{children}</table>
            </div>
          ),
          pre: ({ children }) => <>{children}</>,
          code: async ({ className, children }) => {
            const text = textFromChildren(children).replace(/\n$/, "");
            const language = /language-([\w-]+)/.exec(className ?? "")?.[1];
            const isBlock = Boolean(language) || text.includes("\n");

            if (!isBlock) {
              return <code>{text}</code>;
            }

            if (language === "mermaid") {
              const svg = await renderMermaidDiagram(text);
              return <BlogMermaid svg={svg} source={text} />;
            }

            const html = await highlightCode(text, language);
            return (
              <BlogCodeBlock code={text} html={html} language={language} />
            );
          },
        }}
      >
        {content}
      </MarkdownAsync>
    </div>
  );
}
