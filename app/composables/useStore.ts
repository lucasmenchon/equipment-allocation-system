import type { Equipment, Collaborator, AllocationHistory } from '~~/shared/types'

const STORAGE_KEYS = {
  equipments: 'eas-equipments',
  collaborators: 'eas-collaborators',
  history: 'eas-history',
  nextEquipmentId: 'eas-next-equipment-id',
  nextCollaboratorId: 'eas-next-collaborator-id',
  nextHistoryId: 'eas-next-history-id',
}

function loadFromStorage<T>(key: string, fallback: T): T {
  if (import.meta.server) return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function saveToStorage(key: string, value: unknown) {
  if (import.meta.server) return
  localStorage.setItem(key, JSON.stringify(value))
}

export const useStore = () => {
  const equipments = useState<Equipment[]>('equipments', () => loadFromStorage(STORAGE_KEYS.equipments, []))
  const collaborators = useState<Collaborator[]>('collaborators', () => loadFromStorage(STORAGE_KEYS.collaborators, []))
  const history = useState<AllocationHistory[]>('history', () => loadFromStorage(STORAGE_KEYS.history, []))
  const nextEquipmentId = useState<number>('nextEquipmentId', () => loadFromStorage(STORAGE_KEYS.nextEquipmentId, 1))
  const nextCollaboratorId = useState<number>('nextCollaboratorId', () => loadFromStorage(STORAGE_KEYS.nextCollaboratorId, 1))
  const nextHistoryId = useState<number>('nextHistoryId', () => loadFromStorage(STORAGE_KEYS.nextHistoryId, 1))

  function persist() {
    saveToStorage(STORAGE_KEYS.equipments, equipments.value)
    saveToStorage(STORAGE_KEYS.collaborators, collaborators.value)
    saveToStorage(STORAGE_KEYS.history, history.value)
    saveToStorage(STORAGE_KEYS.nextEquipmentId, nextEquipmentId.value)
    saveToStorage(STORAGE_KEYS.nextCollaboratorId, nextCollaboratorId.value)
    saveToStorage(STORAGE_KEYS.nextHistoryId, nextHistoryId.value)
  }

  // Equipments
  const availableEquipments = computed(() => equipments.value.filter(e => !e.allocated))
  const allocatedEquipments = computed(() => equipments.value.filter(e => e.allocated))

  function addEquipment(data: Omit<Equipment, 'id' | 'allocatedTo' | 'allocated' | 'createdAt'>) {
    equipments.value.push({
      ...data,
      id: nextEquipmentId.value++,
      allocatedTo: null,
      allocated: false,
      createdAt: new Date().toISOString(),
    })
    persist()
  }

  function updateEquipment(id: number, data: Partial<Equipment>) {
    const idx = equipments.value.findIndex(e => e.id === id)
    if (idx !== -1) {
      equipments.value[idx] = { ...equipments.value[idx], ...data }
      persist()
    }
  }

  function removeEquipment(id: number) {
    equipments.value = equipments.value.filter(e => e.id !== id)
    persist()
  }

  // Collaborators
  function addCollaborator(data: Omit<Collaborator, 'id' | 'createdAt'>) {
    collaborators.value.push({
      ...data,
      id: nextCollaboratorId.value++,
      createdAt: new Date().toISOString(),
    })
    persist()
  }

  function updateCollaborator(id: number, data: Partial<Collaborator>) {
    const idx = collaborators.value.findIndex(c => c.id === id)
    if (idx !== -1) {
      collaborators.value[idx] = { ...collaborators.value[idx], ...data }
      persist()
    }
  }

  function removeCollaborator(id: number) {
    // Desalocar equipamentos primeiro
    equipments.value.forEach(e => {
      if (e.allocatedTo && e.allocatedTo.id === id) {
        e.allocated = false
        e.allocatedTo = null
      }
    })
    collaborators.value = collaborators.value.filter(c => c.id !== id)
    persist()
  }

  // Allocation
  function allocateEquipment(equipmentIds: number[], collaboratorId: number) {
    const collaborator = collaborators.value.find(c => c.id === collaboratorId)
    if (!collaborator) return

    equipmentIds.forEach(eqId => {
      const equipment = equipments.value.find(e => e.id === eqId)
      if (equipment && !equipment.allocated) {
        equipment.allocated = true
        equipment.allocatedTo = { ...collaborator }
        history.value.unshift({
          id: nextHistoryId.value++,
          equipmentId: equipment.id,
          equipmentName: equipment.name,
          collaboratorId: collaborator.id,
          collaboratorName: collaborator.name,
          collaboratorOffice: collaborator.office,
          action: 'alocado',
          date: new Date().toISOString(),
        })
      }
    })
    persist()
  }

  function deallocateEquipment(equipmentId: number) {
    const equipment = equipments.value.find(e => e.id === equipmentId)
    if (equipment && equipment.allocated && equipment.allocatedTo) {
      history.value.unshift({
        id: nextHistoryId.value++,
        equipmentId: equipment.id,
        equipmentName: equipment.name,
        collaboratorId: equipment.allocatedTo.id,
        collaboratorName: equipment.allocatedTo.name,
        collaboratorOffice: equipment.allocatedTo.office,
        action: 'desalocado',
        date: new Date().toISOString(),
      })
      equipment.allocated = false
      equipment.allocatedTo = null
      persist()
    }
  }

  // Stats
  const stats = computed(() => ({
    totalEquipments: equipments.value.length,
    available: availableEquipments.value.length,
    allocated: allocatedEquipments.value.length,
    totalCollaborators: collaborators.value.length,
    totalAllocations: history.value.filter(h => h.action === 'alocado').length,
    totalDeallocations: history.value.filter(h => h.action === 'desalocado').length,
    categoryCounts: equipments.value.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + 1
      return acc
    }, {} as Record<string, number>),
    officeCounts: collaborators.value.reduce((acc, c) => {
      acc[c.office] = (acc[c.office] || 0) + 1
      return acc
    }, {} as Record<string, number>),
  }))

  // Search
  function searchEquipments(query: string) {
    const q = query.toLowerCase()
    return equipments.value.filter(e =>
      e.name.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q) ||
      e.serialNumber.toLowerCase().includes(q) ||
      (e.allocatedTo?.name.toLowerCase().includes(q))
    )
  }

  function searchCollaborators(query: string) {
    const q = query.toLowerCase()
    return collaborators.value.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.office.toLowerCase().includes(q) ||
      c.department.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q)
    )
  }

  // Export
  function exportData() {
    return JSON.stringify({
      equipments: equipments.value,
      collaborators: collaborators.value,
      history: history.value,
    }, null, 2)
  }

  function importData(jsonString: string) {
    try {
      const data = JSON.parse(jsonString)
      if (data.equipments) equipments.value = data.equipments
      if (data.collaborators) collaborators.value = data.collaborators
      if (data.history) history.value = data.history
      // Recalculate IDs
      nextEquipmentId.value = Math.max(0, ...equipments.value.map(e => e.id)) + 1
      nextCollaboratorId.value = Math.max(0, ...collaborators.value.map(c => c.id)) + 1
      nextHistoryId.value = Math.max(0, ...history.value.map(h => h.id)) + 1
      persist()
      return true
    } catch {
      return false
    }
  }

  function clearAllData() {
    equipments.value = []
    collaborators.value = []
    history.value = []
    nextEquipmentId.value = 1
    nextCollaboratorId.value = 1
    nextHistoryId.value = 1
    persist()
  }

  function clearHistory() {
    history.value = []
    nextHistoryId.value = 1
    persist()
  }

  return {
    equipments,
    collaborators,
    history,
    availableEquipments,
    allocatedEquipments,
    stats,
    addEquipment,
    updateEquipment,
    removeEquipment,
    addCollaborator,
    updateCollaborator,
    removeCollaborator,
    allocateEquipment,
    deallocateEquipment,
    searchEquipments,
    searchCollaborators,
    exportData,
    importData,
    clearAllData,
    clearHistory,
  }
}
