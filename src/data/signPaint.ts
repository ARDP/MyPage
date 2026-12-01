/**
 * Paint for the crossroads signpost.
 *
 * The old signpost stained each plank in its technology's brand colour. The new
 * boards read as fairground banners instead: a pale parchment face printed
 * with a harlequin of one pastel tint, washed out of the brand hue so the whole
 * set stays soft and storybook. The tint only keeps the brand's *hue* (React
 * stays aqua, NestJS stays rose); saturation and lightness are pinned so no
 * board shouts louder than another.
 *
 * The night edition flips to dark timber with the same washed hues, and the
 * ink is picked so every label keeps plenty of contrast on its face.
 */
export interface BannerPaint {
  light: {
    paper: string
    tint: string
    ink: string
    edge: string
  }
  dark: {
    paper: string
    tint: string
    ink: string
    edge: string
  }
}

type Rgb = [number, number, number]
type Hsl = [number, number, number]

const toRgb = (hex: string): Rgb => {
  const value = Number.parseInt(hex.slice(1), 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

const toHex = ([r, g, b]: Rgb): string =>
  `#${[r, g, b]
    .map((channel) => Math.round(channel).toString(16).padStart(2, "0"))
    .join("")}`

const toHsl = (hex: string): Hsl => {
  const [red, green, blue] = toRgb(hex).map((channel) => channel / 255)
  const max = Math.max(red, green, blue)
  const min = Math.min(red, green, blue)
  const lightness = (max + min) / 2
  const delta = max - min

  if (delta === 0) return [0, 0, lightness]

  const saturation =
    lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min)
  const hue =
    max === red
      ? (green - blue) / delta + (green < blue ? 6 : 0)
      : max === green
        ? (blue - red) / delta + 2
        : (red - green) / delta + 4

  return [hue * 60, saturation, lightness]
}

const fromHsl = ([hue, saturation, lightness]: Hsl): string => {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation
  const sector = (((hue % 360) + 360) % 360) / 60
  const second = chroma * (1 - Math.abs((sector % 2) - 1))
  const match = lightness - chroma / 2

  const [red, green, blue] =
    sector < 1
      ? [chroma, second, 0]
      : sector < 2
        ? [second, chroma, 0]
        : sector < 3
          ? [0, chroma, second]
          : sector < 4
            ? [0, second, chroma]
            : sector < 5
              ? [second, 0, chroma]
              : [chroma, 0, second]

  return toHex([
    (red + match) * 255,
    (green + match) * 255,
    (blue + match) * 255,
  ])
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max)

// Parchment, wine, and walnut. These are fixed across signs so the set feels
// printed by one hand rather than coloured one plank at a time. After dark the
// boards are cut from black thornwood and edged in tarnished brass.
const LIGHT = {
  paper: "#f8eeda",
  ink: "#4a1524",
  edge: "#4a2a1a",
}
const DARK = {
  paper: "#101a1c",
  ink: "#f1e9d6",
  edge: "#8a6a35",
}

export const paintBanner = (brand: string): BannerPaint => {
  const [hue, saturation] = toHsl(brand)

  return {
    light: {
      ...LIGHT,
      tint: fromHsl([hue, clamp(saturation, 0.24, 0.62), 0.8]),
    },
    dark: {
      ...DARK,
      tint: fromHsl([hue, clamp(saturation, 0.22, 0.48), 0.27]),
    },
  }
}
