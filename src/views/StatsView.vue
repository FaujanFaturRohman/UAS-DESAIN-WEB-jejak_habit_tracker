<template>
  <div>
    <header class="page-header">
      <h1>Statistik</h1>
      <p>Ringkasan konsistensi semua kebiasaan kamu.</p>
    </header>

    <p v-if="habitStore.isLoading">Memuat data...</p>
    <p v-else-if="sortedHabits.length === 0">Belum ada data untuk ditampilkan.</p>

    <div v-else class="stats-list">
      <div v-for="item in sortedHabits" :key="item.habit.id" class="stat-row">
        <div class="stat-row-info">
          <span class="habit-icon">{{ item.habit.icon }}</span>
          <span class="habit-title">{{ item.habit.title }}</span>
        </div>

        <div class="bar-track">
          <div
            class="bar-fill"
            :style="{ width: item.rate + '%', backgroundColor: item.habit.color }"
          ></div>
        </div>

        <span class="stat-row-value">{{ item.rate }}%</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useHabitStore } from '../stores/habitStore'

const habitStore = useHabitStore()

function completionRate(habit) {
  const dates = habit.completedDates || []
  const days = []
  for (let i = 13; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(d.toISOString().split('T')[0])
  }
  const doneCount = days.filter((d) => dates.includes(d)).length
  return Math.round((doneCount / 14) * 100)
}

// Gabungkan tiap habit dengan rate-nya, urutkan dari tertinggi ke terendah
const sortedHabits = computed(() =>
  [...habitStore.habits]
    .map((habit) => ({ habit, rate: completionRate(habit) }))
    .sort((a, b) => b.rate - a.rate)
)

onMounted(() => {
  if (habitStore.habits.length === 0) {
    habitStore.fetchHabits()
  }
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

.stats-list {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.stat-row {
  display: grid;
  grid-template-columns: 180px 1fr 50px;
  align-items: center;
  gap: var(--space-md);
}

.stat-row-info {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.habit-title {
  font-size: 0.9rem;
}

.bar-track {
  height: 10px;
  background: var(--color-bg);
  border-radius: 5px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 5px;
  transition: width 0.3s ease;
}

.stat-row-value {
  text-align: right;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--color-ink-muted);
}
</style>