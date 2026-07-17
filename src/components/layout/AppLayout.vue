<template>
  <div class="layout">
    <aside class="sidebar">
      <div class="brand">
        <span class="brand-icon">👣</span>
        <span class="brand-name">Jejak</span>
      </div>

      <nav class="nav">
        <router-link
          v-for="item in menuItems"
          :key="item.name"
          :to="{ name: item.name }"
          class="nav-item"
          :class="{ 'nav-item-active': route.name === item.name }"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </router-link>
      </nav>

      <div class="sidebar-footer">
        <p class="user-name">👤 {{ auth.user?.username }}</p>
        <button class="btn-logout" @click="handleLogout">Keluar</button>
      </div>
    </aside>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/authStore'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const menuItems = [
  { name: 'dashboard', label: 'Dashboard', icon: '🏠' },
  { name: 'habits', label: 'Kebiasaan', icon: '📋' },
  { name: 'stats', label: 'Statistik', icon: '📊' },
]

function handleLogout() {
  auth.logout()
  router.push({ name: 'login' })
}
</script>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 240px;
  background-color: var(--color-primary-dark);
  color: white;
  display: flex;
  flex-direction: column;
  padding: var(--space-md);
  flex-shrink: 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  font-family: var(--font-display);
  font-size: 1.4rem;
  margin-bottom: var(--space-xl);
}

.nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  flex: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius);
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: background-color 0.15s;
}

.nav-item:hover {
  background-color: rgba(255, 255, 255, 0.08);
}

.nav-item-active {
  background-color: var(--color-accent);
  color: var(--color-ink);
  font-weight: 600;
}

.sidebar-footer {
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding-top: var(--space-md);
}

.user-name {
  font-size: 0.9rem;
  margin: 0 0 var(--space-sm) 0;
  color: rgba(255, 255, 255, 0.8);
}

.btn-logout {
  width: 100%;
  padding: var(--space-xs) var(--space-sm);
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: transparent;
  color: white;
  border-radius: var(--radius);
}

.btn-logout:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.content {
  flex: 1;
  padding: var(--space-lg);
  overflow-y: auto;
}
</style>