import { normalizeSearchText } from "@/modules/blog/format";
import type { BlogHeading } from "@/modules/blog/types";

const FENCE_PATTERN = /^```/;
const HEADING_PATTERN = /^(#{1,6})\s+(.+?)\s*#*\s*$/;

export type BlogAnchorHeading = {
  id: string;
  text: string;
  level: number;
};

export function slugifyHeading(text: string): string {
  const slug = normalizeSearchText(text)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "secao";
}

export function extractAnchorHeadings(markdown: string): BlogAnchorHeading[] {
  const headings: BlogAnchorHeading[] = [];
  const usedIds = new Map<string, number>();
  let inFence = false;

  for (const line of markdown.split("\n")) {
    if (FENCE_PATTERN.test(line.trim())) {
      inFence = !inFence;
      continue;
    }

    if (inFence) {
      continue;
    }

    const match = HEADING_PATTERN.exec(line);
    if (!match) {
      continue;
    }

    const rawLevel = match[1].length;
    const text = match[2].replace(/[*_`]/g, "").trim();
    headings.push({
      id: uniqueHeadingId(slugifyHeading(text), usedIds),
      text,
      level: rawLevel === 1 ? 2 : rawLevel,
    });
  }

  return headings;
}

export function extractHeadings(markdown: string): BlogHeading[] {
  return extractAnchorHeadings(markdown)
    .filter((heading) => heading.level === 2 || heading.level === 3)
    .map((heading) => ({
      id: heading.id,
      text: heading.text,
      level: heading.level === 3 ? 3 : 2,
    }));
}

function uniqueHeadingId(base: string, usedIds: Map<string, number>): string {
  const count = usedIds.get(base) ?? 0;
  usedIds.set(base, count + 1);
  return count === 0 ? base : `${base}-${count + 1}`;
}
