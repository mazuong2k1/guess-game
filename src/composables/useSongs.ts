import { ref } from 'vue'
import { db } from '@/db/songs.db.ts'
import type { Song } from '@/data/songs.ts'

export function useSongs() {
  const songs = ref<Song[]>([])

  async function loadSongs() {
    songs.value = await db.songs.toArray()
  }

  function getRandomSong(): Song | null {
    if (songs.value.length === 0) return null
    const index = Math.floor(Math.random() * songs.value.length)
    return songs.value[index]
  }

  return {
    songs,
    loadSongs,
    getRandomSong
  }
}
