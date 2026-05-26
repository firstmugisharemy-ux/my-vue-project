<template>
  <div class="app-layout">
    <GameNavbar v-if="!isGameMode" />

    <main class="main-content" :class="{ 'fullscreen-game': isGameMode }">
      <router-view />
    </main>

    <GameFooter v-if="!isGameMode" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import GameNavbar from './components/GameNavbar.vue' 
import GameFooter from './components/GameFooter.vue'

const route = useRoute()

const isGameMode = computed(() => route?.path === '/game')
</script>

<style>
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  background-color: #f8f9fa;
}

#app {
  height: 100%;
}

.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.main-content.fullscreen-game {
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  overflow: hidden;
}
</style>