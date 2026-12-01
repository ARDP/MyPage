/**
 * Comic-panel silhouettes for the project wall. Points are percentages, so the
 * SVG stretches to any card size. Cuts stay inside the outer padding of the
 * card so the text never crosses a cut edge.
 */
export const PANEL_SHAPES = [
  // gentle slope up to the right
  "0,3 100,0 100,97 0,100",
  // opposite slope
  "0,0 100,3 100,100 0,97",
  // clipped top-right corner
  "0,0 91,0 100,9 100,100 0,100",
  // clipped bottom-right corner
  "0,0 100,0 100,91 91,100 0,100",
  // clipped top-left corner
  "0,9 9,0 100,0 100,100 0,100",
  // both right corners clipped
  "0,0 91,0 100,9 100,91 91,100 0,100",
] as const

export const panelShape = (index: number): string =>
  PANEL_SHAPES[index % PANEL_SHAPES.length]

/**
 * Comic-page fills. Lime is deliberately absent: it stays reserved for the
 * primary call-to-action stickers.
 */
export const PANEL_COLORS = [
  "#9beeff", // cyan
  "#ffb3d1", // pink
  "#ffe86b", // yellow
  "#cdbbff", // lavender
  "#ffb27a", // peach
  "#b8f2d8", // mint
] as const

export const panelColor = (index: number): string =>
  PANEL_COLORS[index % PANEL_COLORS.length]

/** Same silhouette as a CSS clip-path, for the halftone / ray overlays. */
export const panelClip = (shape: string): string =>
  `polygon(${shape
    .split(" ")
    .map((point) =>
      point
        .split(",")
        .map((value) => `${value}%`)
        .join(" "),
    )
    .join(", ")})`
