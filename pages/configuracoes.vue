<template>
  <div class="space-y-6 max-w-3xl">
    <!-- Data Management -->
    <div class="card">
      <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">Gerenciamento de Dados</h3>
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-6">Exporte, importe ou limpe os dados do sistema.</p>

      <div class="space-y-4">
        <!-- Export -->
        <div class="flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-800">
          <div>
            <p class="font-medium text-gray-900 dark:text-white">Exportar Dados</p>
            <p class="text-sm text-gray-500 dark:text-gray-400">Baixe todos os dados em formato JSON.</p>
          </div>
          <button class="btn-primary text-sm" @click="handleExport">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Exportar JSON
          </button>
        </div>

        <!-- Import -->
        <div class="flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-800">
          <div>
            <p class="font-medium text-gray-900 dark:text-white">Importar Dados</p>
            <p class="text-sm text-gray-500 dark:text-gray-400">Restaure dados a partir de um arquivo JSON exportado.</p>
          </div>
          <div>
            <input
              ref="fileInput"
              type="file"
              accept=".json"
              class="hidden"
              @change="handleImport"
            >
            <button class="btn-secondary text-sm" @click="($refs.fileInput as HTMLInputElement)?.click()">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
              Importar JSON
            </button>
          </div>
        </div>

        <!-- Clear All Data -->
        <div class="flex items-center justify-between p-4 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30">
          <div>
            <p class="font-medium text-red-700 dark:text-red-400">Limpar Todos os Dados</p>
            <p class="text-sm text-red-600/70 dark:text-red-400/70">Remove todos os equipamentos, colaboradores e histórico permanentemente.</p>
          </div>
          <button class="btn-danger text-sm" @click="showClearDialog = true">
            Limpar Tudo
          </button>
        </div>
      </div>
    </div>

    <!-- Statistics Summary -->
    <div class="card">
      <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">Resumo do Sistema</h3>
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-6">Visão geral dos dados armazenados.</p>

      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div class="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
          <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stats.totalEquipments }}</p>
          <p class="text-xs text-gray-500 mt-1">Equipamentos</p>
        </div>
        <div class="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
          <p class="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{{ stats.available }}</p>
          <p class="text-xs text-gray-500 mt-1">Disponíveis</p>
        </div>
        <div class="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
          <p class="text-2xl font-bold text-amber-600 dark:text-amber-400">{{ stats.allocated }}</p>
          <p class="text-xs text-gray-500 mt-1">Alocados</p>
        </div>
        <div class="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
          <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stats.totalCollaborators }}</p>
          <p class="text-xs text-gray-500 mt-1">Colaboradores</p>
        </div>
        <div class="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
          <p class="text-2xl font-bold text-primary-600 dark:text-primary-400">{{ stats.totalAllocations }}</p>
          <p class="text-xs text-gray-500 mt-1">Total Alocações</p>
        </div>
        <div class="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
          <p class="text-2xl font-bold text-red-600 dark:text-red-400">{{ stats.totalDeallocations }}</p>
          <p class="text-xs text-gray-500 mt-1">Desalocações</p>
        </div>
      </div>
    </div>

    <!-- About -->
    <div class="card">
      <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">Sobre</h3>
      <div class="text-sm text-gray-500 dark:text-gray-400 space-y-2">
        <p><strong>Sistema de Alocação de Equipamentos</strong></p>
        <p>Colégio Vencer Sempre</p>
        <p>Desenvolvido para gerenciar a locação de equipamentos para professores, coordenadores e demais colaboradores da instituição.</p>
        <p class="text-xs mt-4">Versão 2.0 · Nuxt 3 + Vue 3 + Tailwind CSS</p>
      </div>
    </div>

    <!-- Clear All Data Dialog -->
    <ConfirmDialog
      v-model="showClearDialog"
      title="Limpar Todos os Dados"
      message="ATENÇÃO: Esta ação é irreversível! Todos os equipamentos, colaboradores e histórico serão permanentemente excluídos."
      confirm-text="Sim, Limpar Tudo"
      @confirm="handleClearAll"
    />
  </div>
</template>

<script setup lang="ts">
const store = useStore()
const toast = useToast()
const { stats } = store

const showClearDialog = ref(false)
const fileInput = ref<HTMLInputElement>()

function handleExport() {
  const data = store.exportData()
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `equipamentos-backup-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
  toast.success('Dados exportados com sucesso!')
}

function handleImport(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    const content = e.target?.result as string
    if (store.importData(content)) {
      toast.success('Dados importados com sucesso!')
    } else {
      toast.error('Erro ao importar dados. Verifique o formato do arquivo.')
    }
    input.value = ''
  }
  reader.readAsText(file)
}

function handleClearAll() {
  store.clearAllData()
  toast.success('Todos os dados foram limpos!')
  showClearDialog.value = false
}
</script>
