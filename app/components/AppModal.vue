<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="modal-overlay" @click.self="close">
        <Transition name="scale" appear>
          <div v-if="modelValue" class="modal-content" :class="sizeClass">
            <div class="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-white/[0.06]">
              <h3 class="text-base font-bold text-slate-900 dark:text-white">{{ title }}</h3>
              <button
                @click="close"
                class="btn-icon text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-white"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div class="py-5">
              <slot />
            </div>
            <div v-if="$slots.footer" class="pt-4 border-t border-slate-100 dark:border-white/[0.06]">
              <slot name="footer" />
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue: boolean
  title: string
  size?: 'sm' | 'md' | 'lg'
}>(), { size: 'md' })

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const sizeClass = computed(() => ({
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
}[props.size]))

function close() {
  emit('update:modelValue', false)
}
</script>
