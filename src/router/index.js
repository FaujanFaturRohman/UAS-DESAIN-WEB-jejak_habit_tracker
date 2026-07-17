import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/',
    component: () => import('../components/layout/AppLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('../views/DashboardView.vue'),
      },
      {
        path: 'habits',
        name: 'habits',
        component: () => import('../views/HabitsView.vue'),
      },
      {
        path: 'habits/:id',
        name: 'habit-detail',
        component: () => import('../views/HabitDetailView.vue'),
      },
      {
        path: 'stats',
        name: 'stats',
        component: () => import('../views/StatsView.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation guard: cek status login sebelum pindah halaman
router.beforeEach((to) => {
  const isLoggedIn = localStorage.getItem('jejak_user') !== null

  if (to.meta.requiresAuth && !isLoggedIn) {
    return { name: 'login' }
  }
  if (to.name === 'login' && isLoggedIn) {
    return { name: 'dashboard' }
  }
  return true
})

export default router