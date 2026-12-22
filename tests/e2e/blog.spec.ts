import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("blog lista publicados, pesquisa e pagina pela URL", async ({ page }) => {
  await page.goto("/blog");
  await expect(
    page.getByRole("heading", {
      name: "Engenharia de software, na prática.",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Rascunho simulado que não deve aparecer"),
  ).toHaveCount(0);
  await expect(page.getByRole("article")).toHaveCount(6);
  await expect(page.getByLabel("Categoria")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Vamos conversar" }),
  ).toBeVisible();

  await expect(page.getByRole("button", { name: "Pesquisar" })).toHaveCount(0);
  await page.getByLabel("Pesquisar por título").fill("paginacao");
  await expect(page).toHaveURL(/busca=paginacao/);
  await expect(
    page.getByRole("heading", {
      name: "Artigo simulado sobre paginação no servidor",
    }),
  ).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(1);

  await page.goto("/blog?pagina=2");
  await expect(page.getByRole("article")).toHaveCount(3);
  await expect(page.getByRole("link", { name: "2" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(page.getByRole("link", { name: "Anterior" })).toBeVisible();

  await page.goto("/blog?busca=inexistente");
  await expect(
    page.getByRole("heading", {
      name: "Nenhum artigo corresponde a esta busca",
    }),
  ).toBeVisible();
});

test("blog não tem violações automáticas de acessibilidade", async ({
  page,
}) => {
  await page.goto("/blog");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
