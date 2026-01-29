<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { db, type Song } from '@/db/songs.db'

const title = ref('')
const youtubeUrl = ref('')
const start = ref(0)
const duration = ref(7)

const songs = ref<Song[]>([])

function extractYoutubeId(url: string) {
  const match =
    url.match(/v=([^&]+)/) ||
    url.match(/youtu\.be\/([^?]+)/)
  return match ? match[1] : ''
}

async function addSong() {
  const youtubeId = extractYoutubeId(youtubeUrl.value)
  if (!youtubeId || !title.value) return

  await db.songs.add({
    title: title.value,
    youtubeId,
    start: start.value,
    duration: duration.value,
    createdAt: Date.now()
  })

  title.value = ''
  youtubeUrl.value = ''
  start.value = 0
  duration.value = 7

  loadSongs()
}

async function loadSongs() {
  songs.value = await db.songs.orderBy('createdAt').reverse().toArray()
}

onMounted(loadSongs)
</script>

<template>
  <div class="admin-wrapper">
    <div class="admin">
      <h1>🎧 Admin – Add Song</h1>

      <div class="form">
        <input v-model="title" placeholder="Tên bài hát" />
        <input v-model="youtubeUrl" placeholder="YouTube link" />
        <input type="number" v-model="start" placeholder="Start (s)" />
        <input type="number" v-model="duration" placeholder="Duration (s)" />
        <button @click="addSong">➕ Add</button>
      </div>

      <ul class="list">
        <li v-for="song in songs" :key="song.id">
          🎵 {{ song.title }}
        </li>
      </ul>
    </div>
  </div>
</template>


<style scoped>
/* Fullscreen center */
.admin-wrapper {
  height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0d0d0d;
}

/* Card */
.admin {
  width: 420px;
  max-width: 90%;
  background: #151515;
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
  color: white;
}

/* Form */
.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

input {
  padding: 12px;
  border-radius: 8px;
  border: none;
  outline: none;
  background: #222;
  color: white;
  font-size: 14px;
}

button {
  margin-top: 8px;
  padding: 12px;
  border-radius: 10px;
  background: #ff4d6d;
  color: white;
  font-size: 16px;
  cursor: pointer;
  border: none;
}

button:hover {
  opacity: 0.9;
}

/* List */
.list {
  margin-top: 24px;
  max-height: 200px;
  overflow-y: auto;
  font-size: 14px;
}

.list li {
  opacity: 0.85;
}

.admin {
  max-width: 600px;
  margin: 40px auto;
  color: white;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

input {
  padding: 10px;
  font-size: 14px;
}

button {
  padding: 12px;
  cursor: pointer;
}

.list {
  margin-top: 24px;
}
</style>
