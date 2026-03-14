<template>
  <div class="space-y-6">
    <AppToast />

    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-lg font-bold text-slate-900 dark:text-white">Colaboradores</h2>
        <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{{ filteredCollaborators.length }} colaborador(es)</p>
      </div>
      <button class="btn-primary" @click="openAdd">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Novo Colaborador
      </button>
    </div>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input v-model="search" type="text" placeholder="Buscar por nome, email..." class="input-field pl-10" />
      </div>
      <select v-model="officeFilter" class="select-field w-full sm:w-48">
        <option value="">Todos os cargos</option>
        <option v-for="office in OFFICE_OPTIONS" :key="office" :value="office">{{ office }}</option>
      </select>
    </div>

    <!-- Table -->
    <div v-if="filteredCollaborators.length > 0" class="card !p-0 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr>
              <th class="table-header">Nome</th>
              <th class="table-header">Cargo</th>
              <th class="table-header">Departamento</th>
              <th class="table-header">Email</th>
              <th class="table-header">Telefone</th>
              <th class="table-header text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-white/[0.04]">
            <tr v-for="collab in filteredCollaborators" :key="collab.id" class="group hover:bg-slate-50/50 dark:hover:bg-white/[0.015] transition-colors">
              <td class="table-cell">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {{ collab.name.charAt(0).toUpperCase() }}
                  </div>
                  <span class="font-semibold text-slate-900 dark:text-white">{{ collab.name }}</span>
                </div>
              </td>
              <td class="table-cell">
                <span class="badge-info">{{ collab.office }}</span>
              </td>
              <td class="table-cell text-slate-500 dark:text-slate-400">{{ collab.department || '—' }}</td>
              <td class="table-cell text-slate-500 dark:text-slate-400">{{ collab.email || '—' }}</td>
              <td class="table-cell text-slate-500 dark:text-slate-400 tabular-nums">{{ collab.phone || '—' }}</td>
              <td class="table-cell text-right">
                <div class="flex items-center justify-end gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button class="btn-icon text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400" @click="openEdit(collab)">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                    </svg>
                  </button>
                  <button class="btn-icon text-slate-400 hover:text-rose-600 dark:hover:text-rose-400" @click="confirmDelete(collab)">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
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

    <EmptyState v-else title="Nenhum colaborador encontrado" description="Tente ajustar os filtros ou adicione um novo colaborador.">
      <template #action>
        <button class="btn-primary text-xs" @click="openAdd">Novo Colaborador</button>
      </template>
    </EmptyState>

    <!-- Add/Edit Modal -->
    <AppModal v-model="showModal" :title="editingCollaborator ? 'Editar Colaborador' : 'Novo Colaborador'">
      <form @submit.prevent="saveCollaborator" class="space-y-4">
        <div>
          <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Nome *</label>
          <input v-model="form.name" type="text" required class="input-field" placeholder="Nome completo" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Cargo *</label>
            <select v-model="form.office" required class="select-field">
              <option value="" disabled>Selecione</option>
              <option v-for="office in OFFICE_OPTIONS" :key="office" :value="office">{{ office }}</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Departamento</label>
            <select v-model="form.department" class="select-field">
              <option value="">Selecione</option>
              <option v-for="dept in DEPARTMENT_OPTIONS" :key="dept" :value="dept">{{ dept }}</option>
            </select>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
            <input v-model="form.email" type="email" class="input-field" placeholder="email@exemplo.com" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Telefone</label>
            <input v-model="form.phone" type="text" class="input-field" placeholder="(00) 00000-0000" />
          </div>
        </div>
      </form>
      <template #footer>
        <div class="flex items-center justify-end gap-2">
          <button class="btn-secondary" @click="showModal = false">Cancelar</button>
          <button class="btn-primary" @click="saveCollaborator">{{ editingCollaborator ? 'Salvar' : 'Adicionar' }}</button>
        </div>
      </template>
    </AppModal>

    <!-- Delete Confirmation -->
    <ConfirmDialog
      v-model="showDeleteDialog"
      title="Excluir colaborador"
      :message="`Tem certeza que deseja excluir '${deletingCollaborator?.name}'? Esta ação não pode ser desfeita.`"
      confirm-text="Excluir"
      @confirm="deleteCollaborator"
    />
  </div>
</template>

<script setup lang="ts">
import { OFFICE_OPTIONS, DEPARTMENT_OPTIONS } from '~~/shared/types'
import type { Collaborator } from '~~/shared/types'

const store = useStore()
const toast = useToast()

const search = ref('')
const officeFilter = ref('')
const showModal = ref(false)
const showDeleteDialog = ref(false)
const editingCollaborator = ref<Collaborator | null>(null)
const deletingCollaborator = ref<Collaborator | null>(null)

const form = reactive({
  name: '',
  office: '',
  department: '',
  email: '',
  phone: '',
})

const filteredCollaborators = computed(() => {
  let list = store.collaborators.value
  if (search.value) {
    list = store.searchCollaborators(search.value)
  }
  if (officeFilter.value) {
    list = list.filter(c => c.office === officeFilter.value)
  }
  return list
})

function openAdd() {
  editingCollaborator.value = null
  Object.assign(form, { name: '', office: '', department: '', email: '', phone: '' })
  showModal.value = true
}

function openEdit(collab: Collaborator) {
  editingCollaborator.value = collab
  Object.assign(form, {
    name: collab.name,
    office: collab.office,
    department: collab.department,
    email: collab.email,
    phone: collab.phone,
  })
  showModal.value = true
}

function saveCollaborator() {
  if (!form.name || !form.office) return
  if (editingCollaborator.value) {
    store.updateCollaborator(editingCollaborator.value.id, { ...form })
    toast.success('Colaborador atualizado!')
  } else {
    store.addCollaborator({ ...form })
    toast.success('Colaborador adicionado!')
  }
  showModal.value = false
}

function confirmDelete(collab: Collaborator) {
  deletingCollaborator.value = collab
  showDeleteDialog.value = true
}

function deleteCollaborator() {
  if (deletingCollaborator.value) {
    store.removeCollaborator(deletingCollaborator.value.id)
    toast.success('Colaborador excluído!')
  }
  showDeleteDialog.value = false
}
</script>
