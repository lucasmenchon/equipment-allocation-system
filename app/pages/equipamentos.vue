<template>
  <div class="space-y-6">
    <AppToast />

    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-lg font-bold text-slate-900 dark:text-white">Equipamentos</h2>
        <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{{ filteredEquipments.length }} equipamento(s)</p>
      </div>
      <button class="btn-primary" @click="openAdd">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Novo Equipamento
      </button>
    </div>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input v-model="search" type="text" placeholder="Buscar equipamentos..." class="input-field pl-10" />
      </div>
      <select v-model="categoryFilter" class="select-field w-full sm:w-48">
        <option value="">Todas categorias</option>
        <option v-for="cat in EQUIPMENT_CATEGORIES" :key="cat" :value="cat">{{ cat }}</option>
      </select>
      <select v-model="statusFilter" class="select-field w-full sm:w-40">
        <option value="">Todos status</option>
        <option value="available">Disponível</option>
        <option value="allocated">Alocado</option>
      </select>
    </div>

    <!-- Equipment Grid -->
    <div v-if="filteredEquipments.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-stagger">
      <div
        v-for="equip in filteredEquipments"
        :key="equip.id"
        class="card-hover group"
      >
        <div class="flex items-start justify-between mb-3">
          <span :class="equip.allocated ? 'badge-warning' : 'badge-success'">
            {{ equip.allocated ? 'Alocado' : 'Disponível' }}
          </span>
          <div class="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <button class="btn-icon text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400" @click="openEdit(equip)">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
              </svg>
            </button>
            <button class="btn-icon text-slate-400 hover:text-rose-600 dark:hover:text-rose-400" @click="confirmDelete(equip)">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </button>
          </div>
        </div>
        <h4 class="font-bold text-sm text-slate-900 dark:text-white">{{ equip.name }}</h4>
        <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{{ equip.category }}</p>
        <div class="mt-3 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
          <div v-if="equip.serialNumber" class="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5l-3.9 19.5m-2.1-19.5l-3.9 19.5" />
            </svg>
            {{ equip.serialNumber }}
          </div>
          <div v-if="equip.description" class="flex items-start gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
            </svg>
            <span class="line-clamp-2">{{ equip.description }}</span>
          </div>
          <div v-if="equip.allocatedTo" class="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
            {{ getAllocatedCollaboratorName(equip.allocatedTo) }}
          </div>
        </div>
      </div>
    </div>

    <EmptyState v-else title="Nenhum equipamento encontrado" description="Tente ajustar os filtros ou adicione um novo equipamento.">
      <template #action>
        <button class="btn-primary text-xs" @click="openAdd">Novo Equipamento</button>
      </template>
    </EmptyState>

    <!-- Add/Edit Modal -->
    <AppModal v-model="showModal" :title="editingEquipment ? 'Editar Equipamento' : 'Novo Equipamento'">
      <form @submit.prevent="saveEquipment" class="space-y-4">
        <div>
          <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Nome *</label>
          <input v-model="form.name" type="text" required class="input-field" placeholder="Ex: Notebook Dell Latitude" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Categoria *</label>
            <select v-model="form.category" required class="select-field">
              <option value="" disabled>Selecione</option>
              <option v-for="cat in EQUIPMENT_CATEGORIES" :key="cat" :value="cat">{{ cat }}</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Nº Série</label>
            <input v-model="form.serialNumber" type="text" class="input-field" placeholder="SN-000000" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Descrição</label>
          <textarea v-model="form.description" rows="3" class="input-field resize-none" placeholder="Detalhes sobre o equipamento..." />
        </div>
      </form>
      <template #footer>
        <div class="flex items-center justify-end gap-2">
          <button class="btn-secondary" @click="showModal = false">Cancelar</button>
          <button class="btn-primary" @click="saveEquipment">{{ editingEquipment ? 'Salvar' : 'Adicionar' }}</button>
        </div>
      </template>
    </AppModal>

    <!-- Delete Confirmation -->
    <ConfirmDialog
      v-model="showDeleteDialog"
      title="Excluir equipamento"
      :message="`Tem certeza que deseja excluir '${deletingEquipment?.name}'? Esta ação não pode ser desfeita.`"
      confirm-text="Excluir"
      @confirm="deleteEquipment"
    />
  </div>
</template>

<script setup lang="ts">
import { EQUIPMENT_CATEGORIES } from '~~/shared/types'
import type { Equipment } from '~~/shared/types'

const store = useStore()
const toast = useToast()

const search = ref('')
const categoryFilter = ref('')
const statusFilter = ref('')
const showModal = ref(false)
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
  if (search.value) {
    list = store.searchEquipments(search.value)
  }
  if (categoryFilter.value) {
    list = list.filter(e => e.category === categoryFilter.value)
  }
  if (statusFilter.value === 'available') {
    list = list.filter(e => !e.allocated)
  } else if (statusFilter.value === 'allocated') {
    list = list.filter(e => e.allocated)
  }
  return list
})

function getAllocatedCollaboratorName(allocatedTo: any) {
  return allocatedTo?.name || 'Desconhecido'
}

function openAdd() {
  editingEquipment.value = null
  Object.assign(form, { name: '', category: '', serialNumber: '', description: '' })
  showModal.value = true
}

function openEdit(equip: Equipment) {
  editingEquipment.value = equip
  Object.assign(form, {
    name: equip.name,
    category: equip.category,
    serialNumber: equip.serialNumber,
    description: equip.description,
  })
  showModal.value = true
}

function saveEquipment() {
  if (!form.name || !form.category) return
  if (editingEquipment.value) {
    store.updateEquipment(editingEquipment.value.id, { ...form })
    toast.success('Equipamento atualizado!')
  } else {
    store.addEquipment({ ...form })
    toast.success('Equipamento adicionado!')
  }
  showModal.value = false
}

function confirmDelete(equip: Equipment) {
  deletingEquipment.value = equip
  showDeleteDialog.value = true
}

function deleteEquipment() {
  if (deletingEquipment.value) {
    store.removeEquipment(deletingEquipment.value.id)
    toast.success('Equipamento excluído!')
  }
  showDeleteDialog.value = false
}
</script>
