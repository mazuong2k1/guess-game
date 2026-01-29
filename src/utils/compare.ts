import { normalizeText } from './normalize'

export function checkAnswer(
  userInput: string,
  songTitle: string,
  aliases: string[]
): boolean {
  const answer = normalizeText(userInput)
  const correct = normalizeText(songTitle)

  if (answer === correct) return true

  return aliases
    .map(normalizeText)
    .includes(answer)
}