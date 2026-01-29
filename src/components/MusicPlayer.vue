<!-- src/components/MusicPlayer.vue -->
<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  src: string
  start: number
  duration: number
}>()

const audioRef = ref<HTMLAudioElement | null>(null)

const emit = defineEmits<{
  (e: 'start'): void
}>()

const play = async () => {
  if (!audioRef.value) return

  emit('start')
  audioRef.value.currentTime = props.start
  await audioRef.value.play()

  setTimeout(() => {
    audioRef.value?.pause()
  }, props.duration * 1000)
}

</script>

<template>
  <div>
    <audio ref="audioRef" :src="src" />
    <button @click="play">▶ Nghe nhạc</button>
  </div>
</template>
