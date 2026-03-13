export interface Equipment {
  id: number
  name: string
  category: string
  description: string
  serialNumber: string
  allocatedTo: Collaborator | null
  allocated: boolean
  createdAt: string
}

export interface Collaborator {
  id: number
  name: string
  office: string
  email: string
  phone: string
  department: string
  createdAt: string
}

export interface AllocationHistory {
  id: number
  equipmentId: number
  equipmentName: string
  collaboratorId: number
  collaboratorName: string
  collaboratorOffice: string
  action: 'alocado' | 'desalocado'
  date: string
}

export type EquipmentCategory = 'Notebook' | 'Projetor' | 'Tablet' | 'Câmera' | 'Microfone' | 'Caixa de Som' | 'Monitor' | 'Teclado' | 'Mouse' | 'Outro'

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  'Notebook', 'Projetor', 'Tablet', 'Câmera', 'Microfone', 'Caixa de Som', 'Monitor', 'Teclado', 'Mouse', 'Outro'
]

export const OFFICE_OPTIONS = ['Professor', 'Coordenador', 'Diretor', 'Secretário', 'Bibliotecário', 'Outro']

export const DEPARTMENT_OPTIONS = ['Matemática', 'Português', 'Ciências', 'História', 'Geografia', 'Inglês', 'Educação Física', 'Artes', 'Informática', 'Coordenação', 'Direção', 'Secretaria', 'Biblioteca', 'Outro']
