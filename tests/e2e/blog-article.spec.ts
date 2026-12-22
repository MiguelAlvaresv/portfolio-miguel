import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("artigo publicado renderiza leitura, sumário e relacionados", async ({
  page,
}) => {
  await page.goto("/blog/artigo-simulado-limites-de-modulo");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Artigo simulado sobre limites de módulo",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Trilha de navegação" }),
  ).toContainText("Blog");
  await expect(page.getByRole("heading", { name: "Introdução" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Introdução" })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Copiar código" }),
  ).toBeVisible();
  await expect(page.getByText("Diagrama indisponível")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Artigos relacionados" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Artigo simulado sobre limites de módulo" }),
  ).toHaveCount(0);
  await expect(page.getByText("Rascunho simulado")).toHaveCount(0);

  await page.getByRole("link", { name: "Introdução" }).click();
  await expect(page).toHaveURL(/#introducao/);
});

test("artigo sem capa e sem headings omite capa e sumário", async ({
  page,
}) => {
  await page.goto("/blog/artigo-simulado-sem-capa");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Artigo simulado sem capa",
    }),
  ).toBeVisible();
  await expect(page.locator("article img")).toHaveCount(0);
  await expect(page.getByText("Neste artigo")).toHaveCount(0);
});

test("rascunho e slug inexistente respondem como não encontrados", async ({
  page,
}) => {
  const draft = await page.goto("/blog/rascunho-simulado-oculto");
  expect(draft?.status()).toBe(404);
  await expect(
    page.getByText("Rascunho simulado que não deve aparecer"),
  ).toHaveCount(0);

  const missing = await page.goto("/blog/slug-inexistente");
  expect(missing?.status()).toBe(404);
});

test("artigo publicado não tem violações automáticas de acessibilidade", async ({
  page,
}) => {
  await page.goto("/blog/artigo-simulado-limites-de-modulo");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
