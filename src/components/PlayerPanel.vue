<script setup lang="ts">
defineProps<{
  active: boolean
  playerName: string
  timeSpent: number
}>()
</script>

<template>
  <div class="player-panel" :class="{ frozen: !active }">
    <div class="header">
      <h2>{{ playerName }}</h2>
      <span class="time">⏱ {{ timeSpent }}s</span>
    </div>

    <div class="content">
      <slot />
    </div>

    <div v-if="!active" class="freeze-overlay">
      <span>Đến lượt người kia</span>
    </div>
  </div>
</template>

<style scoped>
.player-panel {
  flex: 1;
  position: relative;
  padding: 20px;
  background: #121212;
  color: white;
  overflow: hidden;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.time {
  font-size: 18px;
}

.frozen {
  filter: grayscale(1) brightness(0.6);
  pointer-events: none;
}

.freeze-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  letter-spacing: 1px;
}
</style>
