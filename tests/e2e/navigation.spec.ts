import { test, expect } from "@playwright/test"

test("the floating next-section control walks the page and returns to the top", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")

  const next = page.locator("[data-next-section]")

  await expect(next).toBeVisible()
  await expect(next).toHaveAttribute(
    "aria-label",
    "Go to the next section: About & Skills",
  )

  await next.click()
  await expect(page.locator("#about")).toBeInViewport()
  await expect(next).toHaveAttribute(
    "aria-label",
    "Go to the next section: Work Experience",
  )

  await next.click()
  await expect(page.locator("#experience")).toBeInViewport()
  await expect(next).toHaveAttribute(
    "aria-label",
    "Go to the next section: Projects",
  )

  await next.click()
  await expect(page.locator("#projects")).toBeInViewport()
  await expect(next).toHaveAttribute(
    "aria-label",
    "Go to the next section: Contact",
  )

  await next.click()
  await expect(page.locator("#footer")).toBeInViewport()
  await expect(next).toHaveClass(/is-top/)
  await expect(next).toHaveAttribute("aria-label", "Back to top")

  await next.click()
  await expect(page.locator("#hero")).toBeInViewport()
  await expect(next).toHaveAttribute(
    "aria-label",
    "Go to the next section: About & Skills",
  )
})

test("the Spanish edition localizes the control", async ({ page }) => {
  await page.goto("/es/")

  const next = page.locator("[data-next-section]")
  await expect(next).toBeVisible()
  await expect(next).toHaveAttribute(
    "aria-label",
    "Ir a la siguiente sección: Sobre mí y habilidades",
  )
})
