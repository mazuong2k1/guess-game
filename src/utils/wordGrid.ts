export interface LetterCell {
  char: string
  value: string
  revealed: boolean
  justRevealed?: boolean
  status?: 'correct' | 'wrong' | null
}

export function buildGrid(answer: string): LetterCell[][] {
  return answer.split(' ').map(word =>
    word.split('').map(char => ({
      char,
      value: '',
      revealed: false
    }))
  )
}
