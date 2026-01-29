import { createRouter, createWebHistory } from 'vue-router'
import GameView from '@/views/GameView.vue'
import AdminView from '@/views/AdminView.vue'

const routes = [
  {
    path: '/',
    redirect: '/game'
  },
  {
    path: '/game',
    name: 'Game',
    component: GameView
  },
  {
    path: '/admin',
    name: 'Admin',
    component: AdminView
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
