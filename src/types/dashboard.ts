
export type SectionId =
    | 'dashboard'
    | 'equipment'
    | 'twins'
    | 'monitoring'
    | 'analytics'
    | 'settings'
    | 'about'

export interface DashboardSummary {
    totalEquipment: number
    operational: number
    warning: number
    offline: number
}

export interface EquipmentEvent {
    id: string
    equipmentName: string
    message: string
    time: string
    type: 'success' | 'warning' | 'info'
}
