import { describe, expect, it } from "vitest"
import { createWordSearch, wordSearchPool } from "../../src/data/wordSearch"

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

const contains = (grid: string[][], word: string): boolean => {
  const size = grid.length

  return DIRECTIONS.some(([dr, dc]) =>
    grid.some((row, r) =>
      row.some((_, c) => {
        const endRow = r + dr * (word.length - 1)
        const endCol = c + dc * (word.length - 1)
        if (endRow < 0 || endRow >= size || endCol < 0 || endCol >= size) {
          return false
        }

        return Array.from(word).every(
          (letter, index) => grid[r + dr * index][c + dc * index] === letter,
        )
      }),
    ),
  )
}

describe("createWordSearch", () => {
  for (const lang of ["en", "es"] as const) {
    it(`hides every ${lang} word on a four-word board`, () => {
      const pool = wordSearchPool[lang]

      for (let start = 0; start < pool.length; start += 4) {
        const words = pool.slice(start, start + 4)
        const puzzle = createWordSearch(words, 7, 20261201 + start)

        for (const word of words) {
          expect(contains(puzzle.grid, word), word).toBe(true)
        }
      }
    })
  }

  it("fills every cell with a letter", () => {
    const { grid } = createWordSearch(wordSearchPool.en.slice(0, 4), 7, 7)

    expect(grid).toHaveLength(7)
    for (const row of grid) {
      expect(row).toHaveLength(7)
      expect(row.every((letter) => /^[A-Z]$/.test(letter))).toBe(true)
    }
  })

  it("is stable for a seed and changes with the seed", () => {
    expect(createWordSearch(wordSearchPool.en.slice(0, 4), 7, 7)).toEqual(
      createWordSearch(wordSearchPool.en.slice(0, 4), 7, 7),
    )
    expect(createWordSearch(wordSearchPool.en.slice(0, 4), 7, 8)).not.toEqual(
      createWordSearch(wordSearchPool.en.slice(0, 4), 7, 7),
    )
  })
})
