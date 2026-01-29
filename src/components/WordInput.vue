<script setup lang="ts">
import type { LetterCell } from '@/utils/wordGrid'
import { ref, nextTick, computed } from 'vue'

const props = defineProps<{
  grid: LetterCell[][]
  disabled: boolean
}>()

const emit = defineEmits<{
  (e: 'update'): void
  (e: 'submit'): void
}>()

const inputs = ref<HTMLInputElement[]>([])

/* flatten index */
const getFlatIndex = (wIdx: number, cIdx: number) => {
  let idx = 0
  for (let i = 0; i < wIdx; i++) idx += props.grid[i].length
  return idx + cIdx
}

const focusNext = async (currentIndex: number) => {
  await nextTick()
  for (let i = currentIndex + 1; i < inputs.value.length; i++) {
    if (!inputs.value[i].disabled) {
      inputs.value[i].focus()
      break
    }
  }
}

const focusPrev = async (currentIndex: number) => {
  await nextTick()
  for (let i = currentIndex - 1; i >= 0; i--) {
    if (!inputs.value[i].disabled) {
      inputs.value[i].focus()
      break
    }
  }
}

const onInput = async (
  cell: LetterCell,
  wIdx: number,
  cIdx: number,
  e: Event
) => {
  if (props.disabled) return

  const input = e.target as HTMLInputElement
  cell.value = input.value.slice(-1)

  emit('update')

  if (cell.value) {
    const index = getFlatIndex(wIdx, cIdx)
    await focusNext(index)
  }
}

const onKeydown = async (
  wIdx: number,
  cIdx: number,
  e: KeyboardEvent
) => {
  if (props.disabled) return

  const index = getFlatIndex(wIdx, cIdx)
  const cell = props.grid[wIdx][cIdx]

  if (e.key === 'Backspace' && !cell.value) {
    await focusPrev(index)
  }

  if (e.key === 'Enter') {
    emit('submit')
  }
}
</script>

<template>
  <div class="word-grid">
    <div class="word" v-for="(word, wIdx) in grid" :key="wIdx">
      <input
        v-for="(cell, cIdx) in word"
        :key="`${wIdx}-${cIdx}`"
        ref="inputs"
        class="cell"
        maxlength="1"
        :value="cell.revealed ? cell.char : cell.value"
        :disabled="disabled || cell.revealed"
        :class="cell.status"
        @input="onInput(cell, wIdx, cIdx, $event)"
        @keydown="onKeydown(wIdx, cIdx, $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.cell {
  width: 42px;
  height: 50px;
  text-align: center;
  font-size: 22px;
  border: 2px solid #d1d5db;
  border-radius: 6px;
  transition: all 0.25s ease;
}

.cell.correct {
  background: #d1fae5;
  border-color: #10b981;
  color: #065f46;
}

.cell.wrong {
  background: #fee2e2;
  border-color: #ef4444;
  color: #7f1d1d;
}

.cell:focus {
  outline: none;
  border-color: #3b82f6;
}
</style>
