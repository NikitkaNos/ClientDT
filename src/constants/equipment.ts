
import type {
    EquipmentStatus,
    EquipmentType,
} from '../types/equipment'

export const equipmentTypeLabels: Record<EquipmentType, string> = {
    electric_motor: 'Электродвигатель',
    pump: 'Насос',
    fan: 'Вентилятор',
    compressor: 'Компрессор',
    gearbox: 'Редуктор',
    other: 'Другое',
}

export const equipmentStatusLabels: Record<EquipmentStatus, string> = {
    operational: 'В работе',
    warning: 'Предупреждение',
    offline: 'Офлайн',
}

export const equipmentTypeOptions = Object.entries(
    equipmentTypeLabels,
).map(([value, label]) => ({
    value: value as EquipmentType,
    label,
}))

export const equipmentStatusOptions = Object.entries(
    equipmentStatusLabels,
).map(([value, label]) => ({
    value: value as EquipmentStatus,
    label,
}))
