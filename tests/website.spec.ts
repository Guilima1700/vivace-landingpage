import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { brand } from "../lib/brand";

const routes = [
  "/", "/projetos", "/colecoes", "/colecoes/essencia", "/colecoes/luz-serena", "/colecoes/vinculos", "/joias",
  "/joias/anel-essencia", "/joias/brincos-gota", "/joias/colar-luz", "/joias/pulseira-onda",
  "/joias/aliancas-vinculo", "/joias/brincos-entrelaco", "/sobre", "/contato", "/privacidade",
];

test("páginas, imagens e navegação local respondem sem erros de console", async ({ page, request }) => {
  test.setTimeout(60_000);
  const failures: string[] = [];
  const linked = new Set<string>();
  page.on("pageerror", (error) => failures.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") failures.push(message.text()); });
  for (const route of routes) {
    expect((await page.goto(route))?.status(), route).toBe(200);
    await expect(page.locator("h1"), route).toHaveCount(1);
    const htmlAssets = await page.locator("img").evaluateAll((images) =>
      images.filter((image) => image instanceof HTMLImageElement).map((image) => image.currentSrc || image.src).filter(Boolean)
    );
    const hrefs = await page.getByRole("link").evaluateAll((anchors) => anchors
      .map((anchor) => new URL((anchor as HTMLAnchorElement).href))
      .filter((url) => url.origin === location.origin)
      .map((url) => url.pathname)
    );
    for (const address of [...hrefs, ...htmlAssets]) linked.add(address);
  }
  for (const href of linked) expect((await request.get(href)).ok(), href).toBeTruthy();
  expect(failures).toEqual([]);
});

test("filtros, busca com acento e ordenação têm estado compartilhável", async ({ page }) => {
  await page.goto("/joias?categoria=Brincos#busca");
  await expect(page.getByRole("button", { name: "Brincos", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".product-card")).toHaveCount(2);
  await page.getByLabel("Ordenar por").selectOption("za");
  await expect(page.locator(".product-card h3").first()).toHaveText("Brincos Gota");
  await page.getByRole("searchbox", { name: "Buscar joias" }).pressSequentially("entrelaco");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(page.locator(".product-card h3")).toHaveText("Brincos Entrelaço");
  await expect(page).toHaveURL(/busca=entrelaco/);
  await page.reload();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("searchbox").fill("resultado impossível");
  await expect(page.getByRole("heading", { name: "Nenhuma joia encontrada." })).toBeVisible();
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(page.locator(".product-card")).toHaveCount(6);
});

test("galeria de joia permite selecionar e ampliar fotos usando o teclado", async ({ page }) => {
  await page.goto("/joias/anel-essencia");
  await page.getByRole("button", { name: /Foto 2:/ }).click();
  const zoom = page.getByRole("button", { name: /Ampliar foto de Anel Essência/ });
  await zoom.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: /Fotografias de Anel Essência/ });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("status")).toHaveText("Foto 2 de 2");
  await expect(dialog.getByRole("img")).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("status")).toHaveText("Foto 1 de 2");
  await dialog.getByRole("button", { name: "Aumentar ampliação" }).click();
  await expect(dialog.getByRole("button", { name: "Reduzir ampliação" })).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(zoom).toBeFocused();
});

test("contato preserva o assunto da joia e valida antes de preparar o e-mail", async ({ page }) => {
  await page.goto("/joias/anel-essencia");
  const whatsapp = await page.getByRole("link", { name: "Consultar esta joia" }).getAttribute("href");
  expect(whatsapp).toBe(brand.contactHub);
  await page.goto("/contato?assunto=a%20pe%C3%A7a%20Anel%20Ess%C3%AAncia");
  await expect(page.getByLabel(/Assunto/)).toHaveValue("a peça Anel Essência");
  await page.getByRole("button", { name: "Abrir no e-mail" }).click();
  await expect(page.getByLabel("Nome", { exact: true })).toBeFocused();
  await page.getByLabel("Nome", { exact: true }).fill("Pessoa de Teste");
  await page.getByLabel("E-mail", { exact: true }).fill("teste@example.invalid");
  await page.getByLabel("Como podemos ajudar?").fill("Gostaria de saber mais sobre o Anel Essência.");
  await page.getByRole("button", { name: "Abrir no e-mail" }).click();
  const email = page.getByRole("link", { name: "Abrir novamente" });
  await expect(email).toHaveAttribute("href", /mailto:vivaceouro@gmail\.com\?subject=.*Anel%20Ess%C3%AAncia/);
});

test("404 e metadados de descoberta respeitam o ambiente", async ({ page, request }) => {
  expect((await page.goto("/joias/peca-inexistente"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Essa página se perdeu." })).toBeVisible();
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.headers()["content-type"]).toContain("xml");
  await page.goto("/joias/anel-essencia");
  await expect(page).toHaveTitle("Anel Essência | Vivace Joias");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const contact = await request.post("/api/contato", { form: { name: "Teste" } });
  expect(contact.status()).toBe(503);
});

test("menu mobile e contraste básico em páginas públicas", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  const drawer = page.getByRole("dialog", { name: "Menu principal" });
  await expect(drawer).toBeVisible();
  await drawer.getByRole("link", { name: "Projetos" }).click();
  await expect(page).toHaveURL(/\/projetos$/);
  await expect(drawer).toBeHidden();

  for (const route of ["/", "/projetos", "/joias", "/contato", "/sobre", "/privacidade"]) {
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), route).toBe(true);
    const scan = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(scan.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) })), route).toEqual([]);
  }
});
