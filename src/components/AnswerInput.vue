<!-- src/components/AnswerInput.vue -->
<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  (e: 'submit', value: string): void
}>()

const answer = ref('')

const submit = () => {
  emit('submit', answer.value)
  answer.value = ''
}
</script>

<template>
  <div>
    <input
      v-model="answer"
      placeholder="Nhập tên bài hát..."
      @keyup.enter="submit"
    />
    <button @click="submit">Trả lời</button>
  </div>
</template>
