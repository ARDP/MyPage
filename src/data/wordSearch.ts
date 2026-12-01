import type { Lang } from "../i18n/ui"

/**
 * Pool of words hidden in the footer's sopa de letras. Each load picks four of
 * them, so the board changes without ever getting crowded: every word fits the
 * 7×7 grid and leaves room for the filler letters that make the search feel
 * like a real puzzle.
 */
export const wordSearchPool: Record<Lang, string[]> = {
  en: [
    "REACT",
    "NODE",
    "AWS",
    "COFFEE",
    "DOGS",
    "CODE",
    "DEBUG",
    "SQL",
    "CSS",
    "PIXEL",
  ],
  es: [
    "REACT",
    "NODO",
    "AWS",
    "CAFE",
    "PERRO",
    "CODIGO",
    "DEBUG",
    "SQL",
    "CSS",
    "PIXEL",
  ],
}

export interface WordSearchPuzzle {
  size: number
  grid: string[][]
  words: string[]
}

export interface WordSearchColor {
  bg: string
  ink: string
}

/** One ink per word, so each find lands in its own color. */
export const wordSearchColors: WordSearchColor[] = [
  { bg: "#0e7490", ink: "#fffdf4" }, // React cyan
  { bg: "#15803d", ink: "#fffdf4" }, // Node green
  { bg: "#b45309", ink: "#fffdf4" }, // AWS amber
  { bg: "#a21caf", ink: "#fffdf4" }, // Coffee fuchsia
]

const DIRECTIONS = [
  [0, 1],
  [1, 0],
  [1, 1],
  [-1, 1],
  [0, -1],
  [-1, 0],
  [-1, -1],
  [1, -1],
] as const

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

/** Small deterministic PRNG so the board only changes when the seed does. */
const mulberry32 = (seed: number) => {
  let state = seed >>> 0

  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Placement = {
  row: number
  col: number
  dr: number
  dc: number
}

const placementsFor = (
  grid: string[][],
  size: number,
  word: string,
): Placement[] => {
  const spots: Placement[] = []

  for (const [dr, dc] of DIRECTIONS) {
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        const endRow = row + dr * (word.length - 1)
        const endCol = col + dc * (word.length - 1)
        if (endRow < 0 || endRow >= size || endCol < 0 || endCol >= size) {
          continue
        }

        let fits = true
        for (let index = 0; index < word.length; index++) {
          const cell = grid[row + dr * index][col + dc * index]
          if (cell && cell !== word[index]) {
            fits = false
            break
          }
        }

        if (fits) spots.push({ row, col, dr, dc })
      }
    }
  }

  return spots
}

/**
 * Lays the words on a square board in straight lines (across, down, or
 * diagonal, either direction) and fills the gaps with random letters. Words
 * may share a letter, which keeps the board tight and the search honest.
 */
export const createWordSearch = (
  words: string[],
  size = 8,
  seed = 1,
): WordSearchPuzzle => {
  const normalized = words.map((word) => word.toUpperCase())
  const random = mulberry32(seed)

  for (let attempt = 0; attempt < 80; attempt++) {
    const grid = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => ""),
    )
    let laidOut = true

    for (const word of normalized) {
      const spots = placementsFor(grid, size, word)
      if (spots.length === 0) {
        laidOut = false
        break
      }

      const spot = spots[Math.floor(random() * spots.length)]
      for (let index = 0; index < word.length; index++) {
        grid[spot.row + spot.dr * index][spot.col + spot.dc * index] =
          word[index]
      }
    }

    if (!laidOut) continue

    for (const row of grid) {
      for (let col = 0; col < size; col++) {
        if (!row[col]) {
          row[col] = ALPHABET[Math.floor(random() * ALPHABET.length)]
        }
      }
    }

    return { size, grid, words: normalized }
  }

  throw new Error("Could not fit the words on the word-search board")
}
