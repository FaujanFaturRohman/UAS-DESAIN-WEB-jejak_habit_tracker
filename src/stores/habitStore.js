import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

export const useHabitStore = defineStore('habit', () => {
  // === STATE ===
  const habits = ref([])
  const isLoading = ref(false)
  const errorMessage = ref(null)

  // === GETTERS ===
  const totalHabits = computed(() => habits.value.length)

  const todayStr = () => new Date().toISOString().split('T')[0]

  const completedTodayCount = computed(() =>
    habits.value.filter((h) => h.completedDates?.includes(todayStr())).length
  )

  // === ACTIONS ===

  // GET /habits — ambil semua habit dari MockAPI
  async function fetchHabits() {
    isLoading.value = true
    errorMessage.value = null
    try {
      const response = await api.get('/habits')
      habits.value = response.data
    } catch (err) {
      errorMessage.value = 'Gagal memuat data habit. Cek koneksi atau URL API.'
      console.error(err)
    } finally {
      isLoading.value = false
    }
  }

  // POST /habits — tambah habit baru
  async function addHabit(newHabit) {
    isLoading.value = true
    try {
      const response = await api.post('/habits', {
        ...newHabit,
        completedDates: [],
      })
      habits.value.push(response.data)
    } catch (err) {
      errorMessage.value = 'Gagal menambah habit.'
      console.error(err)
    } finally {
      isLoading.value = false
    }
  }

  // PUT /habits/:id — update habit (judul, icon, warna)
  async function updateHabit(id, updatedFields) {
    try {
      const response = await api.put(`/habits/${id}`, updatedFields)
      const index = habits.value.findIndex((h) => h.id === id)
      if (index !== -1) habits.value[index] = response.data
    } catch (err) {
      errorMessage.value = 'Gagal mengupdate habit.'
      console.error(err)
    }
  }

  // DELETE /habits/:id — hapus habit
  async function deleteHabit(id) {
    try {
      await api.delete(`/habits/${id}`)
      habits.value = habits.value.filter((h) => h.id !== id)
    } catch (err) {
      errorMessage.value = 'Gagal menghapus habit.'
      console.error(err)
    }
  }

  // Toggle centang "selesai hari ini" — update completedDates lalu PUT ke API
  async function toggleToday(habit) {
    const today = todayStr()
    const isDone = habit.completedDates?.includes(today)

    const newDates = isDone
      ? habit.completedDates.filter((d) => d !== today)
      : [...(habit.completedDates || []), today]

    await updateHabit(habit.id, { completedDates: newDates })
  }

  return {
    habits,
    isLoading,
    errorMessage,
    totalHabits,
    completedTodayCount,
    fetchHabits,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleToday,
  }
})