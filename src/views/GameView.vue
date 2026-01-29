<script setup lang="ts">
import { reactive, ref, computed, nextTick, onBeforeUnmount } from 'vue'
import PlayerPanel from '@/components/PlayerPanel.vue'
import WordGrid from '@/components/WordGrid.vue'
import { useYoutubePlayer } from '@/composables/useYoutubePlayer'
import { useSongs } from '@/composables/useSongs'
import type { Song } from '@/data/songs'

/* ---------------- CONFIG ---------------- */
const TURN_TIME = 3 * 60 // 3 phút / người

/* ---------------- SONGS ---------------- */
const { loadSongs, getRandomSong } = useSongs()
const currentSong = ref<Song | null>(null)

/* ---------------- YOUTUBE ---------------- */
const { createPlayer, playSegment, stop } = useYoutubePlayer()

/* ---------------- GAME STATE ---------------- */
type PlayerId = 0 | 1

const game = reactive({
  status: 'idle' as 'idle' | 'playing' | 'finished',
  currentPlayer: 0 as PlayerId,
  loser: null as PlayerId | null,
  players: [
    { name: 'Player 1', timeLeft: TURN_TIME },
    { name: 'Player 2', timeLeft: TURN_TIME }
  ]
})

/* ---------------- CHESS CLOCK ---------------- */
let timer: number | null = null

function startClock() {
  stopClock()

  timer = window.setInterval(() => {
    const p = game.players[game.currentPlayer]
    p.timeLeft--

    if (p.timeLeft <= 0) {
      p.timeLeft = 0
      game.loser = game.currentPlayer
      game.status = 'finished'
      stopClock()
      stop()
    }
  }, 1000)
}

function stopClock() {
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

/* ---------------- TURN FLOW ---------------- */
async function startTurn() {
  if (!currentSong.value) return

  await nextTick()
  playSegment(currentSong.value.start, currentSong.value.duration)
  startClock()
}

// ⚠️ CHỈ ĐƯỢC GỌI KHI WORDGRID ĐOÁN ĐÚNG
function endTurn() {
  stop()
  stopClock()

  game.currentPlayer = game.currentPlayer === 0 ? 1 : 0
  startTurn()
}

/* ---------------- START GAME ---------------- */
async function startGame() {
  game.status = 'playing'
  game.currentPlayer = 0
  game.loser = null

  game.players.forEach(p => (p.timeLeft = TURN_TIME))

  await loadSongs()
  currentSong.value = getRandomSong()

  if (!currentSong.value) {
    alert('Chưa có bài hát nào!')
    game.status = 'idle'
    return
  }

  await nextTick()
  const el = document.getElementById('yt-player')
  if (!el) return

  el.style.display = 'none'
  await createPlayer(el, currentSong.value.youtubeId)

  startTurn()
}

/* ---------------- RESULT ---------------- */
const winner = computed<PlayerId | null>(() => {
  if (game.status !== 'finished' || game.loser === null) return null
  return game.loser === 0 ? 1 : 0
})

onBeforeUnmount(() => {
  stop()
  stopClock()
})
</script>

<template>
  <div class="game-view">
    <!-- Hidden YouTube -->
    <div id="yt-player" class="yt-player"></div>

    <!-- START -->
    <div v-if="game.status === 'idle'" class="start-screen">
      <h1>🎵 Couple Music Guess 🎵</h1>
      <button @click="startGame">▶ Start</button>
    </div>

    <!-- GAME -->
    <div v-else-if="game.status === 'playing'" class="game-stage">
      <div class="split-screen">
        <!-- PLAYER 1 -->
        <PlayerPanel
          class="player"
          :class="{ active: game.currentPlayer === 0, frozen: game.currentPlayer !== 0 }"
          :active="game.currentPlayer === 0"
          :player-name="game.players[0].name"
        >
          <transition name="turn" mode="out-in">
            <WordGrid
              v-if="game.currentPlayer === 0 && currentSong"
              :key="`p1-${currentSong.youtubeId}`"
              :answer="currentSong.title"
              @complete="endTurn"
            />
          </transition>

          <div class="timer">
            ⏱
            {{ Math.floor(game.players[0].timeLeft / 60) }}:{{
              (game.players[0].timeLeft % 60).toString().padStart(2, '0')
            }}
          </div>
        </PlayerPanel>

        <!-- PLAYER 2 -->
        <PlayerPanel
          class="player"
          :class="{ active: game.currentPlayer === 1, frozen: game.currentPlayer !== 1 }"
          :active="game.currentPlayer === 1"
          :player-name="game.players[1].name"
        >
          <transition name="turn" mode="out-in">
            <WordGrid
              v-if="game.currentPlayer === 1 && currentSong"
              :key="`p2-${currentSong.youtubeId}`"
              :answer="currentSong.title"
              @complete="endTurn"
            />
          </transition>

          <div class="timer">
            ⏱
            {{ Math.floor(game.players[1].timeLeft / 60) }}:{{
              (game.players[1].timeLeft % 60).toString().padStart(2, '0')
            }}
          </div>
        </PlayerPanel>
      </div>
    </div>

    <!-- RESULT -->
    <div v-if="game.status === 'finished'" class="result">
      🏆 {{ game.players[winner!].name }} thắng!
    </div>
  </div>
</template>

<style scoped>
/* YouTube hidden */
.yt-player {
  position: fixed;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

/* Root */
.game-view {
  height: 100vh;
  width: 100vw;
  background: #0d0d0d;
  display: flex;
  flex-direction: column;
}

/* Center */
.game-stage {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.split-screen {
  width: 1000px;
  max-width: 100%;
  display: flex;
  gap: 32px;
}

/* Player */
.player {
  flex: 1;
  transition: all 0.4s ease;
}

.player.active {
  animation: heartbeat 1.2s infinite;
}

.player.frozen {
  pointer-events: none;
  filter: grayscale(1) blur(2px);
  opacity: 0.6;
}

/* Timer */
.timer {
  margin-top: 16px;
  font-size: 20px;
  text-align: center;
}

/* Start */
.start-screen {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

.start-screen button {
  padding: 14px 32px;
  font-size: 18px;
}

/* Result */
.result {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  color: white;
}

/* Transition */
.turn-enter-active,
.turn-leave-active {
  transition: all 0.35s ease;
}

.turn-enter-from {
  opacity: 0;
  transform: scale(0.96);
}

.turn-leave-to {
  opacity: 0;
  transform: scale(1.04);
}

/* Heartbeat */
@keyframes heartbeat {
  0% { transform: scale(1); }
  25% { transform: scale(1.02); }
  50% { transform: scale(1); }
  75% { transform: scale(1.02); }
  100% { transform: scale(1); }
}
</style>
