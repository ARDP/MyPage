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

test("the AWS skill sign is not clipped", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto("/")

  const result = await page.evaluate(() => {
    const sign = [...document.querySelectorAll(".skill-sign")].find(
      (element) => element.textContent?.trim() === "AWS",
    )
    const panel = document.querySelector(".skills-panel")

    if (!sign || !panel) return null

    const signRect = sign.getBoundingClientRect()
    const panelRect = panel.getBoundingClientRect()

    return {
      found: true,
      signRight: signRect.right,
      signBottom: signRect.bottom,
      panelRight: panelRect.right,
      panelBottom: panelRect.bottom,
      hasWidth: signRect.width > 0,
    }
  })

  expect(result).not.toBeNull()
  expect(result?.hasWidth).toBe(true)
  expect(
    (result?.signRight ?? Infinity) <= (result?.panelRight ?? 0) + 0.5,
    "AWS sign extends past the skills panel",
  ).toBe(true)
  expect(
    (result?.signBottom ?? Infinity) <= (result?.panelBottom ?? 0) + 0.5,
    "AWS sign extends past the skills panel",
  ).toBe(true)
})
