import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
  args: ["--allow-file-access-from-files"],
});

try {
  const page = await browser.newPage();
  await page.goto(new URL("../docs/manual-vivace.html", import.meta.url).href);
  await page.evaluate(() => document.fonts.ready);
  const failedImages = await page.locator("img").evaluateAll((images) => images.filter((image) => !image.naturalWidth).length);
  if (failedImages) throw new Error("Há imagens do manual que não foram carregadas.");
  const output = new URL("../output/pdf/", import.meta.url);
  await mkdir(output, { recursive: true });
  await page.pdf({
    path: fileURLToPath(new URL("Vivace-Manual-de-Marca-Digital.pdf", output)),
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
  });
} finally {
  await browser.close();
}
