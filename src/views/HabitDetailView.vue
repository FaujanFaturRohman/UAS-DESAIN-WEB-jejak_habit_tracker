<template>
  <div v-if="habit">
    <router-link :to="{ name: 'habits' }" class="back-link">← Kembali</router-link>

    <header class="detail-header">
      <span class="habit-icon-big">{{ habit.icon }}</span>
      <div>
        <h1>{{ habit.title }}</h1>
        <p>🔥 Streak saat ini: <strong>{{ streakCount }} hari</strong></p>
      </div>
    </header>

    <section class="trail-section">
      <h2>Jejak 14 Hari Terakhir</h2>
      <div class="trail">
        <div
          v-for="day in last14Days"
          :key="day.date"
          class="trail-node"
          :class="{ 'trail-node-done': day.done }"
          :title="day.date"
        >
          <span class="trail-dot"></span>
          <span class="trail-day-label">{{ day.label }}</span>
        </div>
      </div>
    </section>

    <section class="detail-stats">
      <div class="stat-card">
        <span class="stat-value">{{ habit.completedDates?.length || 0 }}</span>
        <span class="stat-label">Total Selesai</span>
      </div>
      <div class="stat-card">
        <span class="stat-value">{{ completionRate }}%</span>
        <span class="stat-label">Tingkat Konsistensi (14 hari)</span>
      </div>
    </section>
  </div>

  <p v-else>Kebiasaan tidak ditemukan.</p>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useHabitStore } from '../stores/habitStore'

const route = useRoute()
const habitStore = useHabitStore()

// Cari habit yang id-nya cocok sama parameter URL (route.params.id)
const habit = computed(() =>
  habitStore.habits.find((h) => String(h.id) === String(route.params.id))
)

const streakCount = computed(() => {
  const dates = habit.value?.completedDates || []
  if (dates.length === 0) return 0
  const sorted = [...dates].sort().reverse()
  let streak = 0
  let cursor = new Date()
  for (const dateStr of sorted) {
    const cursorStr = cursor.toISOString().split('T')[0]
    if (dateStr === cursorStr) {
      streak++
      cursor.setDate(cursor.getDate() - 1)
    } else break
  }
  return streak
})

// Bikin array 14 hari terakhir, tandai mana yang sudah selesai
const last14Days = computed(() => {
  const dates = habit.value?.completedDates || []
  const days = []
  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

  for (let i = 13; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().split('T')[0]
    days.push({
      date: dateStr,
      label: dayNames[d.getDay()],
      done: dates.includes(dateStr),
    })
  }
  return days
})

const completionRate = computed(() => {
  const doneCount = last14Days.value.filter((d) => d.done).length
  return Math.round((doneCount / 14) * 100)
})

onMounted(() => {
  if (habitStore.habits.length === 0) {
    habitStore.fetchHabits()
  }
})
</script>

<style scoped>
.back-link {
  display: inline-block;
  margin-bottom: var(--space-md);
  color: var(--color-ink-muted);
  text-decoration: none;
  font-size: 0.9rem;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
}

.habit-icon-big {
  font-size: 3rem;
}

.detail-header p {
  margin: 0;
  color: var(--color-ink-muted);
}

.trail-section {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: var(--space-lg);
  margin-bottom: var(--space-lg);
}

.trail {
  display: flex;
  align-items: flex-end;
  gap: var(--space-sm);
  padding-top: var(--space-md);
  position: relative;
}

.trail::before {
  content: '';
  position: absolute;
  left: 8px;
  right: 8px;
  top: 20px;
  height: 2px;
  background: var(--color-border);
  z-index: 0;
}

.trail-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
  z-index: 1;
}

.trail-dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--color-surface);
  border: 2px solid var(--color-border);
}

.trail-node-done .trail-dot {
  background: var(--color-accent);
  border-color: var(--color-accent-dark);
}

.trail-day-label {
  font-size: 0.7rem;
  color: var(--color-ink-muted);
}

.detail-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-md);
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
  font-size: 1.8rem;
  color: var(--color-primary);
}

.stat-label {
  color: var(--color-ink-muted);
  font-size: 0.85rem;
  margin-top: var(--space-xs);
}
</style>