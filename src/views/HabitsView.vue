<template>
  <div>
    <header class="page-header-row">
      <div>
        <h1>Kebiasaan</h1>
        <p>Kelola semua kebiasaan yang mau kamu lacak.</p>
      </div>
      <button class="btn-primary" @click="openAddForm">+ Tambah Kebiasaan</button>
    </header>

    <p v-if="habitStore.isLoading">Memuat data...</p>
    <p v-else-if="habitStore.errorMessage" class="error-text">{{ habitStore.errorMessage }}</p>
    <p v-else-if="habitStore.habits.length === 0">Belum ada kebiasaan. Tambahkan yang pertama!</p>

    <div v-else class="habit-list">
      <HabitCard
        v-for="habit in habitStore.habits"
        :key="habit.id"
        :habit="habit"
        @edit="openEditForm"
        @delete="handleDelete"
      />
    </div>

    <HabitForm
      v-if="showForm"
      :habit-to-edit="habitBeingEdited"
      @close="closeForm"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useHabitStore } from '../stores/habitStore'
import HabitCard from '../components/habit/HabitCard.vue'
import HabitForm from '../components/habit/HabitForm.vue'

const habitStore = useHabitStore()

const showForm = ref(false)
const habitBeingEdited = ref(null) // null = mode tambah, terisi = mode edit

function openAddForm() {
  habitBeingEdited.value = null
  showForm.value = true
}

function openEditForm(habit) {
  habitBeingEdited.value = habit
  showForm.value = true
}

function closeForm() {
  showForm.value = false
}

// Ditangkap dari event @submit yang di-emit HabitForm
async function handleSubmit(formData) {
  if (habitBeingEdited.value) {
    await habitStore.updateHabit(habitBeingEdited.value.id, formData)
  } else {
    await habitStore.addHabit(formData)
  }
  closeForm()
}

// Ditangkap dari event @delete yang di-emit HabitCard
async function handleDelete(habitId) {
  if (confirm('Yakin mau hapus kebiasaan ini?')) {
    await habitStore.deleteHabit(habitId)
  }
}

onMounted(() => {
  if (habitStore.habits.length === 0) {
    habitStore.fetchHabits()
  }
})
</script>

<style scoped>
.page-header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-lg);
}

.page-header-row p {
  color: var(--color-ink-muted);
  margin: var(--space-xs) 0 0 0;
}

.btn-primary {
  background-color: var(--color-primary);
  color: white;
  border: none;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius);
  font-weight: 600;
  white-space: nowrap;
}

.btn-primary:hover {
  background-color: var(--color-primary-dark);
}

.error-text {
  color: var(--color-danger);
}
</style>