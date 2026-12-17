import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const adminRoot = path.join(process.cwd(), "src/app/(admin)");
const forbidden = [
  /from ["']motion/,
  /from ["']gsap/,
  /components\/motion/,
  /components\/graphics/,
];

function sourceFiles(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const fullPath = path.join(directory, entry);
    if (statSync(fullPath).isDirectory()) {
      return sourceFiles(fullPath);
    }
    return fullPath.endsWith(".ts") || fullPath.endsWith(".tsx")
      ? [fullPath]
      : [];
  });
}

describe("painel sem movimento decorativo", () => {
  it("não importa Motion, GSAP nem gráficos do site público", () => {
    const violations = sourceFiles(adminRoot).flatMap((file) => {
      const source = readFileSync(file, "utf8");
      return forbidden.some((pattern) => pattern.test(source))
        ? [path.relative(process.cwd(), file)]
        : [];
    });

    expect(violations).toEqual([]);
  });
});
