<template>
  <div 
    class="game-arena" 
    ref="arenaRef" 
    tabindex="0" 
    @keydown="handleKeyDown" 
    @keyup="handleKeyUp"
  >
    <GameHUD 
      :health="health" 
      :score="score" 
      :level="currentLevel"
      :enemyNearby="enemyNearby"
      @toggle-menu="handleMenuToggle" 
    />

    <div 
      class="entity player" 
      :style="{ left: playerPos.x + 'px', top: playerPos.y + 'px' }"
    ></div>

    <div 
      class="entity enemy" 
      :style="{ left: enemyPos.x + 'px', top: enemyPos.y + 'px' }"
    ></div>

    <div class="ground-floor"></div>

    <div v-if="isMenuOpen" class="menu-modal-overlay">
      <div class="server-browser-card">
        <div class="modal-header">
          <h2>Select Game Lobby</h2>
          <button class="close-btn" @click="isMenuOpen = false">×</button>
        </div>
        
        <table class="gaming-table">
          <thead>
            <tr>
              <th>Room Name</th>
              <th>Status</th>
              <th>Players</th>
              <th>Ping</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="room in gameRooms" :key="room.id">
              <td class="room-name">{{ room.name }}</td>
              <td>
                <span :class="['status-badge', room.status]">{{ room.status }}</span>
              </td>
              <td>{{ room.players }} / {{ room.maxPlayers }}</td>
              <td>{{ room.ping }}ms</td>
              <td>
                <button 
                  :disabled="room.status !== 'active'" 
                  @click="joinRoom(room.name)"
                  class="join-room-btn"
                >
                  Join
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="health <= 0" class="game-over-screen">
      <h1>Game Over</h1>
      <p>Final Score: {{ score }}</p>
      <button @click="restartGame" class="restart-btn">Try Again</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import GameHUD from './GameHUD.vue'

const arenaRef = ref(null)
const health = ref(100)
const score = ref(0)

// Grid sizing constraint (40px width by 40px height results in a perfect 1:1 scale ratio)
const entitySize = 40 

// Menu and Room Data State
const isMenuOpen = ref(true) 
const gameRooms = ref([
  { id: 1, name: "Alpha Sector (US-East)", status: "active", players: 14, maxPlayers: 20, ping: 24 },
  { id: 2, name: "Omega Grid (EU-West)", status: "active", players: 8, maxPlayers: 20, ping: 88 },
  { id: 3, name: "Testing Vault (Local)", status: "maintenance", players: 0, maxPlayers: 5, ping: 0 }
])

// Initial coordinates snapping directly onto the 40px grid lines
const playerPos = ref({ x: 320, y: 400 })
const playerSpeed = 5 

const enemyPos = ref({ x: 720, y: 200 })
const enemySpeed = ref(3.5)

let gameLoopId = null
let scoreIntervalId = null

const keysPressed = {
  ArrowUp: false,
  ArrowDown: false,
  ArrowLeft: false,
  ArrowRight: false
}

// Level Auto-Increment Logic (Every 100 points)
const currentLevel = computed(() => {
  return Math.floor(score.value / 100) + 1
})

watch(currentLevel, (newLevel, oldLevel) => {
  if (newLevel > oldLevel) {
    handleLevelUp(newLevel)
  }
})

const handleLevelUp = (level) => {
  enemySpeed.value = 3.5 + (level * 0.5)
  health.value = 100 
  enemyPos.value = { 
    x: playerPos.value.x > 400 ? 160 : 720, 
    y: 120 
  }
}

// Navigation Key Bindings
const handleKeyDown = (event) => {
  if (event.key in keysPressed) {
    if (!isMenuOpen.value) {
      keysPressed[event.key] = true
    }
    event.preventDefault()
  }
}

const handleKeyUp = (event) => {
  if (event.key in keysPressed) {
    keysPressed[event.key] = false
  }
}

const updatePlayerMovement = () => {
  if (isMenuOpen.value) return 
  
  if (keysPressed.ArrowUp)    playerPos.value.y -= playerSpeed
  if (keysPressed.ArrowDown)  playerPos.value.y += playerSpeed
  if (keysPressed.ArrowLeft)  playerPos.value.x -= playerSpeed
  if (keysPressed.ArrowRight) playerPos.value.x += playerSpeed

  // Boundary constraints inside screen viewport
  playerPos.value.x = Math.max(0, Math.min(playerPos.value.x, window.innerWidth - entitySize))
  playerPos.value.y = Math.max(0, Math.min(playerPos.value.y, window.innerHeight - entitySize - 50))
}

// Distance & Collision Physics Loop
const distanceToEnemy = computed(() => {
  const dx = playerPos.value.x - enemyPos.value.x
  const dy = playerPos.value.y - enemyPos.value.y
  return Math.sqrt(dx * dx + dy * dy)
})

const enemyNearby = computed(() => distanceToEnemy.value < 180)

const gameTick = () => {
  if (health.value <= 0) return

  updatePlayerMovement()

  if (!isMenuOpen.value) {
    const dx = playerPos.value.x - enemyPos.value.x
    const dy = playerPos.value.y - enemyPos.value.y
    
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
      const angle = Math.atan2(dy, dx)
      enemyPos.value.x += Math.cos(angle) * enemySpeed.value
      enemyPos.value.y += Math.sin(angle) * enemySpeed.value
    }

    if (distanceToEnemy.value < entitySize) {
      health.value = Math.max(0, health.value - 1)
    }
  }

  if (health.value > 0) {
    gameLoopId = requestAnimationFrame(gameTick)
  }
}

const handleMenuToggle = () => {
  isMenuOpen.value = !isMenuOpen.value
  if (!isMenuOpen.value) {
    arenaRef.value?.focus()
  }
}

const joinRoom = (roomName) => {
  isMenuOpen.value = false
  arenaRef.value?.focus()
  console.log(`Connected to room: ${roomName}`)
}

const restartGame = () => {
  health.value = 100
  score.value = 0
  enemySpeed.value = 3.5
  playerPos.value = { x: 320, y: 400 }
  enemyPos.value = { x: 720, y: 200 }
  
  Object.keys(keysPressed).forEach(key => keysPressed[key] = false)
  
  clearInterval(scoreIntervalId)
  scoreIntervalId = setInterval(() => { 
    if (health.value > 0 && !isMenuOpen.value) score.value += 2 
  }, 500)
  
  cancelAnimationFrame(gameLoopId)
  gameTick()
  arenaRef.value?.focus()
}

onMounted(() => {
  arenaRef.value?.focus()
  gameTick()
  scoreIntervalId = setInterval(() => {
    if (health.value > 0 && !isMenuOpen.value) score.value += 2
  }, 500)
})

onUnmounted(() => {
  cancelAnimationFrame(gameLoopId)
  clearInterval(scoreIntervalId)
})
</script>

<style scoped>
.game-arena {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  outline: none;
  
  /* ================================================================= */
  /* TRUE 1:1 MATHEMATICS NOTEBOOK CELL BACKGROUND MAP                 */
  /* ================================================================= */
  background-color: #f7f9fa; 
  background-image: 
    linear-gradient(rgba(77, 166, 255, 0.25) 1.5px, transparent 1.5px), 
    linear-gradient(90deg, rgba(77, 166, 255, 0.25) 1.5px, transparent 1.5px); 
  background-size: 40px 40px; /* 1:1 exact proportional ratio matching entitySize */
}

.entity {
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 4px;
  will-change: transform, top, left;
}

.player {
  background-color: #0000ff;
  box-shadow: 0 0 10px rgba(0, 0, 255, 0.5);
}

.enemy {
  background-color: #ff0000;
  box-shadow: 0 0 12px rgba(255, 0, 0, 0.6);
}

.ground-floor {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 40px; /* Adjusted to 40px to sit perfectly on a grid boundary line */
  background-color: #228b22;
  opacity: 0.95;
}

/* ================================================================= */
/* CENTERED TABLE OVERLAY                                            */
/* ================================================================= */
.menu-modal-overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 500;
}

.server-browser-card {
  background: #ffffff;
  padding: 24px;
  border-radius: 12px;
  width: 90%;
  max-width: 640px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
  font-family: Arial, sans-serif;
  border: 1px solid rgba(0, 0, 0, 0.15);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  border-bottom: 2px dashed #b2ebf2;
  padding-bottom: 10px;
}

.modal-header h2 {
  margin: 0;
  color: #37474f;
  font-size: 1.4rem;
}

.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  color: #999;
  cursor: pointer;
  line-height: 1;
}
.close-btn:hover { color: #ff4d4d; }

.gaming-table {
  width: 100%;
  border-collapse: collapse;
}

.gaming-table th {
  background-color: #37474f;
  color: #ffffff;
  padding: 12px;
  text-align: left;
  font-weight: bold;
}

.gaming-table td {
  padding: 12px;
  border-bottom: 1px solid #e0e0e0;
  color: #455a64;
}

.room-name {
  font-weight: bold;
  color: #0026ff;
}

.status-badge {
  font-weight: bold;
  padding: 4px 8px;
  border-radius: 20px;
  font-size: 0.85rem;
  text-transform: uppercase;
}
.status-badge.active { color: #2e7d32; background: #e8f5e9; }
.status-badge.maintenance { color: #c62828; background: #ffebee; }

.join-room-btn {
  background-color: #008cba;
  color: white;
  border: none;
  padding: 6px 14px;
  cursor: pointer;
  border-radius: 6px;
  font-weight: bold;
  transition: background-color 0.2s;
}
.join-room-btn:hover { background-color: #007399; }
.join-room-btn:disabled {
  background-color: #cfd8dc;
  color: #90a4ae;
  cursor: not-allowed;
}

/* Game Over Styles */
.game-over-screen {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  z-index: 1000;
}

.restart-btn {
  background-color: #28a745;
  color: white;
  border: none;
  padding: 12px 24px;
  font-size: 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  margin-top: 15px;
}
.restart-btn:hover { background-color: #218838; }
</style>