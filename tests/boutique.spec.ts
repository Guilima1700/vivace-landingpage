import { expect, test } from "@playwright/test";
import { brand } from "../lib/brand";

test("a landing apresenta as três linhas da Vivace sem busca ou filtros", async ({ page }) => {
  await page.goto("/");
  const showcase = page.getByRole("region", { name: "O que fazemos." });
  await expect(showcase.getByRole("img")).toHaveCount(3);
  await expect(showcase.locator("figcaption")).toHaveText(["Peças em ouro 18k", "Prata", "Semijoias"]);
  await expect(showcase.getByRole("button")).toHaveCount(0);
  await expect(showcase.getByRole("link")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Buscar joias" })).toHaveCount(0);
  await expect(page.locator('a[href^="/joias"]')).toHaveCount(0);
});

test("consultoria confirma escolhas, volta, calcula a indicação e reinicia", async ({ page }) => {
  await page.goto("/");
  const quiz = page.getByRole("region", { name: "Descubra sua joia ideal." });
  await expect(quiz.getByRole("button", { name: "Continuar" })).toBeDisabled();
  await quiz.getByRole("radio", { name: /Marcante/ }).check();
  await quiz.getByRole("button", { name: "Continuar" }).click();
  await expect(quiz.getByText("Etapa 2 de 3")).toBeVisible();
  await quiz.getByRole("radio", { name: "Conquista" }).check();
  await quiz.getByRole("button", { name: "Continuar" }).click();
  await quiz.getByRole("button", { name: "Voltar" }).click();
  await expect(quiz.getByRole("radio", { name: "Conquista" })).toBeChecked();
  await quiz.getByRole("button", { name: "Continuar" }).click();
  await quiz.getByRole("radio", { name: "Anel" }).check();
  await quiz.getByRole("button", { name: "Ver recomendação" }).click();
  await expect(quiz.getByRole("heading", { name: "Anéis de formatura" })).toBeVisible();
  const href = await quiz.getByRole("link", { name: "Conversar sobre a indicação" }).getAttribute("href");
  expect(href).toBe(brand.contactHub);
  await quiz.getByRole("button", { name: "Refazer a consultoria" }).click();
  await expect(quiz.getByRole("radio", { name: /Marcante/ })).not.toBeChecked();
});

test("guia, concierge, Instagram e rota usam a seleção e os dados da loja", async ({ page }) => {
  await page.goto("/");
  const guide = page.getByRole("region", { name: "A ocasião pede uma joia." });
  await guide.getByRole("button", { name: "Casamento" }).click();
  await expect(guide.getByRole("heading", { name: "Pulseiras clássicas" })).toBeVisible();
  await guide.getByRole("button", { name: "Conquista" }).click();
  await expect(guide.getByRole("heading", { name: "Anéis de formatura" })).toBeVisible();
  const gift = await guide.getByRole("link", { name: "Consultar este presente" }).getAttribute("href");
  expect(gift).toBe(brand.contactHub);
  await expect(page.getByRole("link", { name: "Consultar joias no WhatsApp" })).toHaveAttribute("href", brand.contactHub);
  const maps = await page.getByRole("link", { name: "Como chegar", exact: true }).getAttribute("href");
  expect(new URL(maps!).searchParams.get("destination")).toContain("Rua Augusto Maynard, 104");
  const embed = await page.getByTitle(/Mapa da Vivace Joias/).getAttribute("src");
  expect(new URL(embed!).searchParams.get("q")).toContain("Vivace Joias, Rua Augusto Maynard, 104");
  await expect(page.getByRole("link", { name: "Ver @vivacejoalheria" })).toHaveAttribute("href", /instagram.com\/vivacejoalheria/);
});

test("abertura ocupa a janela e o portfólio usa os registros da Vivace", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const size of [{ width: 1440, height: 900 }, { width: 390, height: 680 }, { width: 320, height: 568 }]) {
    await page.setViewportSize(size);
    await page.goto("/", { waitUntil: "domcontentloaded" });
    expect((await page.locator(".boutique-hero").boundingBox())?.height).toBe(size.height);
  }
  await expect(page.getByRole("heading", { name: "Formas de sentir." })).toHaveCount(0);
  const portfolio = page.getByRole("region", { name: "Do desenho à joia." });
  await expect(portfolio.locator(".project-card")).toHaveCount(4);
  await portfolio.getByRole("link", { name: /Aliança com gravações/ }).click();
  await expect(page).toHaveURL(/\/projetos#alianca-gravada$/);
  await expect(page.locator("#alianca-gravada figure")).toHaveCount(2);
  await expect(page.getByRole("link", { name: "Conversar sobre um projeto" })).toHaveAttribute("href", brand.contactHub);
});

test("a galeria cabe no celular e a logo sempre volta ao início", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projetos#anel-rosa");
  await page.locator(".header-inner").getByRole("link", { name: "Vivace Joias, início" }).click();
  await expect(page).toHaveURL(/\/#inicio$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await page.locator("#vitrine").scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
  await page.getByRole("button", { name: "Abrir menu" }).click();
  const menu = page.getByRole("dialog", { name: "Menu principal" });
  await menu.getByRole("link", { name: "Vivace Joias, início" }).click();
  await expect(menu).toBeHidden();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
