
import type { EquipmentAttribute } from './attributes'
import type { EquipmentComponent } from './components'

export type EquipmentStatus =
    | 'operational'
    | 'warning'
    | 'offline'

export type EquipmentType =
    | 'electric_motor'
    | 'pump'
    | 'fan'
    | 'compressor'
    | 'gearbox'
    | 'other'

export interface Equipment {
    id: string
    name: string
    type: EquipmentType
    manufacturer: string
    model: string
    location: string
    status: EquipmentStatus
    attributes: EquipmentAttribute[]
    components: EquipmentComponent[]
    registeredAt: string
    lastUpdated: string
    digitalTwinId: string | null
}
