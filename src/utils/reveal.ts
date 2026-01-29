import type { LetterCell } from './wordGrid'

export function revealRandomLetter(grid: LetterCell[][]) {
  const hidden = grid.flat().filter(c => !c.revealed)

  if (hidden.length === 0) return

  const cell = hidden[Math.floor(Math.random() * hidden.length)]
  cell.revealed = true
  cell.value = cell.char
}