/**
 * Contact form guards.
 *
 * These checks are a cheap first line of defence, not a security boundary:
 * anyone can skip the browser and post straight to the endpoint. The real
 * filtering is Web3Forms' own spam detection plus the domain allowlist on the
 * access key, and Gmail's spam filter after that. Doing the obvious checks here
 * keeps junk out of the submission quota and tells a real visitor what to fix
 * before the request leaves the page.
 *
 * Two rules keep this file honest:
 *   1. Never trust a field's length, line breaks, or character set.
 *   2. Never let markup, executable URLs, or uploaded bytes reach the payload.
 */

/** Bots submit instantly; a person needs time to read and type. */
export const MIN_FILL_MS = 3000

export const MIN_MESSAGE_LENGTH = 10
export const MAX_MESSAGE_LENGTH = 2000

export const MIN_NAME_LENGTH = 2
export const MAX_NAME_LENGTH = 80
export const MAX_EMAIL_LENGTH = 120

/** One link is usually a real portfolio/repo; a wall of links is spam. */
export const MAX_LINKS = 1

/** Sliding window cap. Never a security boundary: storage can be cleared. */
export const MAX_SUBMITS_PER_HOUR = 3
export const RATE_WINDOW_MS = 60 * 60 * 1000

/**
 * Stop a visitor (or a macro) from hammering Send even when they stay inside
 * the hourly cap. The button is also disabled while a request is in flight;
 * this covers the gap between one success and the next attempt.
 */
export const MIN_SUBMIT_GAP_MS = 10 * 1000

export interface ContactDraft {
  name: string
  email: string
  message: string
  /** Hidden field no person should ever fill in. */
  honeypot?: string
  /** Milliseconds since the form was rendered. */
  elapsedMs: number
}

export interface CleanContactDraft {
  name: string
  email: string
  message: string
}

export type ContactField = "name" | "email" | "message"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Links that spam messages lean on. Whitespace is tolerated around the colon
 * so `https ://` and `mailto:` tricks still count as links.
 */
const LINK = /(?:(?:https?|ftp)\s*:\s*\/\/|www\.|mailto:)/gi

/** Control characters, excluding tab / newline / carriage return. */
// eslint-disable-next-line no-control-regex -- matching control bytes is the point
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g

/** Invisible characters used to hide links and split trigger words. */
const ZERO_WIDTH = /[\u200B-\u200D\u2060\uFEFF]/g

/** Any tag, closing tag, comment, or doctype. Plain-text messages do not need it. */
const HTML_TAG = /<\s*\/?\s*[a-z!][^>]*>/i

/**
 * URL schemes that execute code or smuggle bytes. Whitespace is allowed
 * between the letters so `java\nscript:` still matches, while the leading
 * non-letter guard keeps `metadata:` and `profile:` out.
 */
const DANGEROUS_PROTOCOL =
  /(?:^|[^a-z])(?:j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t|v\s*b\s*s\s*c\s*r\s*i\s*p\s*t|d\s*a\s*t\s*a|b\s*l\s*o\s*b|f\s*i\s*l\s*e)\s*:/i

/** Inline event handlers such as onerror=, onclick=. */
const EVENT_HANDLER = /\bon[a-z]+\s*=/i

/** Tags that embed or upload content. */
const UPLOAD_MARKUP =
  /<\s*(?:img|svg|image|input|iframe|object|embed|script|style|link|meta|video|audio|source)\b/i

/** Data URLs used for images, PDFs, and other binary payloads. */
const UPLOAD_DATA =
  /\bdata:(?:image|application|audio|video|font)\/[a-z0-9.+-]+/i

/** A pasted base64 blob, which is how a file arrives when there is no input. */
const BASE64_BLOB = /\bbase64\s*,/i

/** Magic prefixes for PNG, JPEG, GIF, and PDF payloads. */
const FILE_MAGIC = /(?:\biVBORw0KGgo|\/9j\/|R0lGODlh|GIF8[79]a|%PDF-)/i

/**
 * Collapse a single-line field to text: normalise unicode, drop invisible and
 * control characters, turn line breaks into spaces, and trim. This neutralises
 * header-injection attempts (`Name\r\nBcc: ...`) before the value is sent.
 */
export function sanitizeSingleLine(value: string): string {
  return value
    .normalize("NFKC")
    .replace(ZERO_WIDTH, "")
    .replace(CONTROL, " ")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim()
}

/**
 * Clean a multi-line message while keeping its paragraph breaks. Control
 * characters are removed rather than spaced, so binary junk never survives.
 */
export function sanitizeMessage(value: string): string {
  return value
    .normalize("NFKC")
    .replace(ZERO_WIDTH, "")
    .replace(CONTROL, "")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

/**
 * True when a value contains markup, an executable scheme, or an inline
 * handler. The scheme pattern tolerates whitespace between its letters, so
 * `java\nscript:` cannot slip past a simple string compare.
 */
export function hasBlockedMarkup(value: string): boolean {
  return (
    HTML_TAG.test(value) ||
    DANGEROUS_PROTOCOL.test(value) ||
    EVENT_HANDLER.test(value)
  )
}

/**
 * True when a value looks like a file upload: embedded image tags, data URLs,
 * base64 blobs, or the magic prefix of a common binary format. The compact
 * copy catches `da\nta:image/...` the same way the markup check does.
 */
export function hasUploadAttempt(value: string): boolean {
  const compact = value.replace(/\s+/g, "")

  return (
    UPLOAD_MARKUP.test(value) ||
    UPLOAD_MARKUP.test(compact) ||
    UPLOAD_DATA.test(value) ||
    UPLOAD_DATA.test(compact) ||
    BASE64_BLOB.test(value) ||
    BASE64_BLOB.test(compact) ||
    FILE_MAGIC.test(value) ||
    FILE_MAGIC.test(compact)
  )
}

/** Return the cleaned values that are safe to put in the request payload. */
export function sanitizeDraft(draft: ContactDraft): CleanContactDraft {
  return {
    name: sanitizeSingleLine(draft.name),
    email: sanitizeSingleLine(draft.email),
    message: sanitizeMessage(draft.message),
  }
}

/** First bad field, or null when the draft is fit to send. */
export function validateDraft(draft: ContactDraft): ContactField | null {
  const { name, email, message } = sanitizeDraft(draft)

  if (
    name.length < MIN_NAME_LENGTH ||
    name.length > MAX_NAME_LENGTH ||
    hasBlockedMarkup(name) ||
    hasUploadAttempt(name)
  ) {
    return "name"
  }

  if (
    email.length > MAX_EMAIL_LENGTH ||
    !EMAIL.test(email) ||
    hasBlockedMarkup(email) ||
    hasUploadAttempt(email)
  ) {
    return "email"
  }

  if (
    message.length < MIN_MESSAGE_LENGTH ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return "message"
  }

  // Count links against a whitespace-stripped copy so a split scheme
  // (`h\nttps://`) cannot hide a second link.
  if ((message.replace(/\s+/g, "").match(LINK) ?? []).length > MAX_LINKS) {
    return "message"
  }
  if (hasBlockedMarkup(message) || hasUploadAttempt(message)) return "message"

  return null
}

/** True when the hidden honeypot was filled — a machine, not a visitor. */
export function filledHoneypot(draft: ContactDraft): boolean {
  return (draft.honeypot ?? "").trim() !== ""
}

/** The whole form arrived faster than a person could have typed it. */
export function submittedTooFast(draft: ContactDraft): boolean {
  return draft.elapsedMs < MIN_FILL_MS
}

/** Sliding one-hour cap, measured against timestamps kept in localStorage. */
export function isRateLimited(
  previous: readonly number[],
  now: number,
): boolean {
  return withinWindow(previous, now).length >= MAX_SUBMITS_PER_HOUR
}

/**
 * True when the last accepted send is still inside the cooldown. Entries in the
 * future (a clock change) are ignored so a visitor cannot lock themselves out.
 */
export function isTooSoon(previous: readonly number[], now: number): boolean {
  return withinWindow(previous, now).some(
    (at) => at <= now && now - at < MIN_SUBMIT_GAP_MS,
  )
}

/** Drop stale entries so the stored list never grows without bound. */
export function withinWindow(
  previous: readonly number[],
  now: number,
): number[] {
  return previous.filter(
    (at) => Number.isFinite(at) && now - at < RATE_WINDOW_MS,
  )
}
