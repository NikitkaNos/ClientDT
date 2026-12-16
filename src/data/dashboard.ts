
import type {
    DashboardSummary,
    EquipmentEvent,
} from '../types/dashboard'

import type { Equipment } from '../types/equipment'

export const dashboardSummary: DashboardSummary = {
    totalEquipment: 24,
    operational: 22,
    warning: 1,
    offline: 1,
}

export const equipmentList: Equipment[] = [
    {
        id: 'EQ-001',
        name: 'Электродвигатель M1',
        type: 'electric_motor',
        manufacturer: 'Siemens',
        model: '1LE1001',
        location: 'Цех №1',
        status: 'operational',
        attributes: [],
        components: [],
        registeredAt: '2026-12-01',
        lastUpdated: '2 минуты назад',
        digitalTwinId: null,
    },
    {
        id: 'EQ-002',
        name: 'Центробежный насос P1',
        type: 'pump',
        manufacturer: 'Grundfos',
        model: 'NB 32-160',
        location: 'Цех №2',
        status: 'operational',
        attributes: [],
        components: [],
        registeredAt: '2026-12-03',
        lastUpdated: '1 минуту назад',
        digitalTwinId: null,
    },
    {
        id: 'EQ-003',
        name: 'Компрессор C1',
        type: 'compressor',
        manufacturer: 'Atlas Copco',
        model: 'GA 15',
        location: 'Компрессорная',
        status: 'warning',
        attributes: [],
        components: [],
        registeredAt: '2026-11-25',
        lastUpdated: '30 секунд назад',
        digitalTwinId: 'DT-001',
    },
    {
        id: 'EQ-004',
        name: 'Вентилятор F1',
        type: 'fan',
        manufacturer: 'Вентс',
        model: 'ВКМ 200',
        location: 'Цех №3',
        status: 'offline',
        attributes: [],
        components: [],
        registeredAt: '2026-11-20',
        lastUpdated: '15 минут назад',
        digitalTwinId: null,
    },
]

export const equipmentEvents: EquipmentEvent[] = [
    {
        id: 'EV-001',
        equipmentName: 'Насос P1',
        message: 'Данные телеметрии обновлены',
        time: '14:32',
        type: 'success',
    },
    {
        id: 'EV-002',
        equipmentName: 'Компрессор C1',
        message: 'Обнаружено повышение вибрации',
        time: '14:28',
        type: 'warning',
    },
    {
        id: 'EV-003',
        equipmentName: 'Электродвигатель M1',
        message: 'Рабочий режим нормальный',
        time: '14:25',
        type: 'info',
    },
]
