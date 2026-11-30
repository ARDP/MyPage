import { test, expect } from "@playwright/test"

test("home page exposes the expected metadata", async ({ page }) => {
  await page.goto("/")

  await expect(page).toHaveTitle(/Alexandrei Delgadillo/)
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /full stack developer/i,
  )

  const canonical = await page
    .locator('link[rel="canonical"]')
    .getAttribute("href")
  expect(canonical).toBeTruthy()
  expect(new URL(canonical as string).pathname).toBe("/")

  const ogImage = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content")
  expect(ogImage).toMatch(/og-image\.png$/)

  const schema = await page
    .locator('script[type="application/ld+json"]')
    .textContent()
  expect(schema).toBeTruthy()
  expect(JSON.parse(schema as string)).toMatchObject({
    "@type": "Person",
    name: "Alexandrei Delgadillo",
  })
})

test("robots.txt and sitemap are generated", async ({ request }) => {
  const robots = await request.get("/robots.txt")
  expect(robots.ok()).toBe(true)
  expect(await robots.text()).toContain("Sitemap:")

  const sitemap = await request.get("/sitemap-index.xml")
  expect(sitemap.ok()).toBe(true)
  expect(await sitemap.text()).toContain("<sitemapindex")
})

test("the 404 page is served with noindex", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist")

  expect(response?.status()).toBe(404)
  await expect(page.getByRole("heading", { name: "404" })).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  )
})
