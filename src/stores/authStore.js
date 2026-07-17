import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  // === STATE ===
  // Baca dari localStorage dulu, biar kalau di-refresh browser, tetap login
  const user = ref(JSON.parse(localStorage.getItem('jejak_user')) || null)

  // === GETTER ===
  const isLoggedIn = computed(() => user.value !== null)

  // === ACTIONS ===
  function login(username) {
    user.value = { username }
    localStorage.setItem('jejak_user', JSON.stringify(user.value))
  }

  function logout() {
    user.value = null
    localStorage.removeItem('jejak_user')
  }

  return { user, isLoggedIn, login, logout }
})