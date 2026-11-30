import { test, expect } from "@playwright/test"

test.describe("language switch", () => {
  test("switches between the English and Spanish editions", async ({
    page,
  }) => {
    await page.goto("/")

    const html = page.locator("html")
    await expect(html).toHaveAttribute("lang", "en")

    const spanish = page.getByRole("link", { name: "Español" })
    await expect(spanish).not.toHaveAttribute("aria-current", "page")
    await spanish.click()

    await expect(page).toHaveURL(/\/es\/$/)
    expect(new URL(page.url()).pathname).toBe("/es/")
    await expect(html).toHaveAttribute("lang", "es")

    // Chrome, hero and sections all speak Spanish.
    await expect(page.getByRole("link", { name: "Español" })).toHaveAttribute(
      "aria-current",
      "page",
    )
    await expect(
      page.getByRole("heading", { name: /Sobre el Autor/i }),
    ).toBeVisible()
    await expect(
      page.getByRole("button", { name: "Tema de noche" }),
    ).toBeVisible()
    await expect(page.getByText("DISPONIBLE PARA CONTRATAR")).toBeVisible()

    // And back again.
    await page.getByRole("link", { name: "English" }).click()
    await expect(page).toHaveURL(/\/$/)
    expect(new URL(page.url()).pathname).toBe("/")
    await expect(html).toHaveAttribute("lang", "en")
    await expect(page.getByText("AVAILABLE FOR HIRE")).toBeVisible()
  })

  test("keeps the chosen theme across editions", async ({ page }) => {
    await page.goto("/")
    await page.evaluate(() => localStorage.removeItem("theme"))
    await page.reload()

    await page.getByRole("button", { name: "Night theme" }).click()
    await expect(page.locator("html")).toHaveClass(/dark/)

    await page.getByRole("link", { name: "Español" }).click()
    await expect(page).toHaveURL(/\/es\/$/)
    await expect(page.locator("html")).toHaveClass(/dark/)
  })

  test("localizes the case study modal", async ({ page }) => {
    await page.goto("/es/")

    await page.locator('[data-case="daka"]:visible').first().click()

    const modal = page.locator("#case-modal")
    await expect(modal).toBeVisible()
    await expect(
      modal.getByRole("heading", { name: "Daka", level: 2 }),
    ).toBeVisible()
    await expect(modal.getByRole("heading", { name: "El Reto" })).toBeVisible()
    await expect(
      modal.getByRole("button", { name: "Cerrar el caso" }),
    ).toBeVisible()

    await page.keyboard.press("Escape")
    await expect(modal).toBeHidden()
  })

  // A component that forgets useI18n() shows up as English chrome on /es/.
  test("the Spanish edition has no untranslated chrome", async ({ page }) => {
    await page.goto("/es/")

    // innerText reflects text-transform, so headings arrive uppercased.
    const text = (await page.locator("body").innerText()).toLowerCase()
    const englishOnly = [
      "career ledger",
      "daily laugh",
      "the challenge",
      "what i built",
      "the outcome",
      "tech & scope",
      "read case",
      "view case",
      "available for hire",
      "contact me",
      "limited time",
      "back to projects",
      "skip to content",
    ]

    for (const phrase of englishOnly) {
      expect(text, `"${phrase}" is still English on /es/`).not.toContain(phrase)
    }

    // Sanity check that we actually read Spanish copy, not an empty body.
    expect(text).toContain("disponible para contratar")
    expect(text).toContain("trayectoria profesional")
  })
})

test.describe("hreflang", () => {
  test("publishes alternates from the English edition", async ({ page }) => {
    await page.goto("/")

    const es = page.locator('link[rel="alternate"][hreflang="es"]')
    const en = page.locator('link[rel="alternate"][hreflang="en"]')
    const xDefault = page.locator('link[rel="alternate"][hreflang="x-default"]')

    await expect(es).toHaveAttribute("href", /\/es\/$/)
    await expect(en).toHaveAttribute("href", /\/$/)
    await expect(xDefault).toHaveAttribute("href", /\/$/)
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      "content",
      "en_US",
    )
  })

  test("publishes alternates from the Spanish edition", async ({ page }) => {
    await page.goto("/es/")

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /\/es\/$/,
    )
    await expect(
      page.locator('link[rel="alternate"][hreflang="en"]'),
    ).toHaveAttribute("href", /\/$/)
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      "content",
      "es_ES",
    )
  })
})

test.describe("Spanish layout", () => {
  for (const width of [320, 375, 768, 1024, 1280]) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto("/es/")

      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }))

      expect(
        scrollWidth,
        `La página se desborda horizontalmente a ${width}px`,
      ).toBeLessThanOrEqual(clientWidth + 1)
    })
  }
})
