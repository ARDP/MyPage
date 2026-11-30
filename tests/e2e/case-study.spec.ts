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
