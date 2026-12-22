import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("temas do site e do painel permanecem independentes", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-theme-ready='true']").waitFor();
  const activateDark = page.getByRole("button", { name: "Ativar tema escuro" });
  if (await activateDark.isVisible()) {
    await activateDark.click();
  } else {
    await page.getByRole("button", { name: "Ativar tema claro" }).click();
    await activateDark.click();
  }
  await expect(page.locator("html")).toHaveClass(/dark/);

  await page.goto("/admin");
  await page.locator("[data-theme-ready='true']").waitFor();
  await page
    .getByRole("group", { name: "Tema do painel" })
    .getByText("Claro", { exact: true })
    .click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);

  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/dark/);
  await expect(
    page.getByRole("heading", { name: "Miguel Alvares" }),
  ).toBeVisible();
});

test("home e painel não têm violações automáticas de acessibilidade", async ({
  page,
}) => {
  for (const path of ["/", "/admin"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  }
});
