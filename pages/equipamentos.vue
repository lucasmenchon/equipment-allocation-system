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
          placeholder="Buscar equipamentos..."
          class="input-field pl-10"
        >
      </div>
      <div class="flex items-center gap-3">
        <select v-model="filterCategory" class="select-field w-40">
          <option value="">Todas categorias</option>
          <option v-for="cat in EQUIPMENT_CATEGORIES" :key="cat" :value="cat">{{ cat }}</option>
        </select>
        <select v-model="filterStatus" class="select-field w-36">
          <option value="">Todos</option>
          <option value="available">Disponíveis</option>
          <option value="allocated">Alocados</option>
        </select>
        <button class="btn-primary flex items-center gap-2" @click="openAddModal">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          <span class="hidden sm:inline">Adicionar</span>
        </button>
      </div>
    </div>

    <!-- Equipment Grid -->
    <div v-if="filteredEquipments.length > 0" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div
        v-for="equipment in filteredEquipments"
        :key="equipment.id"
        class="card-hover group"
      >
        <div class="flex items-start justify-between mb-3">
          <div class="flex items-center gap-3">
            <div :class="[
              'w-10 h-10 rounded-xl flex items-center justify-center',
              equipment.allocated
                ? 'bg-amber-100 dark:bg-amber-900/50'
                : 'bg-emerald-100 dark:bg-emerald-900/50'
            ]">
              <IconEquipment :class="[
                'w-5 h-5',
                equipment.allocated
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              ]" />
            </div>
            <div>
              <h4 class="font-semibold text-gray-900 dark:text-white">{{ equipment.name }}</h4>
              <span class="text-xs text-gray-500 dark:text-gray-400">ID: {{ equipment.id }}</span>
            </div>
          </div>
          <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button class="btn-icon" title="Editar" @click="openEditModal(equipment)">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
              </svg>
            </button>
            <button class="btn-icon" title="Excluir" @click="confirmDelete(equipment)">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </button>
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <span class="badge-info">{{ equipment.category }}</span>
            <span :class="equipment.allocated ? 'badge-warning' : 'badge-success'">
              {{ equipment.allocated ? 'Alocado' : 'Disponível' }}
            </span>
          </div>
          <p v-if="equipment.description" class="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
            {{ equipment.description }}
          </p>
          <p v-if="equipment.serialNumber" class="text-xs text-gray-400 dark:text-gray-500">
            S/N: {{ equipment.serialNumber }}
          </p>
          <div v-if="equipment.allocatedTo" class="flex items-center gap-2 mt-2 p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
            <div class="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center">
              <span class="text-xs font-bold text-primary-700 dark:text-primary-300">
                {{ equipment.allocatedTo.name.charAt(0).toUpperCase() }}
              </span>
            </div>
            <div>
              <p class="text-xs font-medium text-gray-700 dark:text-gray-300">{{ equipment.allocatedTo.name }}</p>
              <p class="text-[10px] text-gray-500 dark:text-gray-400">{{ equipment.allocatedTo.office }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <EmptyState
      v-else
      title="Nenhum equipamento encontrado"
      :description="searchQuery || filterCategory || filterStatus ? 'Tente alterar os filtros de busca.' : 'Comece adicionando um novo equipamento ao sistema.'"
    >
      <template #action>
        <button class="btn-primary" @click="openAddModal">Adicionar Equipamento</button>
      </template>
    </EmptyState>

    <!-- Add/Edit Modal -->
    <AppModal v-model="showFormModal" :title="editingEquipment ? 'Editar Equipamento' : 'Adicionar Equipamento'">
      <form class="space-y-4" @submit.prevent="saveEquipment">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome *</label>
          <input v-model="form.name" type="text" class="input-field" placeholder="Ex: Notebook Dell Inspiron" required>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Categoria *</label>
          <select v-model="form.category" class="select-field" required>
            <option value="" disabled>Selecione...</option>
            <option v-for="cat in EQUIPMENT_CATEGORIES" :key="cat" :value="cat">{{ cat }}</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Número de Série</label>
          <input v-model="form.serialNumber" type="text" class="input-field" placeholder="Ex: SN-2024-001">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Descrição</label>
          <textarea v-model="form.description" class="input-field" rows="3" placeholder="Detalhes adicionais sobre o equipamento..." />
        </div>
      </form>
      <template #footer>
        <button class="btn-secondary" @click="showFormModal = false">Cancelar</button>
        <button class="btn-primary" @click="saveEquipment">
          {{ editingEquipment ? 'Salvar' : 'Adicionar' }}
        </button>
      </template>
    </AppModal>

    <!-- Delete Confirmation -->
    <ConfirmDialog
      v-model="showDeleteDialog"
      title="Excluir Equipamento"
      :message="`Tem certeza que deseja excluir '${deletingEquipment?.name}'? Esta ação não pode ser desfeita.`"
      confirm-text="Excluir"
      @confirm="deleteEquipment"
    />
  </div>
</template>

<script setup lang="ts">
import type { Equipment } from '~/types'
import { EQUIPMENT_CATEGORIES } from '~/types'

const store = useStore()
const toast = useToast()

const searchQuery = ref('')
const filterCategory = ref('')
const filterStatus = ref('')
const showFormModal = ref(false)
const showDeleteDialog = ref(false)
const editingEquipment = ref<Equipment | null>(null)
const deletingEquipment = ref<Equipment | null>(null)

const form = reactive({
  name: '',
  category: '',
  serialNumber: '',
  description: '',
})

const filteredEquipments = computed(() => {
  let list = store.equipments.value

  if (searchQuery.value) {
    list = store.searchEquipments(searchQuery.value)
  }

  if (filterCategory.value) {
    list = list.filter(e => e.category === filterCategory.value)
  }

  if (filterStatus.value === 'available') {
    list = list.filter(e => !e.allocated)
  } else if (filterStatus.value === 'allocated') {
    list = list.filter(e => e.allocated)
  }

  return list
})

function openAddModal() {
  editingEquipment.value = null
  form.name = ''
  form.category = ''
  form.serialNumber = ''
  form.description = ''
  showFormModal.value = true
}

function openEditModal(equipment: Equipment) {
  editingEquipment.value = equipment
  form.name = equipment.name
  form.category = equipment.category
  form.serialNumber = equipment.serialNumber
  form.description = equipment.description
  showFormModal.value = true
}

function saveEquipment() {
  if (!form.name.trim() || !form.category) {
    toast.error('Preencha os campos obrigatórios.')
    return
  }

  if (editingEquipment.value) {
    store.updateEquipment(editingEquipment.value.id, {
      name: form.name.trim(),
      category: form.category,
      serialNumber: form.serialNumber.trim(),
      description: form.description.trim(),
    })
    toast.success('Equipamento atualizado com sucesso!')
  } else {
    store.addEquipment({
      name: form.name.trim(),
      category: form.category,
      serialNumber: form.serialNumber.trim(),
      description: form.description.trim(),
    })
    toast.success('Equipamento adicionado com sucesso!')
  }

  showFormModal.value = false
}

function confirmDelete(equipment: Equipment) {
  deletingEquipment.value = equipment
  showDeleteDialog.value = true
}

function deleteEquipment() {
  if (deletingEquipment.value) {
    store.removeEquipment(deletingEquipment.value.id)
    toast.success('Equipamento excluído com sucesso!')
    showDeleteDialog.value = false
  }
}
</script>
