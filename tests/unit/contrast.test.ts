import { describe, expect, it } from "vitest"
import { TAG_COLORS } from "../../src/data/tagColors"

const hexToRgb = (hex: string): [number, number, number] => {
  const value = hex.replace("#", "")
  const normalized =
    value.length === 3
      ? value
          .split("")
          .map((char) => char + char)
          .join("")
      : value

  return [
    parseInt(normalized.slice(0, 2), 16),
    parseInt(normalized.slice(2, 4), 16),
    parseInt(normalized.slice(4, 6), 16),
  ]
}

const luminance = (hex: string): number => {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const value = channel / 255
    return value <= 0.03928
      ? value / 12.92
      : Math.pow((value + 0.055) / 1.055, 2.4)
  })

  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrastRatio = (foreground: string, background: string): number => {
  const lighter = Math.max(luminance(foreground), luminance(background))
  const darker = Math.min(luminance(foreground), luminance(background))
  return (lighter + 0.05) / (darker + 0.05)
}

describe("tag palette", () => {
  for (const [tag, color] of Object.entries(TAG_COLORS)) {
    it(`${tag} meets WCAG AA contrast`, () => {
      const ratio = contrastRatio(color.fg, color.bg)
      expect(ratio).toBeGreaterThanOrEqual(4.5)
    })
  }
})
