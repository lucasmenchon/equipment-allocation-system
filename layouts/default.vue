<template>
  <div class="min-h-screen flex bg-[#f5f7fb] dark:bg-[#08081a]">
    <!-- Sidebar -->
    <aside
      :class="[
        'fixed inset-y-0 left-0 z-40 w-[260px] flex flex-col transition-all duration-500 ease-out lg:translate-x-0 lg:static',
        'bg-white/90 dark:bg-[#0e0e22]/90 backdrop-blur-2xl border-r border-slate-200/60 dark:border-white/[0.04]',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      ]"
    >
      <!-- Logo -->
      <div class="px-5 pt-6 pb-4">
        <div class="flex items-center gap-3">
          <div class="relative shrink-0">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-indigo-500/20">
              CV
            </div>
          </div>
          <div class="min-w-0">
            <h1 class="font-bold text-slate-900 dark:text-white text-sm truncate leading-tight">Colégio Vencer</h1>
            <p class="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-[0.12em] mt-0.5">Alocação</p>
          </div>
        </div>
      </div>

      <!-- Divider -->
      <div class="mx-5 h-px bg-slate-200/60 dark:bg-white/[0.04]" />

      <!-- Navigation -->
      <nav class="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <NuxtLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          :class="route.path === item.path ? 'sidebar-link-active' : 'sidebar-link'"
          @click="sidebarOpen = false"
        >
          <component :is="item.icon" class="w-[18px] h-[18px] shrink-0" />
          <span class="truncate">{{ item.label }}</span>
          <span
            v-if="item.badge"
            :class="[
              'ml-auto text-[10px] font-bold min-w-[20px] h-5 px-1.5 rounded-md flex items-center justify-center shrink-0',
              route.path === item.path
                ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                : 'bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-slate-400'
            ]"
          >{{ item.badge }}</span>
        </NuxtLink>
      </nav>

      <!-- Theme toggle -->
      <div class="px-3 pb-4">
        <div class="mx-2 mb-3 h-px bg-slate-200/60 dark:bg-white/[0.04]" />
        <button
          class="flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-all duration-200"
          @click="toggleTheme"
        >
          <div class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.06] flex items-center justify-center">
            <svg v-if="colorMode.value === 'dark'" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
            </svg>
          </div>
          <span class="text-[13px] font-medium">{{ colorMode.value === 'dark' ? 'Modo Claro' : 'Modo Escuro' }}</span>
        </button>
      </div>
    </aside>

    <!-- Mobile overlay -->
    <Transition name="fade">
      <div v-if="sidebarOpen" class="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden" @click="sidebarOpen = false" />
    </Transition>

    <!-- Main -->
    <div class="flex-1 flex flex-col min-h-screen min-w-0">
      <!-- Header -->
      <header class="sticky top-0 z-20 bg-[#f5f7fb]/80 dark:bg-[#08081a]/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-white/[0.04]">
        <div class="flex items-center justify-between px-6 lg:px-8 h-16">
          <div class="flex items-center gap-3">
            <button class="lg:hidden btn-icon" @click="sidebarOpen = !sidebarOpen">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-slate-600 dark:text-slate-300" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
            <div>
              <h2 class="text-lg font-bold text-slate-900 dark:text-white leading-tight">{{ pageTitle }}</h2>
              <p class="text-[11px] text-slate-400 dark:text-slate-500 font-medium mt-0.5 hidden sm:block">{{ pageSubtitle }}</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 ring-1 ring-emerald-500/10 dark:ring-emerald-500/20">
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-300">{{ stats.available }} disponíveis</span>
            </div>
          </div>
        </div>
      </header>

      <!-- Content -->
      <main class="flex-1 p-6 lg:p-8">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const colorMode = useColorMode()
const { stats } = useStore()
const sidebarOpen = ref(false)

function toggleTheme() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

const pageMeta = computed(() => {
  const meta: Record<string, { title: string; subtitle: string }> = {
    '/': { title: 'Dashboard', subtitle: 'Visão geral do sistema' },
    '/equipamentos': { title: 'Equipamentos', subtitle: 'Gerencie os equipamentos cadastrados' },
    '/colaboradores': { title: 'Colaboradores', subtitle: 'Gerencie os colaboradores' },
    '/alocacoes': { title: 'Alocações', subtitle: 'Aloque e desaloque equipamentos' },
    '/historico': { title: 'Histórico', subtitle: 'Registro de movimentações' },
    '/configuracoes': { title: 'Configurações', subtitle: 'Dados e preferências' },
  }
  return meta[route.path] || { title: 'Dashboard', subtitle: '' }
})
const pageTitle = computed(() => pageMeta.value.title)
const pageSubtitle = computed(() => pageMeta.value.subtitle)

const navItems = computed(() => [
  { path: '/', label: 'Dashboard', icon: resolveComponent('IconDashboard'), badge: null },
  { path: '/equipamentos', label: 'Equipamentos', icon: resolveComponent('IconEquipment'), badge: stats.value.totalEquipments || null },
  { path: '/colaboradores', label: 'Colaboradores', icon: resolveComponent('IconUsers'), badge: stats.value.totalCollaborators || null },
  { path: '/alocacoes', label: 'Alocações', icon: resolveComponent('IconAllocation'), badge: stats.value.allocated || null },
  { path: '/historico', label: 'Histórico', icon: resolveComponent('IconHistory'), badge: null },
  { path: '/configuracoes', label: 'Configurações', icon: resolveComponent('IconSettings'), badge: null },
])
</script>
