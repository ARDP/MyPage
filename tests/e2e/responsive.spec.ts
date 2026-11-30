import { test, expect } from "@playwright/test"

const WIDTHS = [320, 375, 768, 1024, 1280]

for (const width of WIDTHS) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/")

    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }))

    expect(
      scrollWidth,
      `Document scrolls horizontally at ${width}px`,
    ).toBeLessThanOrEqual(clientWidth + 1)
  })
}

test("the AWS skill badge is not clipped", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto("/")

  const result = await page.evaluate(() => {
    const badge = [...document.querySelectorAll(".newspaper-badge")].find(
      (element) => element.textContent?.trim() === "AWS",
    )
    const column = document.querySelector(".classifieds-column")
    const grid = document.querySelector(".skills-grid")

    if (!badge || !column || !grid) return null

    const badgeRect = badge.getBoundingClientRect()
    const columnRect = column.getBoundingClientRect()

    return {
      found: true,
      overflow: getComputedStyle(grid).overflow,
      badgeBottom: badgeRect.bottom,
      columnBottom: columnRect.bottom,
      hasWidth: badgeRect.width > 0,
    }
  })

  expect(result).not.toBeNull()
  expect(result?.hasWidth).toBe(true)
  expect(result?.overflow).toBe("visible")
  expect(
    (result?.badgeBottom ?? Infinity) <= (result?.columnBottom ?? 0) + 0.5,
    "AWS badge extends past the skills column",
  ).toBe(true)
})
