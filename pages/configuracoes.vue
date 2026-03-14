<template>
  <div class="space-y-6">
    <AppToast />

    <!-- Data Management -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Export -->
      <div class="card">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center ring-1 ring-indigo-500/10 dark:ring-indigo-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
          </div>
          <div>
            <h3 class="text-sm font-bold text-slate-900 dark:text-white">Exportar Dados</h3>
            <p class="text-[11px] text-slate-400 dark:text-slate-500">Baixar backup em JSON</p>
          </div>
        </div>
        <p class="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
          Exporta todos os equipamentos, colaboradores e histórico de movimentações em um arquivo JSON.
        </p>
        <button class="btn-primary w-full" @click="exportData">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
          </svg>
          Exportar JSON
        </button>
      </div>

      <!-- Import -->
      <div class="card">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center ring-1 ring-emerald-500/10 dark:ring-emerald-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
          </div>
          <div>
            <h3 class="text-sm font-bold text-slate-900 dark:text-white">Importar Dados</h3>
            <p class="text-[11px] text-slate-400 dark:text-slate-500">Restaurar de arquivo JSON</p>
          </div>
        </div>
        <p class="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
          Importar dados de um backup JSON. Os dados atuais serão substituídos.
        </p>
        <label class="btn-success w-full cursor-pointer flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
          Importar JSON
          <input type="file" accept=".json" class="hidden" @change="importData" />
        </label>
      </div>
    </div>

    <!-- Danger Zone -->
    <div class="card !border-rose-200/50 dark:!border-rose-500/10">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center ring-1 ring-rose-500/10 dark:ring-rose-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-rose-600 dark:text-rose-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        </div>
        <div>
          <h3 class="text-sm font-bold text-rose-700 dark:text-rose-400">Zona de Perigo</h3>
          <p class="text-[11px] text-slate-400 dark:text-slate-500">Ações irreversíveis</p>
        </div>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
        Apagar permanentemente todos os dados do sistema: equipamentos, colaboradores e histórico.
      </p>
      <button class="btn-danger" @click="showClearDialog = true">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
        Apagar Todos os Dados
      </button>
    </div>

    <!-- System Summary -->
    <div class="card">
      <h3 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide mb-4">Resumo do Sistema</h3>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="text-center p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02]">
          <p class="text-xl font-bold text-slate-900 dark:text-white tabular-nums">{{ stats.totalEquipments }}</p>
          <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">Equipamentos</p>
        </div>
        <div class="text-center p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02]">
          <p class="text-xl font-bold text-slate-900 dark:text-white tabular-nums">{{ stats.totalCollaborators }}</p>
          <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">Colaboradores</p>
        </div>
        <div class="text-center p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02]">
          <p class="text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{{ stats.totalAllocations }}</p>
          <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">Alocações</p>
        </div>
        <div class="text-center p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02]">
          <p class="text-xl font-bold text-rose-600 dark:text-rose-400 tabular-nums">{{ stats.totalDeallocations }}</p>
          <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">Devoluções</p>
        </div>
      </div>
    </div>

    <!-- About -->
    <div class="card text-center">
      <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mx-auto mb-3 ring-2 ring-indigo-500/20">
        <span class="text-white font-bold text-lg">CV</span>
      </div>
      <h3 class="text-sm font-bold text-slate-900 dark:text-white">Sistema de Alocação de Equipamentos</h3>
      <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-1">Colégio Vencer Sempre</p>
      <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">Nuxt 4 · Tailwind CSS v4 · Vue 3</p>
    </div>

    <!-- Clear Confirmation -->
    <ConfirmDialog
      v-model="showClearDialog"
      title="Apagar todos os dados"
      message="Essa ação irá remover permanentemente todos os equipamentos, colaboradores e histórico. Isso não pode ser desfeito."
      confirm-text="Apagar tudo"
      @confirm="clearAll"
    />
  </div>
</template>

<script setup lang="ts">
const store = useStore()
const toast = useToast()
const { stats } = store

const showClearDialog = ref(false)

function exportData() {
  const data = store.exportData()
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `eas-backup-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
  toast.success('Dados exportados!')
}

function importData(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const content = e.target?.result as string
      store.importData(content)
      toast.success('Dados importados!')
    } catch {
      toast.error('Erro ao importar arquivo.')
    }
  }
  reader.readAsText(file)
  target.value = ''
}

function clearAll() {
  store.clearAllData()
  toast.success('Todos os dados foram apagados!')
  showClearDialog.value = false
}
</script>
