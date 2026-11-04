import { test, expect, type Page } from "@playwright/test";

// Regla: el "Consejo del día" de principiantes cambia cada día natural.
const HOY = "2026-11-04T12:00:00Z";
const MAÑANA = "2026-11-05T12:00:00Z";

async function leerConsejo(page: Page, fecha: string, ruta: string) {
  await page.clock.setFixedTime(new Date(fecha));
  await page.goto(ruta);
  const texto = await page
    .getByRole("heading", { name: /Consejo del d[ií]a/i })
    .locator("xpath=following-sibling::p[1]")
    .innerText();
  return texto.replace(/\s+/g, " ").trim();
}

test("el consejo del día cambia al cambiar la fecha", async ({ page }) => {
  const hoy = await leerConsejo(page, HOY, "/");
  const mañana = await leerConsejo(page, MAÑANA, "/");
  expect(hoy.length).toBeGreaterThan(20);
  expect(mañana).not.toBe(hoy);
});

test("el consejo del día no cambia dentro de la misma jornada", async ({ page }) => {
  const primera = await leerConsejo(page, HOY, "/");
  const segunda = await leerConsejo(page, HOY, "/");
  expect(segunda).toBe(primera);
});

test("portada y página de Tips Principiantes muestran el mismo consejo", async ({
  page,
}) => {
  const enPortada = await leerConsejo(page, HOY, "/");
  const enTips = await leerConsejo(page, HOY, "/tips-principiantes");
  expect(enTips).toBe(enPortada);
});

test("se indica la fecha del consejo mostrado", async ({ page }) => {
  await page.clock.setFixedTime(new Date(HOY));
  await page.goto("/");
  await expect(
    page.getByText("4 de noviembre de 2026", { exact: false })
  ).toBeVisible();
});
