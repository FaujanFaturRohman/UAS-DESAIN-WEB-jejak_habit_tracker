<template>
  <div>
    <header class="page-header">
      <h1>Dashboard</h1>
      <p>Selamat datang kembali, {{ auth.user?.username }} 👋</p>
    </header>

    <section class="stats-grid">
      <div class="stat-card">
        <span class="stat-value">{{ habitStore.totalHabits }}</span>
        <span class="stat-label">Total Kebiasaan</span>
      </div>
      <div class="stat-card">
        <span class="stat-value">{{ habitStore.completedTodayCount }}</span>
        <span class="stat-label">Selesai Hari Ini</span>
      </div>
      <div class="stat-card">
        <span class="stat-value">{{ progressPercent }}%</span>
        <span class="stat-label">Progress Hari Ini</span>
      </div>
    </section>

    <section class="today-section">
      <h2>Checklist Hari Ini</h2>

      <p v-if="habitStore.isLoading">Memuat data...</p>
      <p v-else-if="habitStore.errorMessage" class="error-text">
        {{ habitStore.errorMessage }}
      </p>
      <p v-else-if="habitStore.habits.length === 0">
        Belum ada kebiasaan. Tambahkan di menu <router-link :to="{ name: 'habits' }">Kebiasaan</router-link>.
      </p>

      <ul v-else class="today-list">
        <li v-for="habit in habitStore.habits" :key="habit.id" class="today-item">
          <label class="today-check">
            <input
              type="checkbox"
              :checked="isDoneToday(habit)"
              @change="habitStore.toggleToday(habit)"
            />
            <span class="habit-icon">{{ habit.icon }}</span>
            <span :class="{ 'done-text': isDoneToday(habit) }">{{ habit.title }}</span>
          </label>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useHabitStore } from '../stores/habitStore'
import { useAuthStore } from '../stores/authStore'

const habitStore = useHabitStore()
const auth = useAuthStore()

const progressPercent = computed(() => {
  if (habitStore.totalHabits === 0) return 0
  return Math.round((habitStore.completedTodayCount / habitStore.totalHabits) * 100)
})

function isDoneToday(habit) {
  const today = new Date().toISOString().split('T')[0]
  return habit.completedDates?.includes(today)
}

// Lifecycle hook: jalan sekali begitu komponen ini tampil di layar
onMounted(() => {
  habitStore.fetchHabits()
})
</script>

<style scoped>
.page-header {
  margin-bottom: var(--space-lg);
}

.page-header p {
  color: var(--color-ink-muted);
  margin: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
}

.stat-card {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-family: var(--font-mono);
  font-size: 2rem;
  font-weight: 500;
  color: var(--color-primary);
}

.stat-label {
  color: var(--color-ink-muted);
  font-size: 0.85rem;
  margin-top: var(--space-xs);
}

.today-section {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: var(--space-lg);
}

.today-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.today-item {
  padding: var(--space-sm) 0;
  border-bottom: 1px solid var(--color-border);
}

.today-item:last-child {
  border-bottom: none;
}

.today-check {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  cursor: pointer;
}

.habit-icon {
  font-size: 1.2rem;
}

.done-text {
  text-decoration: line-through;
  color: var(--color-ink-muted);
}

.error-text {
  color: var(--color-danger);
}
</style>