import { defineConfig, devices } from "@playwright/test"

const PORT = 4399
const baseURL = `http://localhost:${PORT}`

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }]]
    : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  webServer: {
    // CI already ran `npm run build` in an earlier step, so rebuilding here would
    // duplicate the slowest part of the job. Locally there is no previous build,
    // so we still build before serving. `astro preview` fails if `dist` is
    // missing, which keeps the CI path loud instead of testing stale output.
    command: process.env.CI
      ? `npm run preview -- --port ${PORT}`
      : `npm run build && npm run preview -- --port ${PORT}`,
    url: baseURL,
    env: {
      // Deterministic key so the contact form renders in tests. The Web3Forms
      // endpoint is stubbed by tests/e2e/contact-form.spec.ts.
      PUBLIC_WEB3FORMS_KEY:
        process.env.PUBLIC_WEB3FORMS_KEY ?? "test-access-key",
    },
    // Always build and serve what is on disk. Reusing a leftover server from an
    // earlier run silently tests stale HTML, which is how a green suite turns red
    // (or worse, red turns green) for no code reason.
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"] },
    },
  ],
})
