import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { motionDuration } from "@/lib/motion/presets";

const motionCss = readFileSync(
  path.join(process.cwd(), "src/styles/tokens/motion.css"),
  "utf8",
);

describe("presets de movimento", () => {
  it("mantém as durações do manual também no CSS", () => {
    for (const duration of Object.values(motionDuration)) {
      expect(motionCss).toContain(`${duration}ms`);
    }
  });
});
