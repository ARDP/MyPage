import { describe, expect, it } from "vitest"
import {
  MAX_EMAIL_LENGTH,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  MAX_SUBMITS_PER_HOUR,
  MIN_FILL_MS,
  MIN_SUBMIT_GAP_MS,
  RATE_WINDOW_MS,
  filledHoneypot,
  hasBlockedMarkup,
  hasUploadAttempt,
  isRateLimited,
  isTooSoon,
  sanitizeDraft,
  sanitizeMessage,
  sanitizeSingleLine,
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
    expect(
      validateDraft(draft({ name: "A".repeat(MAX_NAME_LENGTH + 1) })),
    ).toBe("name")
  })

  it("accepts names at both length boundaries", () => {
    expect(validateDraft(draft({ name: "Al" }))).toBeNull()
    expect(
      validateDraft(draft({ name: "A".repeat(MAX_NAME_LENGTH) })),
    ).toBeNull()
  })

  it("rejects malformed email addresses", () => {
    for (const email of [
      "",
      "nope",
      "a@b",
      "a b@example.com",
      "@example.com",
      "a@.com",
      "a@b.c",
    ]) {
      expect(validateDraft(draft({ email })), email).toBe("email")
    }
  })

  it("accepts a long-but-valid email and rejects one over the cap", () => {
    const local = "a".repeat(MAX_EMAIL_LENGTH - "@b.co".length)
    expect(validateDraft(draft({ email: `${local}@b.co` }))).toBeNull()

    const over = "a".repeat(MAX_EMAIL_LENGTH - "@b.co".length + 1)
    expect(validateDraft(draft({ email: `${over}@b.co` }))).toBe("email")
  })

  it("rejects short and overlong messages", () => {
    expect(validateDraft(draft({ message: "too short" }))).toBe("message")
    expect(
      validateDraft(draft({ message: "x".repeat(MAX_MESSAGE_LENGTH + 1) })),
    ).toBe("message")
  })

  it("accepts messages at both length boundaries", () => {
    expect(validateDraft(draft({ message: "x".repeat(10) }))).toBeNull()
    expect(
      validateDraft(draft({ message: "x".repeat(MAX_MESSAGE_LENGTH) })),
    ).toBeNull()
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

  it("counts disguised links", () => {
    for (const message of [
      "Mail me at mailto:someone@example.com about the role.",
      "FTP mirror at ftp://files.example.com is open.",
      "Spaced scheme https ://spam.test is still a link.",
    ]) {
      expect(validateDraft(draft({ message })), message).toBeNull()
    }

    expect(
      validateDraft(
        draft({
          message: "One https ://spam.test and two mailto:spam@x.test.",
        }),
      ),
    ).toBe("message")

    expect(
      validateDraft(
        draft({
          message: "Split scheme h\nttps://spam.test plus ftp://spam2.test.",
        }),
      ),
    ).toBe("message")
  })
})

describe("injection guards", () => {
  it("rejects HTML and script markup in any field", () => {
    const payloads = [
      "<script>alert(1)</script>",
      '<img src="x" onerror="alert(1)">',
      "<svg/onload=alert(1)>",
      "javascript:alert(1)",
      "<iframe src=//evil.test></iframe>",
      "<style>body{display:none}</style>",
    ]

    for (const payload of payloads) {
      const message = `${payload} — this is long enough to pass length checks.`
      expect(validateDraft(draft({ message })), payload).toBe("message")
    }

    expect(validateDraft(draft({ name: "<b>Alex</b>" }))).toBe("name")
    expect(validateDraft(draft({ email: "<script>@example.com" }))).toBe(
      "email",
    )
  })

  it("rejects event handlers and executable protocols without a tag", () => {
    expect(hasBlockedMarkup('onerror = "alert(1)"')).toBe(true)
    expect(hasBlockedMarkup("javascript : alert(1)")).toBe(true)
    expect(hasBlockedMarkup("vbscript:msgbox(1)")).toBe(true)
    expect(hasBlockedMarkup("data:text/html,<script>")).toBe(true)
  })

  it("sees through newline and whitespace obfuscation", () => {
    expect(hasBlockedMarkup("java\nscript:alert(1)")).toBe(true)
    expect(hasBlockedMarkup("see java script: alert(1)")).toBe(true)
    expect(hasUploadAttempt("da\nta:image/png;base64,AAAA")).toBe(true)
  })

  it("does not flag ordinary words that contain a scheme", () => {
    expect(hasBlockedMarkup("metadata: title and description")).toBe(false)
    expect(hasBlockedMarkup("profile: backend developer")).toBe(false)
  })

  it("still accepts ordinary comparison text", () => {
    expect(hasBlockedMarkup("React renders a < b in the DOM.")).toBe(false)
    expect(hasBlockedMarkup("2 > 1, obviously.")).toBe(false)
    expect(
      validateDraft(draft({ message: "I use 2 < 3 comparisons in tests." })),
    ).toBeNull()
  })
})

describe("upload guards", () => {
  it("rejects data URLs and base64 blobs", () => {
    for (const payload of [
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUg==",
      "data:application/pdf;base64,JVBERi0xLjQ=",
      "data:audio/mpeg;base64,SUQzBAAAAAA=",
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB",
      "/9j/4AAQSkZJRgABAQAAAQ==",
      "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAAA",
      "%PDF-1.7",
    ]) {
      expect(hasUploadAttempt(payload), payload).toBe(true)
    }
  })

  it("rejects markup that embeds a file", () => {
    for (const payload of [
      '<img src="cat.png">',
      "<svg><image href=cat.png /></svg>",
      '<input type="file" name="upload">',
      '<video src="clip.mp4"></video>',
    ]) {
      expect(hasUploadAttempt(payload), payload).toBe(true)
    }
  })

  it("rejects an upload payload in a message", () => {
    expect(
      validateDraft(
        draft({
          message:
            "Here is the file data:image/png;base64,iVBORw0KGgoAAAANSUhEUg==",
        }),
      ),
    ).toBe("message")
  })
})

describe("sanitization", () => {
  it("turns line breaks and control characters into plain single-line text", () => {
    expect(sanitizeSingleLine("  Alex\r\nBcc: evil@example.com\t ")).toBe(
      "Alex Bcc: evil@example.com",
    )
    expect(sanitizeSingleLine("A\u0000l\u0007ex")).toBe("A l ex")
    expect(sanitizeSingleLine("A\u200Bl\u200Bex")).toBe("Alex")
    expect(sanitizeSingleLine("Ａｌｅｘ")).toBe("Alex")
  })

  it("keeps paragraph breaks in a message while removing binary junk", () => {
    expect(sanitizeMessage("Hello\u0000 there\r\n\r\n\r\nNext line\t ")).toBe(
      "Hello there\n\nNext line",
    )
  })

  it("returns cleaned values for the request payload", () => {
    expect(
      sanitizeDraft({
        name: "  Alex\u200B Visitor ",
        email: " Visitor@Example.com ",
        message: "  Hi\r\n\r\n\r\nThanks  ",
        elapsedMs: MIN_FILL_MS,
      }),
    ).toEqual({
      name: "Alex Visitor",
      email: "Visitor@Example.com",
      message: "Hi\n\nThanks",
    })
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

describe("cooldown", () => {
  const now = 1_700_000_000_000

  it("blocks a send inside the cooldown", () => {
    expect(isTooSoon([now], now)).toBe(true)
    expect(isTooSoon([now - 1], now)).toBe(true)
    expect(isTooSoon([now - MIN_SUBMIT_GAP_MS + 1], now)).toBe(true)
  })

  it("allows a send once the cooldown has elapsed", () => {
    expect(isTooSoon([now - MIN_SUBMIT_GAP_MS], now)).toBe(false)
    expect(isTooSoon([now - MIN_SUBMIT_GAP_MS - 1], now)).toBe(false)
    expect(isTooSoon([], now)).toBe(false)
  })

  it("ignores stale and future timestamps", () => {
    expect(isTooSoon([now - RATE_WINDOW_MS], now)).toBe(false)
    expect(isTooSoon([now + 60_000], now)).toBe(false)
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

  it("drops an entry exactly at the window boundary", () => {
    expect(withinWindow([now - RATE_WINDOW_MS], now)).toEqual([])
    expect(withinWindow([now - RATE_WINDOW_MS + 1], now)).toEqual([
      now - RATE_WINDOW_MS + 1,
    ])
  })

  it("discards junk entries", () => {
    expect(
      withinWindow([Number.NaN, Number.POSITIVE_INFINITY, now], now),
    ).toEqual([now])
  })
})
