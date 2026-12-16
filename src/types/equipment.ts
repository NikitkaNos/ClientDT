
import type { EquipmentAttribute } from './attributes'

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
    registeredAt: string
    lastUpdated: string
    digitalTwinId: string | null
}
