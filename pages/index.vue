<template>
  <div class="space-y-6">
    <AppToast />

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="stat-card">
        <div class="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center">
          <IconEquipment class="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stats.totalEquipments }}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">Total Equipamentos</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <p class="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{{ stats.available }}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">Disponíveis</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center">
          <IconAllocation class="w-6 h-6 text-amber-600 dark:text-amber-400" />
        </div>
        <div>
          <p class="text-2xl font-bold text-amber-600 dark:text-amber-400">{{ stats.allocated }}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">Alocados</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
          <IconUsers class="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stats.totalCollaborators }}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">Colaboradores</p>
        </div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Equipment by Category -->
      <div class="card">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Equipamentos por Categoria</h3>
        <div v-if="Object.keys(stats.categoryCounts).length > 0" class="space-y-3">
          <div v-for="(count, category) in stats.categoryCounts" :key="category" class="flex items-center gap-3">
            <span class="text-sm text-gray-600 dark:text-gray-400 w-28 truncate">{{ category }}</span>
            <div class="flex-1 bg-gray-100 dark:bg-gray-800 rounded-full h-3 overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500"
                :style="{ width: `${(count / stats.totalEquipments) * 100}%` }"
              />
            </div>
            <span class="text-sm font-semibold text-gray-700 dark:text-gray-300 w-8 text-right">{{ count }}</span>
          </div>
        </div>
        <EmptyState
          v-else
          title="Sem dados"
          description="Adicione equipamentos para ver as estatísticas por categoria."
        />
      </div>

      <!-- Collaborators by Office -->
      <div class="card">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Colaboradores por Cargo</h3>
        <div v-if="Object.keys(stats.officeCounts).length > 0" class="space-y-3">
          <div v-for="(count, office) in stats.officeCounts" :key="office" class="flex items-center gap-3">
            <span class="text-sm text-gray-600 dark:text-gray-400 w-28 truncate">{{ office }}</span>
            <div class="flex-1 bg-gray-100 dark:bg-gray-800 rounded-full h-3 overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-accent-500 to-accent-600 rounded-full transition-all duration-500"
                :style="{ width: `${(count / stats.totalCollaborators) * 100}%` }"
              />
            </div>
            <span class="text-sm font-semibold text-gray-700 dark:text-gray-300 w-8 text-right">{{ count }}</span>
          </div>
        </div>
        <EmptyState
          v-else
          title="Sem dados"
          description="Adicione colaboradores para ver as estatísticas por cargo."
        />
      </div>
    </div>

    <!-- Recent Activity -->
    <div class="card">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Atividade Recente</h3>
        <NuxtLink to="/historico" class="text-sm text-primary-600 dark:text-primary-400 hover:underline">
          Ver tudo →
        </NuxtLink>
      </div>
      <div v-if="recentHistory.length > 0" class="space-y-3">
        <div
          v-for="item in recentHistory"
          :key="item.id"
          class="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
        >
          <div
            :class="[
              'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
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
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
              {{ item.equipmentName }}
              <span :class="item.action === 'alocado' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'">
                {{ item.action }}
              </span>
            </p>
            <p class="text-xs text-gray-500 dark:text-gray-400">
              {{ item.collaboratorName }} ({{ item.collaboratorOffice }})
            </p>
          </div>
          <span class="text-xs text-gray-400 dark:text-gray-500 shrink-0">
            {{ formatDate(item.date) }}
          </span>
        </div>
      </div>
      <EmptyState
        v-else
        title="Sem atividade"
        description="Nenhuma alocação ou desalocação registrada ainda."
      />
    </div>

    <!-- Quick Actions -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <NuxtLink to="/equipamentos" class="card-hover flex items-center gap-4 cursor-pointer group">
        <div class="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center group-hover:scale-110 transition-transform">
          <IconEquipment class="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <p class="font-semibold text-gray-900 dark:text-white">Gerenciar Equipamentos</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">Adicionar, editar ou remover</p>
        </div>
      </NuxtLink>

      <NuxtLink to="/colaboradores" class="card-hover flex items-center gap-4 cursor-pointer group">
        <div class="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center group-hover:scale-110 transition-transform">
          <IconUsers class="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <p class="font-semibold text-gray-900 dark:text-white">Gerenciar Colaboradores</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">Adicionar, editar ou remover</p>
        </div>
      </NuxtLink>

      <NuxtLink to="/alocacoes" class="card-hover flex items-center gap-4 cursor-pointer group">
        <div class="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center group-hover:scale-110 transition-transform">
          <IconAllocation class="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <p class="font-semibold text-gray-900 dark:text-white">Alocar Equipamentos</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">Alocar ou desalocar</p>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const { stats, history } = useStore()

const recentHistory = computed(() => history.value.slice(0, 8))

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'agora'
  if (diffMins < 60) return `${diffMins}min`
  if (diffHours < 24) return `${diffHours}h`
  if (diffDays < 7) return `${diffDays}d`
  return date.toLocaleDateString('pt-BR')
}
</script>
