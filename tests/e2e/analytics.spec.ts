import { test, expect } from "@playwright/test"

test("sends analytics events for modals, scroll depth, and dwell time", async ({
  page,
}) => {
  await page.goto("/")

  // Let the hero hold the viewport long enough to count as dwell time.
  await page.waitForTimeout(1_600)

  const trigger = page.locator('[data-case="daka"]:visible').first()
  await expect(trigger).toBeVisible()
  await trigger.click()
  await expect(page.locator("#case-modal")).toBeVisible()

  await page.keyboard.press("Escape")
  await expect(page.locator("#case-modal")).toBeHidden()

  // Click tracking is opt-in via data-track attributes.
  await page.locator('[data-theme-value="dark"]:visible').click()

  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  )
  await page.waitForTimeout(150)

  // pagehide is the final flush point; simulate the visitor leaving.
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")))

  const names = await page.evaluate(() => {
    const queue = (window as Window & { dataLayer?: unknown[] }).dataLayer ?? []

    // GTM mode pushes { event, ...params }; the gtag fallback pushes
    // ["event", name, params] or an Arguments object with the same shape.
    return queue.flatMap((entry) => {
      if (!entry || typeof entry !== "object") return []

      const event = (entry as { event?: unknown }).event
      if (typeof event === "string") return [event]

      const command = entry as ArrayLike<unknown>
      return command[0] === "event" && typeof command[1] === "string"
        ? [command[1]]
        : []
    })
  })

  expect(names).toContain("modal_open")
  expect(names).toContain("modal_close")
  expect(names).toContain("theme_change")
  expect(names).toContain("scroll_depth")
  expect(names).toContain("section_dwell")
  expect(names).toContain("top_section")
})
