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

  await expect(form.locator("[data-contact-status]")).toHaveText(/Message sent/)

  expect(captured.payload).toMatchObject({
    access_key: "test-access-key",
    name: "Alex Visitor",
    email: "visitor@example.com",
  })
  expect(String(captured.payload?.message)).toContain("React role")

  // Only the whitelisted fields leave the page: no honeypot, no surprises.
  expect(Object.keys(captured.payload ?? {}).sort()).toEqual([
    "access_key",
    "email",
    "from_name",
    "message",
    "name",
    "subject",
  ])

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
  await expect(form.locator("[data-contact-status]")).toHaveText(/Message sent/)
  expect(calls).toBe(0)
})

test("rejects markup and script injection without calling the endpoint", async ({
  page,
}) => {
  let calls = 0
  let dialogs = 0

  page.on("dialog", async (dialog) => {
    dialogs += 1
    await dialog.dismiss()
  })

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

  await form.getByLabel("Name").fill("Alex Visitor")
  await form.getByLabel("Email").fill("visitor@example.com")
  await form
    .getByLabel("Message")
    .fill('<script>alert("xss")</script> hello, this is long enough.')

  await page.waitForTimeout(3100)
  await form.getByRole("button", { name: "Send" }).click()

  await expect(form.locator("[data-contact-status]")).toHaveText(/plain text/)
  await expect(form.getByLabel("Message")).toHaveAttribute(
    "aria-invalid",
    "true",
  )
  expect(calls).toBe(0)
  expect(dialogs).toBe(0)
})

test("rejects upload payloads and injected file inputs", async ({ page }) => {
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

  // The shipped form is text-only.
  await expect(form.locator('input[type="file"]')).toHaveCount(0)

  await form.getByLabel("Name").fill("Alex Visitor")
  await form.getByLabel("Email").fill("visitor@example.com")
  await form
    .getByLabel("Message")
    .fill("Here is the image: data:image/png;base64,iVBORw0KGgoAAAANSUhEUg==")

  await page.waitForTimeout(3100)
  await form.getByRole("button", { name: "Send" }).click()

  await expect(form.locator("[data-contact-status]")).toHaveText(/plain text/)
  expect(calls).toBe(0)

  // Even if something injects a file input, the script drops the File object.
  await form.evaluate((element) => {
    const input = document.createElement("input")
    input.type = "file"
    input.name = "attachment"
    const transfer = new DataTransfer()
    transfer.items.add(
      new File(["payload"], "payload.txt", { type: "text/plain" }),
    )
    input.files = transfer.files
    element.append(input)
  })

  await form.getByLabel("Message").fill("Hello, this message is long enough.")
  await form.getByRole("button", { name: "Send" }).click()

  await expect(form.locator("[data-contact-status]")).toHaveText(
    /Couldn't send that/,
  )
  expect(calls).toBe(0)
})

test("rate limits a browser that has already sent three messages", async ({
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
  await page.evaluate(() => {
    const now = Date.now()
    localStorage.setItem(
      "contact-submits",
      JSON.stringify([now, now - 1000, now - 2000]),
    )
  })
  await page.reload()

  const form = page.locator("[data-contact-form]")
  await expect(form).toBeVisible()
  await form.scrollIntoViewIfNeeded()

  await form.getByLabel("Name").fill("Alex Visitor")
  await form.getByLabel("Email").fill("visitor@example.com")
  await form
    .getByLabel("Message")
    .fill("Hello, I would like to talk about a React role.")

  await page.waitForTimeout(3100)
  await form.getByRole("button", { name: "Send" }).click()

  await expect(form.locator("[data-contact-status]")).toHaveText(
    /Too many messages/,
  )
  expect(calls).toBe(0)
})

test("does not start a second request while one is in flight", async ({
  page,
}) => {
  let calls = 0
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })

  await page.route(ENDPOINT, async (route) => {
    calls += 1
    await gate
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

  await page.waitForTimeout(3100)
  await form.getByRole("button", { name: "Send" }).click()

  await expect(form.locator("[data-contact-status]")).toHaveText(/Sending/)
  await expect.poll(() => calls).toBe(1)

  // Enter / requestSubmit() during the request must be ignored.
  await form.evaluate((element) => (element as HTMLFormElement).requestSubmit())
  await page.waitForTimeout(200)
  expect(calls).toBe(1)

  release()
  await expect(form.locator("[data-contact-status]")).toHaveText(/Message sent/)
  expect(calls).toBe(1)
})

test("enforces a cooldown after a successful send", async ({ page }) => {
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

  const fill = async (message: string) => {
    await form.getByLabel("Name").fill("Alex Visitor")
    await form.getByLabel("Email").fill("visitor@example.com")
    await form.getByLabel("Message").fill(message)
  }

  await fill("Hello, I would like to talk about a React role.")
  await page.waitForTimeout(3100)
  await form.getByRole("button", { name: "Send" }).click()
  await expect(form.locator("[data-contact-status]")).toHaveText(/Message sent/)
  expect(calls).toBe(1)

  // Immediately trying again is blocked by the cooldown.
  await fill("A second message sent right after the first one.")
  await form.getByRole("button", { name: "Send" }).click()

  await expect(form.locator("[data-contact-status]")).toHaveText(
    /wait a few seconds/,
  )
  expect(calls).toBe(1)
})

test("trims and strips invisible characters before sending", async ({
  page,
}) => {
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

  await form.getByLabel("Name").fill("  Alex\u200B Visitor  ")
  await form.getByLabel("Email").fill("visitor@example.com")
  await form
    .getByLabel("Message")
    .fill("  Hello,\r\n\r\n\r\nthis message has extra blank lines.  ")

  await page.waitForTimeout(3100)
  await form.getByRole("button", { name: "Send" }).click()

  await expect(form.locator("[data-contact-status]")).toHaveText(/Message sent/)
  expect(captured.payload).toMatchObject({
    name: "Alex Visitor",
    email: "visitor@example.com",
    message: "Hello,\n\nthis message has extra blank lines.",
  })
})
