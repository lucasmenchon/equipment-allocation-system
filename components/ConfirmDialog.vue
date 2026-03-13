<template>
  <AppModal :model-value="modelValue" :title="title" @update:model-value="$emit('update:modelValue', $event)">
    <p class="text-gray-600 dark:text-gray-400">{{ message }}</p>
    <template #footer>
      <button class="btn-secondary" @click="$emit('update:modelValue', false)">Cancelar</button>
      <button :class="confirmClass" @click="$emit('confirm')">{{ confirmText }}</button>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue: boolean
  title: string
  message: string
  confirmText?: string
  variant?: 'danger' | 'primary'
}>(), {
  confirmText: 'Confirmar',
  variant: 'danger',
})

defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: []
}>()

const confirmClass = computed(() =>
  props.variant === 'danger' ? 'btn-danger' : 'btn-primary'
)
</script>
