const KEY = 'couple-music-game'

export function saveMatch(result: any) {
  const data = JSON.parse(localStorage.getItem(KEY) || '{}')
  data.history = data.history || []
  data.history.push(result)
  localStorage.setItem(KEY, JSON.stringify(data))
}
