<template>
  <div class="space-y-6">
    <AppToast />

    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-lg font-bold text-slate-900 dark:text-white">Histórico</h2>
        <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{{ filteredHistory.length }} registro(s)</p>
      </div>
      <button v-if="store.history.value.length > 0" class="btn-danger text-xs" @click="showClearDialog = true">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
        Limpar Histórico
      </button>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="stat-card">
        <div class="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center ring-1 ring-indigo-500/10 dark:ring-indigo-500/20">
          <IconHistory class="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
          <p class="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">{{ store.history.value.length }}</p>
          <p class="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">Total de Registros</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center ring-1 ring-emerald-500/10 dark:ring-emerald-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <div>
          <p class="text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{{ stats.totalAllocations }}</p>
          <p class="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">Alocações</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center ring-1 ring-rose-500/10 dark:ring-rose-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-rose-600 dark:text-rose-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
          </svg>
        </div>
        <div>
          <p class="text-2xl font-bold text-rose-600 dark:text-rose-400 tabular-nums">{{ stats.totalDeallocations }}</p>
          <p class="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">Devoluções</p>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input v-model="search" type="text" placeholder="Buscar no histórico..." class="input-field pl-10" />
      </div>
      <select v-model="actionFilter" class="select-field w-full sm:w-44">
        <option value="">Todas ações</option>
        <option value="alocado">Alocações</option>
        <option value="desalocado">Devoluções</option>
      </select>
    </div>

    <!-- Timeline -->
    <div v-if="filteredHistory.length > 0" class="space-y-2 animate-stagger">
      <div
        v-for="item in filteredHistory"
        :key="item.id"
        class="card-hover flex items-center gap-4"
      >
        <div :class="['w-10 h-10 rounded-xl flex items-center justify-center shrink-0', item.action === 'alocado' ? 'bg-emerald-50 dark:bg-emerald-500/10 ring-1 ring-emerald-500/10 dark:ring-emerald-500/20' : 'bg-rose-50 dark:bg-rose-500/10 ring-1 ring-rose-500/10 dark:ring-rose-500/20']">
          <svg v-if="item.action === 'alocado'" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-rose-600 dark:text-rose-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
          </svg>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-slate-900 dark:text-white">
            {{ item.equipmentName }}
            <span :class="item.action === 'alocado' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'">
              {{ item.action }}
            </span>
          </p>
          <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
            {{ item.collaboratorName }} · {{ item.collaboratorOffice }}
          </p>
        </div>
        <span class="text-[11px] text-slate-400 dark:text-slate-500 shrink-0 tabular-nums">
          {{ formatDate(item.date) }}
        </span>
      </div>
    </div>

    <EmptyState v-else title="Sem registros" description="O histórico de movimentações aparecerá aqui." />

    <!-- Clear Confirmation -->
    <ConfirmDialog
      v-model="showClearDialog"
      title="Limpar histórico"
      message="Tem certeza que deseja apagar todo o histórico? Esta ação não pode ser desfeita."
      confirm-text="Limpar tudo"
      @confirm="clearHistory"
    />
  </div>
</template>

<script setup lang="ts">
const store = useStore()
const toast = useToast()
const { stats } = store

const search = ref('')
const actionFilter = ref('')
const showClearDialog = ref(false)

const filteredHistory = computed(() => {
  let list = store.history.value
  if (search.value) {
    const q = search.value.toLowerCase()
    list = list.filter(h =>
      h.equipmentName.toLowerCase().includes(q) ||
      h.collaboratorName.toLowerCase().includes(q) ||
      h.collaboratorOffice.toLowerCase().includes(q)
    )
  }
  if (actionFilter.value) {
    list = list.filter(h => h.action === actionFilter.value)
  }
  return list
})

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function clearHistory() {
  store.clearHistory()
  toast.success('Histórico limpo!')
  showClearDialog.value = false
}
</script>
