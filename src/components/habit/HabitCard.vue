<template>
  <div class="habit-card" :style="{ borderLeftColor: habit.color }">
    <div class="habit-card-main">
      <span class="habit-icon">{{ habit.icon }}</span>
      <div>
        <h3>{{ habit.title }}</h3>
        <p class="streak-text">🔥 {{ streakCount }} hari beruntun</p>
      </div>
    </div>

    <div class="habit-card-actions">
      <button class="icon-btn" @click="$emit('edit', habit)" title="Edit">✏️</button>
      <button class="icon-btn" @click="$emit('delete', habit.id)" title="Hapus">🗑️</button>
      <router-link :to="{ name: 'habit-detail', params: { id: habit.id } }" class="icon-btn" title="Detail">
        📈
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// defineProps: mendeklarasikan data apa yang diterima dari parent
const props = defineProps({
  habit: {
    type: Object,
    required: true,
  },
})

// defineEmits: mendeklarasikan event apa saja yang bisa dikirim ke parent
defineEmits(['edit', 'delete'])

// Hitung berapa hari beruntun (streak) dari completedDates
const streakCount = computed(() => {
  const dates = props.habit.completedDates || []
  if (dates.length === 0) return 0

  const sorted = [...dates].sort().reverse()
  let streak = 0
  let cursor = new Date()

  for (const dateStr of sorted) {
    const cursorStr = cursor.toISOString().split('T')[0]
    if (dateStr === cursorStr) {
      streak++
      cursor.setDate(cursor.getDate() - 1)
    } else {
      break
    }
  }
  return streak
})
</script>

<style scoped>
.habit-card {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: var(--space-md);
  border-left: 5px solid var(--color-primary);
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-sm);
}

.habit-card-main {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.habit-icon {
  font-size: 1.8rem;
}

.habit-card-main h3 {
  margin: 0;
  font-size: 1.05rem;
}

.streak-text {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-ink-muted);
}

.habit-card-actions {
  display: flex;
  gap: var(--space-xs);
}

.icon-btn {
  background: none;
  border: none;
  font-size: 1rem;
  padding: var(--space-xs);
  border-radius: var(--radius);
  text-decoration: none;
  display: inline-flex;
}

.icon-btn:hover {
  background-color: var(--color-bg);
}
</style>