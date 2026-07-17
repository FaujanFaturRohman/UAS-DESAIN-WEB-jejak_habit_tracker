<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <form class="modal-card" @submit.prevent="handleSubmit">
      <h2>{{ isEditMode ? 'Edit Kebiasaan' : 'Kebiasaan Baru' }}</h2>

      <label for="title">Nama Kebiasaan</label>
      <input id="title" v-model="form.title" v-focus type="text" placeholder="Misal: Minum air 2 liter" />

      <label for="icon">Icon (emoji)</label>
      <input id="icon" v-model="form.icon" type="text" placeholder="💧" maxlength="2" />

      <label for="color">Warna</label>
      <input id="color" v-model="form.color" type="color" />

      <p v-if="errorMsg" class="error-text">{{ errorMsg }}</p>

      <div class="modal-actions">
        <button type="button" class="btn-secondary" @click="$emit('close')">Batal</button>
        <button type="submit" class="btn-primary">{{ isEditMode ? 'Simpan' : 'Tambah' }}</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'

const props = defineProps({
  habitToEdit: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'submit'])

const isEditMode = computed(() => props.habitToEdit !== null)

const form = reactive({
  title: props.habitToEdit?.title || '',
  icon: props.habitToEdit?.icon || '✅',
  color: props.habitToEdit?.color || '#3f6650',
})

const errorMsg = ref('')

function handleSubmit() {
  if (form.title.trim().length < 3) {
    errorMsg.value = 'Nama kebiasaan minimal 3 karakter.'
    return
  }
  emit('submit', { ...form })
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(30, 42, 34, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.modal-card {
  background: var(--color-surface);
  border-radius: var(--radius);
  padding: var(--space-lg);
  width: 100%;
  max-width: 380px;
  display: flex;
  flex-direction: column;
}

.modal-card label {
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: var(--space-xs);
}

.modal-card input {
  padding: var(--space-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  margin-bottom: var(--space-sm);
  font-family: var(--font-body);
}

.modal-card input[type='color'] {
  padding: 2px;
  height: 40px;
}

.error-text {
  color: var(--color-danger);
  font-size: 0.85rem;
  margin: 0 0 var(--space-sm) 0;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-sm);
  margin-top: var(--space-sm);
}

.btn-primary {
  background-color: var(--color-primary);
  color: white;
  border: none;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius);
  font-weight: 600;
}

.btn-secondary {
  background: none;
  border: 1px solid var(--color-border);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius);
}
</style>