import { test, expect } from "@playwright/test"

test("poking the dachshund's rear makes it fart", async ({ page }) => {
  await page.addInitScript(() => {
    const prototype = window.AudioContext?.prototype
    if (!prototype) return

    const createOscillator = prototype.createOscillator
    prototype.createOscillator = function (...args) {
      ;(window as Window & { __fartOscillators?: number }).__fartOscillators =
        ((window as Window & { __fartOscillators?: number })
          .__fartOscillators ?? 0) + 1
      return createOscillator.apply(this, args)
    }
  })

  await page.goto("/")

  const wrap = page.locator("[data-dog-wrap]")
  const butt = page.locator("[data-dog-butt]")
  const puff = page.locator(".hero-dog-puff")

  await expect(wrap).toBeVisible()
  await expect(butt).toHaveAttribute(
    "aria-label",
    "Poke the dachshund — it might surprise you",
  )

  await butt.click()
  await page.waitForTimeout(120)

  await expect(wrap).toHaveClass(/is-farting/)
  expect(
    await puff.evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("heroDogPuff")
  // Only the puff reacts; the drawing itself must stay perfectly still.
  expect(
    await page
      .locator(".hero-dog")
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("none")
  expect(
    await page.evaluate(
      () =>
        (window as Window & { __fartOscillators?: number }).__fartOscillators,
    ),
  ).toBeGreaterThan(0)

  await expect(wrap).not.toHaveClass(/is-farting/, { timeout: 2000 })
})
