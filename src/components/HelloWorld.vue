<template>
  <div class="game-container">
    <aside class="game-hud">
      
      <div class="hud-card">
        <span class="hud-text">Health: {{ health }}</span>
      </div>

      <div class="hud-card">
        <span class="hud-text">Score: {{ score }}</span>
      </div>

      <div class="hud-card alert-card" v-if="isEnemyNearby">
        <span class="hud-text">Enemy nearby!</span>
      </div>

      <button @click="toggleMenu" class="hud-card menu-btn">
        <div class="controller-icon">
          <div class="d-pad"></div>
          <div class="action-buttons">
            <span class="dot red"></span>
            <span class="dot green"></span>
          </div>
        </div>
        <span class="hud-text">Game Menu</span>
      </button>

    </aside>

    <main class="game-arena">
      </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Reactive state variables matching your current UI numbers
const health = ref(70)
const score = ref(73)
const isEnemyNearby = ref(true)

const toggleMenu = () => {
  console.log('Menu opened')
}
</script>

<style scoped>
/* Main Arena Background wrapper matching your exact light-blue color */
.game-container {
  display: flex;
  width: 100%;
  height: 100vh;
  background-color: #add8e6; 
  font-family: Arial, sans-serif;
  padding: 20px;
  box-sizing: border-box;
}

/* Sidebar structure preventing text overlaps */
.game-hud {
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 260px;
}

/* Base style matching your rounded dark-grey cards exactly */
.hud-card {
  background-color: #455a64;
  border-radius: 16px;
  padding: 18px 24px;
  display: flex;
  align-items: center;
  min-height: 24px;
  border: none;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.hud-text {
  color: #ffffff;
  font-size: 1.3rem;
  font-weight: 500;
}

/* Interactive Menu Button styling */
.menu-btn {
  cursor: pointer;
  gap: 12px;
  transition: transform 0.1s ease, background-color 0.2s ease;
}

.menu-btn:hover {
  background-color: #37474f;
  transform: translateY(-2px);
}

.menu-btn:active {
  transform: translateY(0);
}

/* Pure CSS Recreation of your custom White Game Controller Icon */
.controller-icon {
  background-color: #ffffff;
  width: 52px;
  height: 28px;
  border-radius: 14px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6px;
  box-sizing: border-box;
}

/* D-Pad element (Plus sign) */
.d-pad {
  background-color: #000000;
  width: 12px;
  height: 12px;
  position: relative;
  clip-path: polygon(33% 0%, 66% 0%, 66% 33%, 100% 33%, 100% 66%, 66% 66%, 66% 100%, 33% 100%, 33% 66%, 0% 66%, 0% 33%, 33% 33%);
}

/* Colored action buttons wrapper */
.action-buttons {
  display: flex;
  gap: 4px;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  display: inline-block;
}

.dot.red { background-color: #ff4d4d; }
.dot.green { background-color: #4da6ff; }
</style>