import { test, expect } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

test("opens a case study, locks scroll, closes with Escape, and restores focus", async ({
  page,
}) => {
  const trigger = page.locator('[data-case="daka"]:visible').first()
  const modal = page.locator("#case-modal")
  const dialog = modal.getByRole("dialog")

  await expect(trigger).toBeVisible()
  await trigger.click()

  await expect(modal).toBeVisible()
  await expect(dialog).toBeFocused()
  await expect(
    modal.getByRole("heading", { name: "DAKA", level: 2 }),
  ).toBeVisible()
  await expect(page.locator("body")).toHaveClass(/case-modal-open/)

  await page.keyboard.press("Escape")
  await expect(modal).toBeHidden()
  await expect(page.locator("body")).not.toHaveClass(/case-modal-open/)
  await expect(trigger).toBeFocused()
})

test("loads case files on demand instead of shipping them with the page", async ({
  page,
}) => {
  const response = await page.goto("/")
  const html = await response!.text()

  // The initial HTML must not carry case-study prose: it is fetched when a
  // card is opened, so text readers never see every project twice.
  expect(html).not.toContain("What I Built")
  expect(html).not.toContain("Daka's storefront")

  for (const lang of ["en", "es"]) {
    const payload = await page.request.get(`/case-studies/${lang}.json`)
    expect(payload.ok()).toBe(true)

    const body = await payload.json()
    expect(body.cases.length).toBeGreaterThan(0)
    expect(body.labels.challenge.trim()).not.toBe("")
    expect(body.cases[0].challenge.length).toBeGreaterThan(40)
    expect(body.cases[0].solution.length).toBeGreaterThan(0)
  }
})

test("switches between case studies without leaving the modal open", async ({
  page,
}) => {
  const modal = page.locator("#case-modal")

  await page.locator('[data-case="daka"]:visible').first().click()
  await expect(
    modal.getByRole("heading", { name: "DAKA", level: 2 }),
  ).toBeVisible()

  await page.keyboard.press("Escape")
  await expect(modal).toBeHidden()

  await page.locator('[data-case="hellofund"]:visible').first().click()
  await expect(
    modal.getByRole("heading", { name: "HELLOFUND", level: 2 }),
  ).toBeVisible()
  await expect(
    modal.getByRole("heading", { name: "DAKA", level: 2 }),
  ).toBeHidden()
})
