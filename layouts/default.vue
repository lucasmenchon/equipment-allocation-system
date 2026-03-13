<template>
  <div class="min-h-screen flex">
    <!-- Sidebar -->
    <aside
      :class="[
        'fixed inset-y-0 left-0 z-40 w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      ]"
    >
      <!-- Logo / Brand -->
      <div class="p-6 border-b border-gray-200 dark:border-gray-800">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-lg shadow-lg">
            CV
          </div>
          <div>
            <h1 class="font-bold text-gray-900 dark:text-white text-sm">Colégio Vencer Sempre</h1>
            <p class="text-xs text-gray-500 dark:text-gray-400">Sistema de Alocação</p>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
        <NuxtLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          :class="route.path === item.path ? 'sidebar-link-active' : 'sidebar-link'"
          @click="sidebarOpen = false"
        >
          <component :is="item.icon" class="w-5 h-5" />
          <span>{{ item.label }}</span>
          <span v-if="item.badge" class="ml-auto badge-primary text-[10px]">{{ item.badge }}</span>
        </NuxtLink>
      </nav>

      <!-- Footer / Theme Toggle -->
      <div class="p-4 border-t border-gray-200 dark:border-gray-800">
        <button
          class="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
          @click="toggleTheme"
        >
          <svg v-if="colorMode.value === 'dark'" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
          </svg>
          <span class="text-sm font-medium">{{ colorMode.value === 'dark' ? 'Modo Claro' : 'Modo Escuro' }}</span>
        </button>
      </div>
    </aside>

    <!-- Mobile overlay -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 bg-black/50 z-30 lg:hidden"
      @click="sidebarOpen = false"
    />

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-h-screen">
      <!-- Top bar -->
      <header class="sticky top-0 z-20 bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
        <div class="flex items-center justify-between px-6 py-4">
          <div class="flex items-center gap-4">
            <button class="lg:hidden btn-icon" @click="sidebarOpen = !sidebarOpen">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white">{{ pageTitle }}</h2>
          </div>
          <div class="flex items-center gap-3">
            <div class="hidden sm:flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{{ stats.available }} disponíveis</span>
            </div>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1 p-6">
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

const pageTitle = computed(() => {
  const titles: Record<string, string> = {
    '/': 'Dashboard',
    '/equipamentos': 'Equipamentos',
    '/colaboradores': 'Colaboradores',
    '/alocacoes': 'Alocações',
    '/historico': 'Histórico',
    '/configuracoes': 'Configurações',
  }
  return titles[route.path] || 'Dashboard'
})

const navItems = computed(() => [
  {
    path: '/',
    label: 'Dashboard',
    icon: resolveComponent('IconDashboard'),
    badge: null,
  },
  {
    path: '/equipamentos',
    label: 'Equipamentos',
    icon: resolveComponent('IconEquipment'),
    badge: stats.value.totalEquipments || null,
  },
  {
    path: '/colaboradores',
    label: 'Colaboradores',
    icon: resolveComponent('IconUsers'),
    badge: stats.value.totalCollaborators || null,
  },
  {
    path: '/alocacoes',
    label: 'Alocações',
    icon: resolveComponent('IconAllocation'),
    badge: stats.value.allocated || null,
  },
  {
    path: '/historico',
    label: 'Histórico',
    icon: resolveComponent('IconHistory'),
    badge: null,
  },
  {
    path: '/configuracoes',
    label: 'Configurações',
    icon: resolveComponent('IconSettings'),
    badge: null,
  },
])
</script>
