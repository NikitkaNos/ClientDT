
import type { Equipment } from './equipment'

export interface AppShellContext {
    searchTerm: string
    equipmentList: Equipment[]
    addEquipment: (
        equipment: Omit<
            Equipment,
            'id' | 'registeredAt' | 'lastUpdated' | 'digitalTwinId'
        >,
    ) => void
}
