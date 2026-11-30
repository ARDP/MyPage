import { test, expect } from "@playwright/test"

/**
 * The form only renders when PUBLIC_WEB3FORMS_KEY is set at build time.
 * playwright.config.ts supplies a test key, and these tests stub Web3Forms so
 * nothing ever leaves the machine.
 */

const ENDPOINT = "https://api.web3forms.com/submit"

test("sends a valid message and confirms it", async ({ page }) => {
  const captured: { payload?: Record<string, unknown> } = {}

  await page.route(ENDPOINT, async (route) => {
    captured.payload = route.request().postDataJSON()
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true }),
    })
  })

  await page.goto("/")

  const form = page.locator("[data-contact-form]")
  await expect(form).toBeVisible()
  await form.scrollIntoViewIfNeeded()

  await form.getByLabel("Name").fill("Alex Visitor")
  await form.getByLabel("Email").fill("visitor@example.com")
  await form
    .getByLabel("Message")
    .fill("Hello, I would like to talk about a React role.")

  // The form ignores submissions faster than a person could type.
  await page.waitForTimeout(3100)

  await form.getByRole("button", { name: "Send" }).click()

  await expect(form.locator("[data-contact-status]")).toHaveText(
    /Message sent/,
  )

  expect(captured.payload).toMatchObject({
    access_key: "test-access-key",
    name: "Alex Visitor",
    email: "visitor@example.com",
  })
  expect(String(captured.payload?.message)).toContain("React role")

  // A sent form clears itself so it cannot be double-submitted by habit.
  await expect(form.getByLabel("Message")).toHaveValue("")
})

test("drops a honeypot submission without calling the endpoint", async ({
  page,
}) => {
  let calls = 0

  await page.route(ENDPOINT, async (route) => {
    calls += 1
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true }),
    })
  })

  await page.goto("/")

  const form = page.locator("[data-contact-form]")
  await expect(form).toBeVisible()
  await form.scrollIntoViewIfNeeded()

  await form.getByLabel("Name").fill("Spam Bot")
  await form.getByLabel("Email").fill("bot@example.com")
  await form.getByLabel("Message").fill("Buy cheap things at https://spam.test")
  await form
    .locator('input[name="botcheck"]')
    .evaluate((input: HTMLInputElement) => {
      input.value = "http://spam.test"
    })

  await form.getByRole("button", { name: "Send" }).click()

  // The bot sees a success message but nothing is sent.
  await expect(form.locator("[data-contact-status]")).toHaveText(
    /Message sent/,
  )
  expect(calls).toBe(0)
})
