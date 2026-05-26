import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/homepage.vue')
  },
  {
    path: '/api',
    name: 'api',
    component: () => import('@/views/API.vue')
  },
  {
    path: '/form',
    name: 'form',
    component: () => import('@/views/FormPage.vue')
  },
  {
    path: '/setting',
    name: 'setting',
    component: () => import('@/views/SettingPage.vue')
  },
  {
    path: '/not-found',
    name: 'not-found',
    component: () => import('@/views/NotFoundPage.vue')
  },
  {
    path: '/game',
    name: 'game',
    component: () => import('@/views/GamePage.vue'),
    meta: { lockScroll: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/not-found'
  }
  // Add more routes here when you create the actual files
  // {
  //   path: '/dashboard',
  //   name: 'dashboard',
  //   component: () => import('@/views/Dashboard.vue')
  // },
  // {
  //   path: '/about',
  //   name: 'about',
  //   component: () => import('@/views/AboutPage.vue')
  // }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

