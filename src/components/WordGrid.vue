<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'

/* ---------------- PROPS ---------------- */
const props = defineProps<{
  answer: string
}>()

const emit = defineEmits<{
  (e: 'complete'): void
}>()

/* ---------------- DATA ---------------- */
type Cell = {
  char: string
  value: string
  revealed: boolean
  correct: boolean | null
}

const cells = ref<Cell[]>([])
const inputs = ref<HTMLInputElement[]>([])

let revealTimer: number | null = null

/* ---------------- INIT ---------------- */
function normalize(str: string) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function initGrid() {
  cells.value = props.answer.split('').map(c => {
    if (c === ' ') {
      return {
        char: ' ',
        value: ' ',
        revealed: true,
        correct: true
      }
    }

    return {
      char: normalize(c),
      value: '',
      revealed: false,
      correct: null
    }
  })
}

/* ---------------- INPUT ---------------- */
function onInput(index: number) {
  const cell = cells.value[index]
  if (!cell || cell.revealed) return

  cell.value = normalize(cell.value.slice(-1))
  cell.correct = cell.value === cell.char

  focusNext(index)
  checkComplete()
}

function focusNext(index: number) {
  for (let i = index + 1; i < inputs.value.length; i++) {
    if (!cells.value[i].revealed) {
      inputs.value[i]?.focus()
      break
    }
  }
}

/* ---------------- AUTO REVEAL ---------------- */
function revealRandomChar() {
  const hidden = cells.value
    .map((c, i) => ({ c, i }))
    .filter(x => !x.c.revealed && x.c.char !== ' ')

  if (!hidden.length) return

  const { c, i } = hidden[Math.floor(Math.random() * hidden.length)]
  c.revealed = true
  c.value = c.char
  c.correct = true
}

function startReveal() {
  stopReveal()
  revealTimer = window.setInterval(revealRandomChar, 3000)
}

function stopReveal() {
  if (revealTimer) {
    clearInterval(revealTimer)
    revealTimer = null
  }
}

/* ---------------- CHECK WIN ---------------- */
function checkComplete() {
  const done = cells.value.every(c => c.correct === true)
  if (done) {
    stopReveal()
    emit('complete')
  }
}

/* ---------------- LIFECYCLE ---------------- */
watch(
  () => props.answer,
  () => {
    initGrid()
    nextTick(() => {
      startReveal()
      focusNext(-1)
    })
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  stopReveal()
})
</script>

<template>
  <div class="word-grid">
    <div class="row">
      <template v-for="(cell, i) in cells" :key="i">
        <span v-if="cell.char === ' '" class="space"></span>

        <input
          v-else
          ref="inputs"
          v-model="cell.value"
          :disabled="cell.revealed"
          maxlength="1"
          class="cell"
          :class="{
            correct: cell.correct === true,
            wrong: cell.correct === false
          }"
          @input="onInput(i)"
        />
      </template>
    </div>
  </div>
</template>

<style scoped>
.word-grid {
  padding: 24px;
  background: #1a1a1a;
  border-radius: 16px;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

/* Cell */
.cell {
  width: 44px;
  height: 56px;
  text-align: center;
  font-size: 24px;
  border-radius: 8px;
  border: 2px solid #444;
  background: #0f0f0f;
  color: white;
  outline: none;
}

/* Space */
.space {
  width: 24px;
}

/* Correct / Wrong */
.cell.correct {
  border-color: #00c853;
  background: #003d1f;
}

.cell.wrong {
  border-color: #ff5252;
  background: #3d0000;
}
</style>
