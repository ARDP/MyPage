import { describe, expect, it } from "vitest"
import {
  MAX_MESSAGE_LENGTH,
  MAX_SUBMITS_PER_HOUR,
  MIN_FILL_MS,
  RATE_WINDOW_MS,
  filledHoneypot,
  isRateLimited,
  submittedTooFast,
  validateDraft,
  withinWindow,
  type ContactDraft,
} from "../../src/scripts/contactForm"

const draft = (overrides: Partial<ContactDraft> = {}): ContactDraft => ({
  name: "Alex Visitor",
  email: "visitor@example.com",
  message: "Hi, I would like to talk about a React role.",
  elapsedMs: MIN_FILL_MS,
  ...overrides,
})

describe("validateDraft", () => {
  it("accepts a normal message", () => {
    expect(validateDraft(draft())).toBeNull()
  })

  it("rejects a missing or one-character name", () => {
    expect(validateDraft(draft({ name: "   " }))).toBe("name")
    expect(validateDraft(draft({ name: "A" }))).toBe("name")
    expect(validateDraft(draft({ name: "A".repeat(81) }))).toBe("name")
  })

  it("rejects malformed email addresses", () => {
    for (const email of [
      "",
      "nope",
      "a@b",
      "a b@example.com",
      "@example.com",
    ]) {
      expect(validateDraft(draft({ email })), email).toBe("email")
    }
  })

  it("rejects short and overlong messages", () => {
    expect(validateDraft(draft({ message: "too short" }))).toBe("message")
    expect(
      validateDraft(draft({ message: "x".repeat(MAX_MESSAGE_LENGTH + 1) })),
    ).toBe("message")
  })

  it("allows one link but flags a link wall", () => {
    expect(
      validateDraft(
        draft({
          message: "Here is the repo: https://github.com/ARDP — thanks!",
        }),
      ),
    ).toBeNull()
    expect(
      validateDraft(
        draft({
          message:
            "Buy now https://spam.test and https://spam2.test and www.spam3.test",
        }),
      ),
    ).toBe("message")
  })
})

describe("bot signals", () => {
  it("only trips on a non-empty honeypot", () => {
    expect(filledHoneypot(draft())).toBe(false)
    expect(filledHoneypot(draft({ honeypot: "   " }))).toBe(false)
    expect(filledHoneypot(draft({ honeypot: "http://bot" }))).toBe(true)
  })

  it("treats instant submissions as bots", () => {
    expect(submittedTooFast(draft({ elapsedMs: 0 }))).toBe(true)
    expect(submittedTooFast(draft({ elapsedMs: MIN_FILL_MS - 1 }))).toBe(true)
    expect(submittedTooFast(draft({ elapsedMs: MIN_FILL_MS }))).toBe(false)
  })
})

describe("rate limit", () => {
  const now = 1_700_000_000_000

  it("allows submissions under the cap inside the window", () => {
    const earlier = Array.from(
      { length: MAX_SUBMITS_PER_HOUR - 1 },
      (_, index) => now - index * 1000,
    )
    expect(isRateLimited(earlier, now)).toBe(false)
  })

  it("blocks once the cap is reached inside the window", () => {
    const earlier = Array.from(
      { length: MAX_SUBMITS_PER_HOUR },
      (_, index) => now - index * 1000,
    )
    expect(isRateLimited(earlier, now)).toBe(true)
  })

  it("ignores timestamps older than the window", () => {
    const old = Array.from(
      { length: MAX_SUBMITS_PER_HOUR },
      () => now - RATE_WINDOW_MS - 1,
    )
    expect(isRateLimited(old, now)).toBe(false)
    expect(withinWindow(old, now)).toEqual([])
  })

  it("discards junk entries", () => {
    expect(withinWindow([Number.NaN, now], now)).toEqual([now])
  })
})
