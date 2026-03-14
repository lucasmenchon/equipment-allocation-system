<template>
  <div class="space-y-6">
    <AppToast />

    <!-- Stats cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="stat-card">
        <div class="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center ring-1 ring-emerald-500/10 dark:ring-emerald-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <p class="text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{{ availableEquipments.length }}</p>
          <p class="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">Disponíveis</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center ring-1 ring-amber-500/10 dark:ring-amber-500/20">
          <IconAllocation class="w-5 h-5 text-amber-600 dark:text-amber-400" />
        </div>
        <div>
          <p class="text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">{{ allocatedEquipments.length }}</p>
          <p class="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">Alocados</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center ring-1 ring-sky-500/10 dark:ring-sky-500/20">
          <IconUsers class="w-5 h-5 text-sky-600 dark:text-sky-400" />
        </div>
        <div>
          <p class="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">{{ store.collaborators.value.length }}</p>
          <p class="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">Colaboradores</p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Available Equipments -->
      <div class="card">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide">Equipamentos Disponíveis</h3>
          <span class="badge-success">{{ availableEquipments.length }}</span>
        </div>

        <!-- Allocate Form -->
        <div v-if="selectedEquipments.length > 0" class="mb-4 p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-500/5 border border-indigo-200/50 dark:border-indigo-500/10">
          <p class="text-xs font-semibold text-indigo-700 dark:text-indigo-300 mb-2">
            {{ selectedEquipments.length }} equipamento(s) selecionado(s)
          </p>
          <select v-model="selectedCollaborator" class="select-field mb-3" >
            <option value="">Selecione o colaborador</option>
            <option v-for="collab in store.collaborators.value" :key="collab.id" :value="collab.id">
              {{ collab.name }} ({{ collab.office }})
            </option>
          </select>
          <div class="flex gap-2">
            <button class="btn-primary flex-1 text-xs" :disabled="!selectedCollaborator" @click="allocate">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              Alocar
            </button>
            <button class="btn-secondary text-xs" @click="selectedEquipments = []">Limpar</button>
          </div>
        </div>

        <div v-if="availableEquipments.length > 0" class="space-y-2 max-h-[400px] overflow-y-auto">
          <label
            v-for="equip in availableEquipments"
            :key="equip.id"
            class="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors"
            :class="selectedEquipments.includes(equip.id)
              ? 'bg-indigo-50 dark:bg-indigo-500/10 ring-1 ring-indigo-500/20'
              : 'hover:bg-slate-50 dark:hover:bg-white/[0.02]'"
          >
            <input
              type="checkbox"
              :value="equip.id"
              v-model="selectedEquipments"
              class="w-4 h-4 rounded border-slate-300 dark:border-white/10 text-indigo-600 focus:ring-indigo-500 dark:bg-white/5"
            />
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-slate-900 dark:text-white truncate">{{ equip.name }}</p>
              <p class="text-[11px] text-slate-400 dark:text-slate-500">{{ equip.category }}<span v-if="equip.serialNumber"> · {{ equip.serialNumber }}</span></p>
            </div>
          </label>
        </div>
        <EmptyState v-else title="Todos alocados" description="Não há equipamentos disponíveis no momento." />
      </div>

      <!-- Allocated Equipments -->
      <div class="card">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide">Equipamentos Alocados</h3>
          <span class="badge-warning">{{ allocatedEquipments.length }}</span>
        </div>

        <div v-if="allocatedEquipments.length > 0" class="space-y-2 max-h-[500px] overflow-y-auto">
          <div
            v-for="equip in allocatedEquipments"
            :key="equip.id"
            class="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors group"
          >
            <div class="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center ring-1 ring-amber-500/10 dark:ring-amber-500/20 shrink-0">
              <IconEquipment class="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-slate-900 dark:text-white truncate">{{ equip.name }}</p>
              <p class="text-[11px] text-slate-400 dark:text-slate-500">{{ equip.category }} · {{ getCollabName(equip.allocatedTo) }}</p>
            </div>
            <button
              @click="confirmDeallocate(equip)"
              class="btn-icon text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-all"
              title="Desalocar"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
              </svg>
            </button>
          </div>
        </div>
        <EmptyState v-else title="Nenhum alocado" description="Selecione equipamentos disponíveis para alocar." />
      </div>
    </div>

    <!-- Deallocate Confirmation -->
    <ConfirmDialog
      v-model="showDeallocateDialog"
      title="Desalocar equipamento"
      :message="`Desalocar '${deallocatingEquipment?.name}' de ${getCollabName(deallocatingEquipment?.allocatedTo)}?`"
      confirm-text="Desalocar"
      variant="primary"
      @confirm="deallocate"
    />
  </div>
</template>

<script setup lang="ts">
import type { Equipment } from '~~/shared/types'

const store = useStore()
const toast = useToast()

const selectedEquipments = ref<number[]>([])
const selectedCollaborator = ref<number | ''>('')
const showDeallocateDialog = ref(false)
const deallocatingEquipment = ref<Equipment | null>(null)

const availableEquipments = computed(() =>
  store.equipments.value.filter(e => !e.allocated)
)

const allocatedEquipments = computed(() =>
  store.equipments.value.filter(e => e.allocated)
)

function getCollabName(allocatedTo: any) {
  return allocatedTo?.name || 'Desconhecido'
}

function allocate() {
  if (!selectedCollaborator.value || selectedEquipments.value.length === 0) return
  const count = selectedEquipments.value.length
  store.allocateEquipment(selectedEquipments.value, selectedCollaborator.value as number)
  toast.success(`${count} equipamento(s) alocado(s)!`)
  selectedEquipments.value = []
  selectedCollaborator.value = ''
}

function confirmDeallocate(equip: Equipment) {
  deallocatingEquipment.value = equip
  showDeallocateDialog.value = true
}

function deallocate() {
  if (deallocatingEquipment.value) {
    store.deallocateEquipment(deallocatingEquipment.value.id)
    toast.success('Equipamento desalocado!')
  }
  showDeallocateDialog.value = false
}
</script>
