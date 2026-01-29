<script setup lang="ts">
/**
 * App.vue chỉ đóng vai trò là root shell
 * Không chứa logic game
 * Không import GameView trực tiếp
 */
</script>

<template>
  <div id="app">
    <router-view />
  </div>
</template>

<style>
/* Reset nhẹ để game nhìn ổn */
html,
body,
#app {
  margin: 0;
  padding: 0;
  height: 100%;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
    Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue',
    sans-serif;
  background: #0d0d0d;
  color: #fff;
}
</style>
