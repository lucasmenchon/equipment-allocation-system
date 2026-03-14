<template>
  <div class="space-y-8">
    <AppToast />

    <!-- Welcome banner -->
    <div class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-8 text-white">
      <div class="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30" />
      <div class="relative z-10">
        <h2 class="text-2xl font-bold mb-1">Bem-vindo ao Sistema de Alocação</h2>
        <p class="text-white/70 text-sm">Gerencie equipamentos e colaboradores do Colégio Vencer Sempre</p>
      </div>
      <div class="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
      <div class="absolute -top-6 -right-12 w-24 h-24 rounded-full bg-white/10 blur-xl" />
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-stagger">
      <div class="stat-card group">
        <div class="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center ring-1 ring-indigo-500/10 dark:ring-indigo-500/20 group-hover:scale-110 transition-transform">
          <IconEquipment class="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
          <p class="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">{{ stats.totalEquipments }}</p>
          <p class="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">Total Equipamentos</p>
        </div>
      </div>

      <div class="stat-card group">
        <div class="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center ring-1 ring-emerald-500/10 dark:ring-emerald-500/20 group-hover:scale-110 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <p class="text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{{ stats.available }}</p>
          <p class="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">Disponíveis</p>
        </div>
      </div>

      <div class="stat-card group">
        <div class="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center ring-1 ring-amber-500/10 dark:ring-amber-500/20 group-hover:scale-110 transition-transform">
          <IconAllocation class="w-5 h-5 text-amber-600 dark:text-amber-400" />
        </div>
        <div>
          <p class="text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">{{ stats.allocated }}</p>
          <p class="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">Alocados</p>
        </div>
      </div>

      <div class="stat-card group">
        <div class="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center ring-1 ring-sky-500/10 dark:ring-sky-500/20 group-hover:scale-110 transition-transform">
          <IconUsers class="w-5 h-5 text-sky-600 dark:text-sky-400" />
        </div>
        <div>
          <p class="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">{{ stats.totalCollaborators }}</p>
          <p class="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">Colaboradores</p>
        </div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- By Category -->
      <div class="card">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide">Equipamentos por Categoria</h3>
        </div>
        <div v-if="Object.keys(stats.categoryCounts).length > 0" class="space-y-3">
          <div v-for="(count, category) in stats.categoryCounts" :key="category" class="group">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-xs font-medium text-slate-600 dark:text-slate-400">{{ category }}</span>
              <span class="text-xs font-bold text-slate-900 dark:text-white tabular-nums">{{ count }}</span>
            </div>
            <div class="h-2 bg-slate-100 dark:bg-white/[0.04] rounded-full overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-700 ease-out group-hover:opacity-80"
                :style="{ width: `${Math.max((count / stats.totalEquipments) * 100, 4)}%` }"
              />
            </div>
          </div>
        </div>
        <EmptyState v-else title="Sem dados" description="Adicione equipamentos para ver estatísticas." />
      </div>

      <!-- By Office -->
      <div class="card">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide">Colaboradores por Cargo</h3>
        </div>
        <div v-if="Object.keys(stats.officeCounts).length > 0" class="space-y-3">
          <div v-for="(count, office) in stats.officeCounts" :key="office" class="group">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-xs font-medium text-slate-600 dark:text-slate-400">{{ office }}</span>
              <span class="text-xs font-bold text-slate-900 dark:text-white tabular-nums">{{ count }}</span>
            </div>
            <div class="h-2 bg-slate-100 dark:bg-white/[0.04] rounded-full overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-700 ease-out group-hover:opacity-80"
                :style="{ width: `${Math.max((count / stats.totalCollaborators) * 100, 4)}%` }"
              />
            </div>
          </div>
        </div>
        <EmptyState v-else title="Sem dados" description="Adicione colaboradores para ver estatísticas." />
      </div>
    </div>

    <!-- Recent Activity -->
    <div class="card">
      <div class="flex items-center justify-between mb-5">
        <h3 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide">Atividade Recente</h3>
        <NuxtLink to="/historico" class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
          Ver tudo →
        </NuxtLink>
      </div>
      <div v-if="recentHistory.length > 0" class="space-y-2 animate-stagger">
        <div
          v-for="item in recentHistory"
          :key="item.id"
          class="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors"
        >
          <div :class="['w-9 h-9 rounded-lg flex items-center justify-center shrink-0', item.action === 'alocado' ? 'bg-emerald-50 dark:bg-emerald-500/10' : 'bg-rose-50 dark:bg-rose-500/10']">
            <svg v-if="item.action === 'alocado'" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-rose-600 dark:text-rose-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-slate-900 dark:text-white truncate">
              {{ item.equipmentName }}
              <span :class="item.action === 'alocado' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'" class="font-semibold">
                {{ item.action }}
              </span>
            </p>
            <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{{ item.collaboratorName }} · {{ item.collaboratorOffice }}</p>
          </div>
          <span class="text-[11px] text-slate-400 dark:text-slate-500 shrink-0 tabular-nums">{{ formatDate(item.date) }}</span>
        </div>
      </div>
      <EmptyState v-else title="Sem atividade" description="Nenhuma movimentação registrada ainda." />
    </div>

    <!-- Quick Actions -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <NuxtLink to="/equipamentos" class="card-hover group flex items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center ring-1 ring-indigo-500/10 dark:ring-indigo-500/20 group-hover:scale-110 transition-transform">
          <IconEquipment class="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
          <p class="font-semibold text-sm text-slate-900 dark:text-white">Equipamentos</p>
          <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">Adicionar, editar ou remover</p>
        </div>
      </NuxtLink>

      <NuxtLink to="/colaboradores" class="card-hover group flex items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center ring-1 ring-sky-500/10 dark:ring-sky-500/20 group-hover:scale-110 transition-transform">
          <IconUsers class="w-5 h-5 text-sky-600 dark:text-sky-400" />
        </div>
        <div>
          <p class="font-semibold text-sm text-slate-900 dark:text-white">Colaboradores</p>
          <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">Gerenciar equipe</p>
        </div>
      </NuxtLink>

      <NuxtLink to="/alocacoes" class="card-hover group flex items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center ring-1 ring-emerald-500/10 dark:ring-emerald-500/20 group-hover:scale-110 transition-transform">
          <IconAllocation class="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <p class="font-semibold text-sm text-slate-900 dark:text-white">Alocações</p>
          <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">Alocar ou desalocar</p>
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
