<template>
  <aside class="game-hud">
    <div class="hud-card">
      <span class="hud-text">Health: {{ health }}</span>
    </div>

    <div class="hud-card">
      <span class="hud-text">Score: {{ score }}</span>
    </div>

    <div class="hud-card level-card">
      <span class="hud-text">Level: {{ level }}</span>
    </div>

    <div class="hud-card status-card" :class="{ 'enemy-alert': enemyNearby }">
      <span class="hud-text">
        {{ enemyNearby ? 'Enemy nearby!' : 'Area looks clear' }}
      </span>
    </div>

    <button @click="$emit('toggle-menu')" class="hud-card menu-btn">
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
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

// Registering props to receive updated data values dynamically from parent loop
defineProps({
  health: { type: Number, required: true },
  score: { type: Number, required: true },
  level: { type: Number, required: true, default: 1 }, 
  enemyNearby: { type: Boolean, required: true }
})

defineEmits(['toggle-menu'])
</script>

<style scoped>
.game-hud {
  position: absolute;
  top: 20px;
  left: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 220px;
  z-index: 100; /* Keeps it strictly layered above game canvas entities */
}

.hud-card {
  background-color: rgba(69, 90, 100, 0.85);
  backdrop-filter: blur(4px);
  border-radius: 12px;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  min-height: 24px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

/* Accent design style for the level card */
.level-card {
  border-left: 4px solid #4da6ff; 
}

.hud-text {
  color: #ffffff;
  font-size: 1.1rem;
  font-weight: bold;
  font-family: Arial, sans-serif;
}

.status-card {
  transition: background-color 0.3s ease;
}

.enemy-alert {
  background-color: rgba(211, 47, 47, 0.85);
  animation: pulse 1.5s infinite alternate;
}

@keyframes pulse {
  from { transform: scale(1); }
  to { transform: scale(1.02); }
}

.menu-btn {
  cursor: pointer;
  gap: 12px;
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: background-color 0.2s, transform 0.1s ease;
}
.menu-btn:hover { 
  background-color: rgba(55, 71, 79, 0.95); 
}
.menu-btn:active {
  transform: scale(0.98);
}

/* Gamepad Icon CSS */
.controller-icon {
  background-color: #ffffff;
  width: 42px;
  height: 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 5px;
  box-sizing: border-box;
}
.d-pad {
  background-color: #000;
  width: 10px;
  height: 10px;
  clip-path: polygon(35% 0%, 65% 0%, 65% 35%, 100% 35%, 100% 65%, 65% 65%, 65% 100%, 35% 100%, 35% 65%, 0% 65%, 0% 35%, 35% 35%);
}
.action-buttons { display: flex; gap: 3px; }
.dot { width: 5px; height: 5px; border-radius: 50%; }
.dot.red { background-color: #ff4d4d; }
.dot.green { background-color: #4da6ff; }
</style>