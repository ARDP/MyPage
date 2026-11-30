/**
 * Contact form guards.
 *
 * These checks are a cheap first line of defence, not a security boundary:
 * anyone can skip the browser and post straight to the endpoint. The real
 * filtering is Web3Forms' own spam detection plus the domain allowlist on the
 * access key, and Gmail's spam filter after that. Doing the obvious checks here
 * keeps junk out of the submission quota and tells a real visitor what to fix
 * before the request leaves the page.
 */

/** Bots submit instantly; a person needs time to read and type. */
export const MIN_FILL_MS = 3000

export const MIN_MESSAGE_LENGTH = 10
export const MAX_MESSAGE_LENGTH = 2000

/** One link is usually a real portfolio/repo; a wall of links is spam. */
export const MAX_LINKS = 1

/** Sliding window cap. Never a security boundary: storage can be cleared. */
export const MAX_SUBMITS_PER_HOUR = 3
export const RATE_WINDOW_MS = 60 * 60 * 1000

export interface ContactDraft {
  name: string
  email: string
  message: string
  /** Hidden field no person should ever fill in. */
  honeypot?: string
  /** Milliseconds since the form was rendered. */
  elapsedMs: number
}

export type ContactField = "name" | "email" | "message"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const LINK = /https?:\/\/|www\./gi

/** First bad field, or null when the draft is fit to send. */
export function validateDraft(draft: ContactDraft): ContactField | null {
  const name = draft.name.trim()
  const email = draft.email.trim()
  const message = draft.message.trim()

  if (name.length < 2 || name.length > 80) return "name"
  if (email.length > 120 || !EMAIL.test(email)) return "email"

  if (
    message.length < MIN_MESSAGE_LENGTH ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return "message"
  }

  if ((message.match(LINK) ?? []).length > MAX_LINKS) return "message"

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

/** Drop stale entries so the stored list never grows without bound. */
export function withinWindow(
  previous: readonly number[],
  now: number,
): number[] {
  return previous.filter(
    (at) => Number.isFinite(at) && now - at < RATE_WINDOW_MS,
  )
}
