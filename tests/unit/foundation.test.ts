import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getDatabaseUrl } from "@/config/env";
import { resolveDuration } from "@/lib/motion/presets";
import { isAdminPath, resolveTheme, THEME_STORAGE_KEYS } from "@/lib/theme";

describe("tema", () => {
  it("separa o caminho administrativo do site público", () => {
    expect(isAdminPath("/admin")).toBe(true);
    expect(isAdminPath("/admin/home")).toBe(true);
    expect(isAdminPath("/")).toBe(false);
    expect(isAdminPath("/administracao")).toBe(false);
  });

  it("usa a preferência do sistema só quando não há escolha salva", () => {
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme(null, false)).toBe("light");
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });

  it("grava as duas chaves no script de inicialização", () => {
    const boot = readFileSync(
      path.join(process.cwd(), "public/theme-boot.js"),
      "utf8",
    );
    expect(boot).toContain(THEME_STORAGE_KEYS.public);
    expect(boot).toContain(THEME_STORAGE_KEYS.admin);
  });
});

describe("duração com movimento reduzido", () => {
  it("zera a duração quando o movimento é reduzido", () => {
    expect(resolveDuration("cinematic", true)).toBe(0);
    expect(resolveDuration("fast", false)).toBe(150);
  });
});

describe("ambiente", () => {
  it("rejeita banco sem URL PostgreSQL", () => {
    const previous = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;
    expect(() => getDatabaseUrl()).toThrow(/DATABASE_URL/);
    if (previous === undefined) {
      delete process.env.DATABASE_URL;
    } else {
      process.env.DATABASE_URL = previous;
    }
  });
});
