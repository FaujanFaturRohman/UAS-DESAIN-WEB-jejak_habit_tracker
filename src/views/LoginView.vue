<template>
  <div class="login-page">
    <form class="login-card" @submit.prevent="handleSubmit">
      <div class="login-header">
        <span class="brand-icon">👣</span>
        <h1>Jejak</h1>
        <p>Lacak kebiasaan baikmu, satu langkah setiap hari.</p>
      </div>

      <label for="username">Username</label>
      <input
        id="username"
        v-model="username"
        type="text"
        placeholder="Masukkan username kamu"
        autocomplete="off"
      />

      <p v-if="errorMsg" class="error-text">{{ errorMsg }}</p>

      <button type="submit" class="btn-primary">Masuk</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const username = ref('')
const errorMsg = ref('')

const router = useRouter()
const auth = useAuthStore()

function handleSubmit() {
  const trimmed = username.value.trim()

  if (trimmed.length < 3) {
    errorMsg.value = 'Username minimal 3 karakter.'
    return
  }

  errorMsg.value = ''
  auth.login(trimmed)
  router.push({ name: 'dashboard' })
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-bg);
}

.login-card {
  background: var(--color-surface);
  padding: var(--space-xl);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  width: 100%;
  max-width: 360px;
  display: flex;
  flex-direction: column;
}

.login-header {
  text-align: center;
  margin-bottom: var(--space-lg);
}

.brand-icon {
  font-size: 2.5rem;
}

.login-header h1 {
  margin: var(--space-xs) 0;
}

.login-header p {
  color: var(--color-ink-muted);
  font-size: 0.9rem;
  margin: 0;
}

label {
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: var(--space-xs);
}

input {
  padding: var(--space-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  font-family: var(--font-body);
  font-size: 1rem;
  margin-bottom: var(--space-sm);
}

input:focus {
  outline: 2px solid var(--color-primary);
}

.error-text {
  color: var(--color-danger);
  font-size: 0.85rem;
  margin: 0 0 var(--space-sm) 0;
}

.btn-primary {
  background-color: var(--color-primary);
  color: white;
  border: none;
  padding: var(--space-sm);
  border-radius: var(--radius);
  font-size: 1rem;
  font-weight: 600;
  margin-top: var(--space-xs);
}

.btn-primary:hover {
  background-color: var(--color-primary-dark);
}
</style>