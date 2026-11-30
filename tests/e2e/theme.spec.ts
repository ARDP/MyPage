import { test, expect } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
  await page.evaluate(() => localStorage.removeItem("theme"))
  await page.reload()
})

test("night edition toggles, updates theme-color, and persists", async ({
  page,
}) => {
  const html = page.locator("html")
  const themeColor = page.locator("meta#theme-color")

  await expect(html).not.toHaveClass(/dark/)

  await page.getByRole("button", { name: "Night theme" }).click()
  await expect(html).toHaveClass(/dark/)
  await expect(themeColor).toHaveAttribute("content", "#0d0c0a")
  expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("dark")

  await page.reload()
  await expect(html).toHaveClass(/dark/)

  await page.getByRole("button", { name: "Day theme" }).click()
  await expect(html).not.toHaveClass(/dark/)
  await expect(themeColor).toHaveAttribute("content", "#fffdf5")
  expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light")
})

test.describe("with a dark device preference", () => {
  test.use({ colorScheme: "dark" })

  test("follows the device until the visitor chooses an edition", async ({
    page,
  }) => {
    await expect(page.locator("html")).toHaveClass(/dark/)

    await page.getByRole("button", { name: "Day theme" }).click()
    await expect(page.locator("html")).not.toHaveClass(/dark/)

    await page.reload()
    await expect(page.locator("html")).not.toHaveClass(/dark/)
  })
})
