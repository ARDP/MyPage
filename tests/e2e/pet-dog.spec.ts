import { test, expect } from "@playwright/test"

test("the coupon dachshund matches the hero size and can be petted", async ({
  page,
}) => {
  await page.goto("/")
  await page.locator("#footer").scrollIntoViewIfNeeded()

  const dog = page.locator("[data-pet-dog]")
  await expect(dog).toBeVisible()
  await expect(dog).toHaveAttribute("aria-label", "Pet the dachshund")

  const widths = await page.evaluate(() => {
    const hero = document.querySelector(".hero-dog")
    const pet = document.querySelector("[data-pet-dog]")
    return {
      hero: hero ? Math.round(hero.getBoundingClientRect().width) : 0,
      pet: pet ? Math.round(pet.getBoundingClientRect().width) : 0,
    }
  })

  expect(widths.hero).toBeGreaterThan(0)
  expect(widths.pet).toBe(widths.hero)

  await dog.click()
  await page.waitForTimeout(120)

  expect(
    await dog.evaluate((element) => element.classList.contains("is-petting")),
  ).toBe(true)
  expect(
    await page
      .locator(".pet-dog__heart")
      .first()
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("pet-dog-heart")

  await expect(dog).not.toHaveClass(/is-petting/, { timeout: 2000 })
})
