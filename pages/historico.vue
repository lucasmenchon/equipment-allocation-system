<template>
  <div class="space-y-6">
    <!-- Toolbar -->
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-md w-full">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Buscar no histórico..."
          class="input-field pl-10"
        >
      </div>
      <div class="flex items-center gap-3">
        <select v-model="filterAction" class="select-field w-36">
          <option value="">Todas ações</option>
          <option value="alocado">Alocações</option>
          <option value="desalocado">Desalocações</option>
        </select>
        <button
          v-if="history.length > 0"
          class="btn-secondary text-sm"
          @click="showClearDialog = true"
        >
          Limpar histórico
        </button>
      </div>
    </div>

    <!-- Summary -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="stat-card">
        <div class="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
          <IconHistory class="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <p class="text-xl font-bold text-gray-900 dark:text-white">{{ history.length }}</p>
          <p class="text-sm text-gray-500">Total de registros</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <div>
          <p class="text-xl font-bold text-emerald-600 dark:text-emerald-400">{{ allocationsCount }}</p>
          <p class="text-sm text-gray-500">Alocações</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/50 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
          </svg>
        </div>
        <div>
          <p class="text-xl font-bold text-red-600 dark:text-red-400">{{ deallocationsCount }}</p>
          <p class="text-sm text-gray-500">Desalocações</p>
        </div>
      </div>
    </div>

    <!-- Timeline -->
    <div v-if="filteredHistory.length > 0" class="card">
      <div class="space-y-0">
        <div
          v-for="(item, index) in filteredHistory"
          :key="item.id"
          class="flex gap-4 pb-6 relative"
        >
          <!-- Timeline line -->
          <div v-if="index < filteredHistory.length - 1" class="absolute left-5 top-10 bottom-0 w-px bg-gray-200 dark:bg-gray-800" />

          <!-- Timeline dot -->
          <div
            :class="[
              'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 z-10',
              item.action === 'alocado'
                ? 'bg-emerald-100 dark:bg-emerald-900/50'
                : 'bg-red-100 dark:bg-red-900/50'
            ]"
          >
            <svg v-if="item.action === 'alocado'" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
            </svg>
          </div>

          <!-- Content -->
          <div class="flex-1 min-w-0 pt-0.5">
            <div class="flex items-start justify-between gap-2">
              <div>
                <p class="font-medium text-gray-900 dark:text-white">
                  {{ item.equipmentName }}
                  <span
                    :class="[
                      'text-sm',
                      item.action === 'alocado' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                    ]"
                  >
                    {{ item.action === 'alocado' ? 'alocado para' : 'desalocado de' }}
                  </span>
                  {{ item.collaboratorName }}
                </p>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ item.collaboratorOffice }} · Equip. ID: {{ item.equipmentId }}
                </p>
              </div>
              <span class="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
                {{ formatDateTime(item.date) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <EmptyState
      v-else
      title="Histórico vazio"
      :description="searchQuery || filterAction ? 'Nenhum registro encontrado com os filtros atuais.' : 'Alocações e desalocações aparecerão aqui.'"
    />

    <!-- Clear Confirmation -->
    <ConfirmDialog
      v-model="showClearDialog"
      title="Limpar Histórico"
      message="Tem certeza que deseja limpar todo o histórico? Esta ação não pode ser desfeita."
      confirm-text="Limpar Tudo"
      @confirm="clearHistory"
    />
  </div>
</template>

<script setup lang="ts">
const store = useStore()
const toast = useToast()
const { history } = store

const searchQuery = ref('')
const filterAction = ref('')
const showClearDialog = ref(false)

const allocationsCount = computed(() => history.value.filter(h => h.action === 'alocado').length)
const deallocationsCount = computed(() => history.value.filter(h => h.action === 'desalocado').length)

const filteredHistory = computed(() => {
  let list = history.value

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(h =>
      h.equipmentName.toLowerCase().includes(q) ||
      h.collaboratorName.toLowerCase().includes(q) ||
      h.collaboratorOffice.toLowerCase().includes(q)
    )
  }

  if (filterAction.value) {
    list = list.filter(h => h.action === filterAction.value)
  }

  return list
})

function formatDateTime(dateStr: string) {
  return new Date(dateStr).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function clearHistory() {
  history.value = []
  toast.success('Histórico limpo com sucesso!')
  showClearDialog.value = false
}
</script>
