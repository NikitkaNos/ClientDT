
import type { Equipment } from './equipment'
import type { NewEquipmentComponent } from './components'

/**
 * Данные, которые разрешено изменять
 * при редактировании оборудования.
 *
 * type и системные поля сюда не входят.
 */
export type UpdateEquipmentData = Pick<
    Equipment,
    | 'name'
    | 'manufacturer'
    | 'model'
    | 'location'
    | 'status'
    | 'attributes'
>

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

    updateEquipment: (
        equipmentId: string,
        changes: UpdateEquipmentData,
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
