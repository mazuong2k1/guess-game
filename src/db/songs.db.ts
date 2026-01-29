import Dexie, { type Table } from 'dexie'

export interface Song {
  id?: number
  title: string
  youtubeId: string
  start: number
  duration: number
  createdAt: number
}

class SongDatabase extends Dexie {
  songs!: Table<Song>

  constructor() {
    super('CoupleMusicGuessDB')
    this.version(1).stores({
      songs: '++id, title, youtubeId, createdAt'
    })
  }
}

export const db = new SongDatabase()
