import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { THEME_STORAGE_KEYS } from "@/lib/theme";

describe("alternância de tema por ícone", () => {
  it("persiste claro ou escuro na chave do site e não altera o painel", async () => {
    const user = userEvent.setup();
    document.documentElement.classList.remove("dark");
    render(<ThemeToggle scope="public" />);

    await user.click(screen.getByRole("button", { name: /tema/i }));

    expect(window.localStorage.getItem(THEME_STORAGE_KEYS.public)).toBe("dark");
    expect(document.documentElement).toHaveClass("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEYS.admin)).toBeNull();

    await user.click(screen.getByRole("button", { name: /tema/i }));

    expect(window.localStorage.getItem(THEME_STORAGE_KEYS.public)).toBe(
      "light",
    );
    expect(document.documentElement).not.toHaveClass("dark");
    document.documentElement.classList.remove("dark");
  });
});
