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
          placeholder="Buscar colaboradores..."
          class="input-field pl-10"
        >
      </div>
      <div class="flex items-center gap-3">
        <select v-model="filterOffice" class="select-field w-40">
          <option value="">Todos cargos</option>
          <option v-for="office in OFFICE_OPTIONS" :key="office" :value="office">{{ office }}</option>
        </select>
        <button class="btn-primary flex items-center gap-2" @click="openAddModal">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          <span class="hidden sm:inline">Adicionar</span>
        </button>
      </div>
    </div>

    <!-- Collaborators Table -->
    <div v-if="filteredCollaborators.length > 0" class="card p-0 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200 dark:border-gray-800">
              <th class="table-header">Colaborador</th>
              <th class="table-header">Cargo</th>
              <th class="table-header">Departamento</th>
              <th class="table-header">Contato</th>
              <th class="table-header">Equipamentos</th>
              <th class="table-header text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
            <tr
              v-for="collab in filteredCollaborators"
              :key="collab.id"
              class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <td class="table-cell">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-sm">
                    {{ collab.name.charAt(0).toUpperCase() }}
                  </div>
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white">{{ collab.name }}</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">ID: {{ collab.id }}</p>
                  </div>
                </div>
              </td>
              <td class="table-cell">
                <span class="badge-primary">{{ collab.office }}</span>
              </td>
              <td class="table-cell text-gray-600 dark:text-gray-400">{{ collab.department }}</td>
              <td class="table-cell">
                <div class="space-y-0.5">
                  <p v-if="collab.email" class="text-xs text-gray-500 dark:text-gray-400">{{ collab.email }}</p>
                  <p v-if="collab.phone" class="text-xs text-gray-500 dark:text-gray-400">{{ collab.phone }}</p>
                </div>
              </td>
              <td class="table-cell">
                <span class="text-sm font-semibold" :class="getEquipmentCount(collab.id) > 0 ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400'">
                  {{ getEquipmentCount(collab.id) }}
                </span>
              </td>
              <td class="table-cell text-right">
                <div class="flex items-center justify-end gap-1">
                  <button class="btn-icon" title="Editar" @click="openEditModal(collab)">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                    </svg>
                  </button>
                  <button class="btn-icon" title="Excluir" @click="confirmDelete(collab)">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <EmptyState
      v-else
      title="Nenhum colaborador encontrado"
      :description="searchQuery || filterOffice ? 'Tente alterar os filtros de busca.' : 'Comece adicionando um novo colaborador ao sistema.'"
    >
      <template #action>
        <button class="btn-primary" @click="openAddModal">Adicionar Colaborador</button>
      </template>
    </EmptyState>

    <!-- Add/Edit Modal -->
    <AppModal v-model="showFormModal" :title="editingCollaborator ? 'Editar Colaborador' : 'Adicionar Colaborador'">
      <form class="space-y-4" @submit.prevent="saveCollaborator">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome *</label>
          <input v-model="form.name" type="text" class="input-field" placeholder="Nome completo" required>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cargo *</label>
            <select v-model="form.office" class="select-field" required>
              <option v-for="office in OFFICE_OPTIONS" :key="office" :value="office">{{ office }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Departamento</label>
            <select v-model="form.department" class="select-field">
              <option value="">Selecione...</option>
              <option v-for="dept in DEPARTMENT_OPTIONS" :key="dept" :value="dept">{{ dept }}</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">E-mail</label>
          <input v-model="form.email" type="email" class="input-field" placeholder="email@exemplo.com">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Telefone</label>
          <input v-model="form.phone" type="tel" class="input-field" placeholder="(00) 00000-0000">
        </div>
      </form>
      <template #footer>
        <button class="btn-secondary" @click="showFormModal = false">Cancelar</button>
        <button class="btn-primary" @click="saveCollaborator">
          {{ editingCollaborator ? 'Salvar' : 'Adicionar' }}
        </button>
      </template>
    </AppModal>

    <!-- Delete Confirmation -->
    <ConfirmDialog
      v-model="showDeleteDialog"
      title="Excluir Colaborador"
      :message="`Tem certeza que deseja excluir '${deletingCollaborator?.name}'? Equipamentos alocados serão desalocados automaticamente.`"
      confirm-text="Excluir"
      @confirm="deleteCollaborator"
    />
  </div>
</template>

<script setup lang="ts">
import type { Collaborator } from '~/types'
import { OFFICE_OPTIONS, DEPARTMENT_OPTIONS } from '~/types'

const store = useStore()
const toast = useToast()

const searchQuery = ref('')
const filterOffice = ref('')
const showFormModal = ref(false)
const showDeleteDialog = ref(false)
const editingCollaborator = ref<Collaborator | null>(null)
const deletingCollaborator = ref<Collaborator | null>(null)

const form = reactive({
  name: '',
  office: 'Professor',
  department: '',
  email: '',
  phone: '',
})

const filteredCollaborators = computed(() => {
  let list = store.collaborators.value

  if (searchQuery.value) {
    list = store.searchCollaborators(searchQuery.value)
  }

  if (filterOffice.value) {
    list = list.filter(c => c.office === filterOffice.value)
  }

  return list
})

function getEquipmentCount(collaboratorId: number) {
  return store.equipments.value.filter(e => e.allocatedTo && e.allocatedTo.id === collaboratorId).length
}

function openAddModal() {
  editingCollaborator.value = null
  form.name = ''
  form.office = 'Professor'
  form.department = ''
  form.email = ''
  form.phone = ''
  showFormModal.value = true
}

function openEditModal(collab: Collaborator) {
  editingCollaborator.value = collab
  form.name = collab.name
  form.office = collab.office
  form.department = collab.department
  form.email = collab.email
  form.phone = collab.phone
  showFormModal.value = true
}

function saveCollaborator() {
  if (!form.name.trim()) {
    toast.error('Preencha o nome do colaborador.')
    return
  }

  if (editingCollaborator.value) {
    store.updateCollaborator(editingCollaborator.value.id, {
      name: form.name.trim(),
      office: form.office,
      department: form.department,
      email: form.email.trim(),
      phone: form.phone.trim(),
    })
    toast.success('Colaborador atualizado com sucesso!')
  } else {
    store.addCollaborator({
      name: form.name.trim(),
      office: form.office,
      department: form.department,
      email: form.email.trim(),
      phone: form.phone.trim(),
    })
    toast.success('Colaborador adicionado com sucesso!')
  }

  showFormModal.value = false
}

function confirmDelete(collab: Collaborator) {
  deletingCollaborator.value = collab
  showDeleteDialog.value = true
}

function deleteCollaborator() {
  if (deletingCollaborator.value) {
    store.removeCollaborator(deletingCollaborator.value.id)
    toast.success('Colaborador excluído com sucesso!')
    showDeleteDialog.value = false
  }
}
</script>
