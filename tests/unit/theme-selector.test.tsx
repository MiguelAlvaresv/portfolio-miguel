import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ThemeSelector } from "@/components/theme/theme-selector";
import { THEME_STORAGE_KEYS } from "@/lib/theme";

describe("seletor de tema", () => {
  it("persiste claro ou escuro na chave do ambiente", async () => {
    const user = userEvent.setup();
    render(<ThemeSelector scope="public" />);

    await user.click(screen.getByRole("radio", { name: "Escuro" }));

    expect(window.localStorage.getItem(THEME_STORAGE_KEYS.public)).toBe("dark");
    expect(document.documentElement).toHaveClass("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEYS.admin)).toBeNull();
  });
});
