import { createRouter, createWebHistory } from 'vue-router'
import GameEntryLink from '../components/GameEntryLink.vue'
import GameCanvas from '../components/GameCanvas.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: GameEntryLink
  },
  {
    path: '/game',
    name: 'GameCanvas',
    component: GameCanvas
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router