<template>
  <AppModal :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)" :title="title" size="sm">
    <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{{ message }}</p>
    <template #footer>
      <div class="flex items-center justify-end gap-2">
        <button class="btn-secondary" @click="$emit('update:modelValue', false)">Cancelar</button>
        <button :class="variantClass" @click="$emit('confirm')">{{ confirmText }}</button>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue: boolean
  title?: string
  message: string
  confirmText?: string
  variant?: 'danger' | 'primary' | 'success'
}>(), {
  title: 'Confirmar ação',
  confirmText: 'Confirmar',
  variant: 'danger',
})

defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: []
}>()

const variantClass = computed(() => ({
  danger: 'btn-danger',
  primary: 'btn-primary',
  success: 'btn-success',
}[props.variant]))
</script>
