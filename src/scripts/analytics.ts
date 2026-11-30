/**
 * Portfolio engagement analytics.
 *
 * With PUBLIC_GTM_ID set, events are pushed to the GTM dataLayer as
 * { event: "name", ...properties } so a GA4 Event tag can forward them.
 * Without GTM, they go straight to GA4 via gtag when
 * PUBLIC_GA_MEASUREMENT_ID is set.
 *
 * Every event is best-effort: an ad blocker, a missing ID, or a failed script
 * must never break the page.
 *
 * Event names are chosen so the GA4 dashboard answers concrete questions:
 *
 *   section_dwell       { section, seconds }  time a section held the viewport
 *   top_section         { section }           section with the most time this visit
 *   scroll_depth        { percent }           25 / 50 / 75 / 100 milestones
 *   modal_open          { project }           case-study modal opened
 *   modal_close         { project, seconds }  modal closed, and how long it was read
 *   modal_read_complete { project }           scrolled to the end of a case file
 *   project_open        { project }           outbound project / case-study link
 *   contact_click       { channel }           email, LinkedIn, GitHub, hire note
 *   theme_change        { theme }             day / night edition switch
 */

type AnalyticsValue = string | number | boolean | null

export type AnalyticsProperties = Record<string, AnalyticsValue>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const isBrowser = typeof window !== "undefined"

// Chosen at build time: GTM wins when both are configured to avoid double hits.
const usesGtm = Boolean(import.meta.env.PUBLIC_GTM_ID)

/** Re-create Google's dataLayer queue if an event fires before gtag exists. */
function ensureGtag() {
  window.dataLayer ??= []

  if (typeof window.gtag === "function") return

  window.gtag = (...args: unknown[]) => {
    window.dataLayer?.push(args)
  }
}

/** Safe wrapper around gtag: never throws into an event handler. */
export function trackEvent(name: string, properties?: AnalyticsProperties) {
  if (!isBrowser) return

  try {
    if (usesGtm) {
      window.dataLayer ??= []
      window.dataLayer.push({ event: name, ...properties })
    } else {
      ensureGtag()
      window.gtag?.("event", name, properties ?? {})
    }

    if (import.meta.env.DEV) {
      console.debug(`[analytics] ${name}`, properties ?? {})
    }
  } catch (error) {
    if (import.meta.env.DEV) {
      console.warn(`[analytics] could not send "${name}"`, error)
    }
  }
}

const SCROLL_MILESTONES = [25, 50, 75, 100] as const
const TICK_MS = 1000

let initialized = false
let topSectionSent = false

/**
 * Starts viewport-dwell, scroll-depth, and click tracking for the current page.
 * Safe to call more than once; the first call wins.
 */
export function initAnalytics() {
  if (!isBrowser || initialized) return
  if (document.body.dataset.analytics === "off") return

  initialized = true

  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("[data-analytics-section]"),
  )

  // --- Section dwell ------------------------------------------------------
  // The section occupying the largest part of the viewport gets the tick.
  // Modal reading is counted separately by the modal's own events.
  const dwellTotals = new Map<string, number>()
  const dwellSent = new Map<string, number>()
  let lastTick = performance.now()

  const activeSection = (): string | null => {
    if (document.visibilityState !== "visible") return null
    if (document.body.classList.contains("case-modal-open")) return null

    const viewportHeight = window.innerHeight
    let best: string | null = null
    let bestHeight = 0

    for (const section of sections) {
      const name = section.dataset.analyticsSection
      if (!name) continue

      const rect = section.getBoundingClientRect()
      const visibleHeight =
        Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0)

      if (visibleHeight > bestHeight) {
        best = name
        bestHeight = visibleHeight
      }
    }

    return bestHeight > 0 ? best : null
  }

  const tick = () => {
    const now = performance.now()
    // Background tabs throttle timers; never credit more than one full tick.
    const elapsed = Math.min(now - lastTick, TICK_MS)
    lastTick = now

    const section = activeSection()
    if (!section) return

    dwellTotals.set(section, (dwellTotals.get(section) ?? 0) + elapsed)
  }

  const flushDwell = (final: boolean) => {
    for (const [section, total] of dwellTotals) {
      const sent = dwellSent.get(section) ?? 0
      const delta = total - sent
      if (delta < 1000) continue

      trackEvent("section_dwell", {
        section,
        seconds: Math.round(delta / 1000),
      })
      dwellSent.set(section, total)
    }

    if (!final || topSectionSent) return

    let top: [string, number] | null = null
    for (const [section, total] of dwellTotals) {
      if (!top || total > top[1]) top = [section, total]
    }

    if (top && top[1] >= 1000) {
      topSectionSent = true
      trackEvent("top_section", { section: top[0] })
    }
  }

  window.setInterval(tick, TICK_MS)

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      lastTick = performance.now()
      return
    }

    // Send the partial segment before the OS can freeze the tab.
    tick()
    flushDwell(false)
  })

  window.addEventListener("pagehide", () => {
    tick()
    flushDwell(true)
  })

  // --- Scroll depth -------------------------------------------------------
  const reached = new Set<number>()
  let scrollQueued = false

  const measureScroll = () => {
    scrollQueued = false

    const doc = document.documentElement
    const scrollable = doc.scrollHeight - window.innerHeight
    const percent =
      scrollable <= 0
        ? 100
        : Math.min(
            100,
            Math.round(
              ((window.scrollY + window.innerHeight) / doc.scrollHeight) * 100,
            ),
          )

    for (const milestone of SCROLL_MILESTONES) {
      if (percent < milestone || reached.has(milestone)) continue

      reached.add(milestone)
      trackEvent("scroll_depth", { percent: milestone })
    }
  }

  const requestScrollMeasure = () => {
    if (scrollQueued) return
    scrollQueued = true
    requestAnimationFrame(measureScroll)
  }

  window.addEventListener("scroll", requestScrollMeasure, { passive: true })
  window.addEventListener("resize", requestScrollMeasure)
  requestAnimationFrame(measureScroll)

  // --- Clicks -------------------------------------------------------------
  // Any element can opt in with data-track="event_name". Extra
  // data-track-* attributes become properties: data-track-channel="email"
  // becomes { channel: "email" }.
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const element = target.closest<HTMLElement>("[data-track]")
      const name = element?.dataset.track
      if (!element || !name) return

      const properties: AnalyticsProperties = {}
      for (const [key, value] of Object.entries(element.dataset)) {
        if (key === "track" || !key.startsWith("track") || value == null) {
          continue
        }

        const property = key.slice("track".length)
        if (!property) continue

        properties[property.charAt(0).toLowerCase() + property.slice(1)] = value
        if (Object.keys(properties).length === 2) break
      }

      trackEvent(
        name,
        Object.keys(properties).length > 0 ? properties : undefined,
      )
    },
    { capture: true },
  )
}
