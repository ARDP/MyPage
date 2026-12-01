import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"

interface Header {
  key: string
  value: string
}

interface HeaderRule {
  source: string
  headers: Header[]
}

const config = JSON.parse(
  readFileSync(resolve(process.cwd(), "vercel.json"), "utf8"),
) as { headers: HeaderRule[] }

const rule = config.headers.find((entry) => entry.source === "/(.*)")

if (!rule) throw new Error("vercel.json is missing the catch-all header rule")

const headers = new Map(
  rule.headers.map((header) => [header.key.toLowerCase(), header.value]),
)

const header = (key: string): string => headers.get(key.toLowerCase()) ?? ""

describe("deployment security headers", () => {
  it("sets a content security policy with no broad default sources", () => {
    const csp = header("Content-Security-Policy")

    expect(csp).toContain("default-src 'self'")
    expect(csp).toContain("object-src 'none'")
    expect(csp).toContain("base-uri 'self'")
    expect(csp).toContain("frame-ancestors 'none'")
    expect(csp).not.toContain("default-src *")
    expect(csp).not.toContain("'unsafe-eval'")
  })

  it("allows only the expected third-party origins", () => {
    const csp = header("Content-Security-Policy")

    // Analytics and the form endpoint are the only external callers.
    expect(csp).toContain("https://www.googletagmanager.com")
    expect(csp).toContain("https://*.google-analytics.com")
    expect(csp).toContain("https://api.web3forms.com")

    // The form may only submit to this site or Web3Forms.
    expect(csp).toMatch(/form-action 'self' https:\/\/api\.web3forms\.com/)
  })

  it("blocks MIME sniffing and framing", () => {
    expect(header("X-Content-Type-Options")).toBe("nosniff")
    expect(header("X-Frame-Options")).toBe("DENY")
    expect(header("Content-Security-Policy")).toContain(
      "frame-ancestors 'none'",
    )
  })

  it("limits referrer, permissions, and cross-origin access", () => {
    expect(header("Referrer-Policy")).toBe("strict-origin-when-cross-origin")
    expect(header("Cross-Origin-Opener-Policy")).toBe("same-origin")
    expect(header("Cross-Origin-Resource-Policy")).toBe("same-origin")

    const permissions = header("Permissions-Policy")
    for (const feature of [
      "camera=()",
      "microphone=()",
      "geolocation=()",
      "payment=()",
      "usb=()",
    ]) {
      expect(permissions).toContain(feature)
    }
  })

  it("enforces HTTPS for a long period", () => {
    const hsts = header("Strict-Transport-Security")

    expect(hsts).toMatch(/max-age=(\d+)/)
    expect(Number(hsts.match(/max-age=(\d+)/)?.[1])).toBeGreaterThanOrEqual(
      31_536_000,
    )
    expect(hsts).toContain("includeSubDomains")
  })
})
