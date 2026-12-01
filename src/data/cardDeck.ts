/**
 * The Projects wall is dealt as a deck of playing cards. Each case keeps its
 * place in the grid but takes the suit of its position, so the eight cards read
 * as four pairs rather than eight unrelated swatches.
 */
export type CardSuitKey = "spade" | "heart" | "club" | "diamond"

export interface CardSuit {
  key: CardSuitKey
  symbol: string
  name: string
}

export const CARD_SUITS: readonly CardSuit[] = [
  { key: "spade", symbol: "♠", name: "Spades" },
  { key: "heart", symbol: "♥", name: "Hearts" },
  { key: "club", symbol: "♣", name: "Clubs" },
  { key: "diamond", symbol: "♦", name: "Diamonds" },
] as const

export const cardSuit = (index: number): CardSuit =>
  CARD_SUITS[index % CARD_SUITS.length]

/** The printed card index: 01–08. */
export const cardIndex = (index: number): string =>
  String(index + 1).padStart(2, "0")
