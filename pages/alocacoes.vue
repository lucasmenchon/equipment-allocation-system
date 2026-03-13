<template>
  <div class="space-y-6">
    <!-- Allocation Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Available Equipment -->
      <div class="card">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">
            Equipamentos Disponíveis
            <span class="text-sm font-normal text-gray-500">({{ availableEquipments.length }})</span>
          </h3>
          <input
            v-model="equipmentSearch"
            type="text"
            placeholder="Buscar..."
            class="input-field w-40 text-sm py-1.5 px-3"
          >
        </div>

        <div v-if="filteredAvailable.length > 0" class="space-y-2 max-h-96 overflow-y-auto pr-1">
          <label
            v-for="equipment in filteredAvailable"
            :key="equipment.id"
            :class="[
              'flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-200',
              selectedEquipmentIds.includes(equipment.id)
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-950 dark:border-primary-600'
                : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
            ]"
          >
            <input
              type="checkbox"
              :value="equipment.id"
              v-model="selectedEquipmentIds"
              class="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            >
            <div class="flex-1 min-w-0">
              <p class="font-medium text-sm text-gray-900 dark:text-white truncate">{{ equipment.name }}</p>
              <p class="text-xs text-gray-500">{{ equipment.category }} · S/N: {{ equipment.serialNumber || 'N/A' }}</p>
            </div>
          </label>
        </div>
        <EmptyState
          v-else
          title="Nenhum equipamento disponível"
          description="Todos os equipamentos estão alocados ou nenhum foi cadastrado."
        />

        <div v-if="selectedEquipmentIds.length > 0" class="mt-4 p-3 rounded-xl bg-primary-50 dark:bg-primary-950 border border-primary-200 dark:border-primary-800">
          <p class="text-sm font-medium text-primary-700 dark:text-primary-300">
            {{ selectedEquipmentIds.length }} equipamento(s) selecionado(s)
          </p>
        </div>
      </div>

      <!-- Select Collaborator & Allocate -->
      <div class="card">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Alocar Para</h3>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Selecionar Colaborador *</label>
            <select v-model="selectedCollaboratorId" class="select-field">
              <option :value="0" disabled>Escolha um colaborador...</option>
              <option v-for="collab in collaborators" :key="collab.id" :value="collab.id">
                {{ collab.name }} - {{ collab.office }}
              </option>
            </select>
          </div>

          <div v-if="selectedCollaborator" class="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
            <div class="flex items-center gap-3 mb-3">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold">
                {{ selectedCollaborator.name.charAt(0).toUpperCase() }}
              </div>
              <div>
                <p class="font-semibold text-gray-900 dark:text-white">{{ selectedCollaborator.name }}</p>
                <p class="text-sm text-gray-500">{{ selectedCollaborator.office }} · {{ selectedCollaborator.department }}</p>
              </div>
            </div>
            <div class="text-sm text-gray-500 dark:text-gray-400 space-y-1">
              <p v-if="selectedCollaborator.email">📧 {{ selectedCollaborator.email }}</p>
              <p v-if="selectedCollaborator.phone">📱 {{ selectedCollaborator.phone }}</p>
              <p class="font-medium text-gray-700 dark:text-gray-300">
                Equipamentos alocados: {{ getEquipmentCount(selectedCollaborator.id) }}
              </p>
            </div>
          </div>

          <button
            class="btn-success w-full flex items-center justify-center gap-2"
            :disabled="selectedEquipmentIds.length === 0 || !selectedCollaboratorId"
            @click="performAllocation"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            Alocar {{ selectedEquipmentIds.length }} Equipamento(s)
          </button>
        </div>
      </div>
    </div>

    <!-- Allocated Equipment List -->
    <div class="card">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">
          Equipamentos Alocados
          <span class="text-sm font-normal text-gray-500">({{ allocatedEquipments.length }})</span>
        </h3>
        <input
          v-model="allocatedSearch"
          type="text"
          placeholder="Buscar alocados..."
          class="input-field w-48 text-sm py-1.5 px-3"
        >
      </div>

      <div v-if="filteredAllocated.length > 0" class="space-y-2">
        <div
          v-for="equipment in filteredAllocated"
          :key="equipment.id"
          class="flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
        >
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center">
              <IconEquipment class="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p class="font-medium text-gray-900 dark:text-white">{{ equipment.name }}</p>
              <p class="text-xs text-gray-500">{{ equipment.category }} · ID: {{ equipment.id }}</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <div v-if="equipment.allocatedTo" class="text-right">
              <p class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ equipment.allocatedTo.name }}</p>
              <p class="text-xs text-gray-500">{{ equipment.allocatedTo.office }}</p>
            </div>
            <button
              class="btn-danger text-sm px-3 py-1.5"
              @click="confirmDeallocate(equipment)"
            >
              Desalocar
            </button>
          </div>
        </div>
      </div>
      <EmptyState
        v-else
        title="Nenhum equipamento alocado"
        description="Selecione equipamentos disponíveis e um colaborador para fazer a alocação."
      />
    </div>

    <!-- Deallocation Confirmation -->
    <ConfirmDialog
      v-model="showDeallocateDialog"
      title="Desalocar Equipamento"
      :message="`Deseja desalocar '${deallocatingEquipment?.name}' de ${deallocatingEquipment?.allocatedTo?.name}?`"
      confirm-text="Desalocar"
      @confirm="performDeallocation"
    />
  </div>
</template>

<script setup lang="ts">
import type { Equipment } from '~/types'

const store = useStore()
const toast = useToast()

const { availableEquipments, allocatedEquipments, collaborators } = store

const selectedEquipmentIds = ref<number[]>([])
const selectedCollaboratorId = ref<number>(0)
const equipmentSearch = ref('')
const allocatedSearch = ref('')
const showDeallocateDialog = ref(false)
const deallocatingEquipment = ref<Equipment | null>(null)

const selectedCollaborator = computed(() =>
  collaborators.value.find(c => c.id === selectedCollaboratorId.value)
)

const filteredAvailable = computed(() => {
  if (!equipmentSearch.value) return availableEquipments.value
  const q = equipmentSearch.value.toLowerCase()
  return availableEquipments.value.filter(e =>
    e.name.toLowerCase().includes(q) || e.category.toLowerCase().includes(q)
  )
})

const filteredAllocated = computed(() => {
  if (!allocatedSearch.value) return allocatedEquipments.value
  const q = allocatedSearch.value.toLowerCase()
  return allocatedEquipments.value.filter(e =>
    e.name.toLowerCase().includes(q) ||
    e.category.toLowerCase().includes(q) ||
    e.allocatedTo?.name.toLowerCase().includes(q)
  )
})

function getEquipmentCount(collaboratorId: number) {
  return store.equipments.value.filter(e => e.allocatedTo && e.allocatedTo.id === collaboratorId).length
}

function performAllocation() {
  if (selectedEquipmentIds.value.length === 0 || !selectedCollaboratorId.value) {
    toast.error('Selecione equipamentos e um colaborador.')
    return
  }

  store.allocateEquipment(selectedEquipmentIds.value, selectedCollaboratorId.value)
  toast.success(`${selectedEquipmentIds.value.length} equipamento(s) alocado(s) com sucesso!`)
  selectedEquipmentIds.value = []
  selectedCollaboratorId.value = 0
}

function confirmDeallocate(equipment: Equipment) {
  deallocatingEquipment.value = equipment
  showDeallocateDialog.value = true
}

function performDeallocation() {
  if (deallocatingEquipment.value) {
    store.deallocateEquipment(deallocatingEquipment.value.id)
    toast.success('Equipamento desalocado com sucesso!')
    showDeallocateDialog.value = false
  }
}
</script>
