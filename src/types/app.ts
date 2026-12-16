
import type { Equipment } from './equipment'
import type { NewEquipmentComponent } from './components'

export interface AppShellContext {
    searchTerm: string
    equipmentList: Equipment[]

    addEquipment: (
        newEquipment: Omit<
            Equipment,
            | 'id'
            | 'registeredAt'
            | 'lastUpdated'
            | 'digitalTwinId'
            | 'components'
        >,
    ) => void

    addComponent: (
        equipmentId: string,
        component: NewEquipmentComponent,
    ) => void

    removeComponent: (
        equipmentId: string,
        componentId: string,
        removedAt: string,
    ) => void
}
