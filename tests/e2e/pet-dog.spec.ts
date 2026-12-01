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

  const motion = await dog.evaluate((element) => {
    const lean = element.querySelector(".pet-dog__lean")
    const body = element.querySelector(".pet-dog__body")
    const head = element.querySelector(".pet-dog__head")
    return {
      leanAnimation: lean ? getComputedStyle(lean).animationName : null,
      leanBox: lean ? getComputedStyle(lean).transformBox : null,
      bodyInLean: Boolean(body?.closest(".pet-dog__lean")),
      headInLean: Boolean(head?.closest(".pet-dog__lean")),
      bodyAnimation: body ? getComputedStyle(body).animationName : null,
      headAnimation: head ? getComputedStyle(head).animationName : null,
    }
  })

  // The head and body lean out of the hole together. Moving only the head
  // made it slide off the neck, so the shared lean group carries the motion
  // and pivots on the rabbit hole instead of nudging either layer alone.
  expect(motion.leanAnimation).toBe("pet-dog-lean")
  expect(motion.leanBox).toBe("view-box")
  expect(motion.bodyInLean).toBe(true)
  expect(motion.headInLean).toBe(true)
  expect(motion.bodyAnimation).toBe("none")
  expect(motion.headAnimation).toBe("none")

  await expect(dog).not.toHaveClass(/is-petting/, { timeout: 2000 })
})
