
import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import {
    Activity,
    AlertTriangle,
    CheckCircle2,
    Factory,
    Search,
    Box,
    Plus,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
    equipmentStatusLabels,
    equipmentTypeLabels,
} from '../constants/equipment'
import { EquipmentForm } from '../components/equipment/EquipmentForm'
import { EquipmentModal } from '../components/equipment/EquipmentModal'
import type { AppShellContext } from '../types/app'
import type {
    EquipmentStatus,
    EquipmentType,
} from '../types/equipment'



type EquipmentTypeFilter = EquipmentType | 'all'
type EquipmentStatusFilter = EquipmentStatus | 'all'

export function EquipmentPage() {
    const { searchTerm, equipmentList, addEquipment } =
        useOutletContext<AppShellContext>()

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [typeFilter, setTypeFilter] =
        useState<EquipmentTypeFilter>('all')

    const [statusFilter, setStatusFilter] =
        useState<EquipmentStatusFilter>('all')

    const query = searchTerm.toLowerCase().trim()

    const filteredEquipment = equipmentList.filter((equipment) => {
        const matchesSearch = [
            equipment.id,
            equipment.name,
            equipmentTypeLabels[equipment.type],
            equipment.manufacturer,
            equipment.model,
            equipment.location,
        ].some((value) => value.toLowerCase().includes(query))

        const matchesType =
            typeFilter === 'all' || equipment.type === typeFilter

        const matchesStatus =
            statusFilter === 'all' || equipment.status === statusFilter

        return matchesSearch && matchesType && matchesStatus
    })

    return (
        <div className="dashboard">
            <div className="page-heading">
                <div>
                    <span className="eyebrow">ASSET MANAGEMENT</span>
                    <h1>Оборудование</h1>
                    <p>
                        Реестр физического оборудования предприятия.
                        Управление зарегистрированными устройствами.
                    </p>
                </div>

                <button
                    type="button"
                    className="primary-button"
                    onClick={() => setIsModalOpen(true)}
                >
                    <Plus size={18} />
                    Добавить оборудование
                </button>
            </div>

            <section className="summary-grid">
                <div className="summary-card">
                    <div className="summary-icon blue">
                        <Factory size={22} />
                    </div>
                    <div className="summary-info">
                        <span className="summary-title">Всего оборудования</span>
                        <strong className="summary-value">
                            {equipmentList.length}
                        </strong>
                        <span className="summary-description">
                            Зарегистрировано на платформе
                        </span>
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-icon green">
                        <CheckCircle2 size={22} />
                    </div>
                    <div className="summary-info">
                        <span className="summary-title">В работе</span>
                        <strong className="summary-value">
                            {equipmentList.filter(
                                (item) => item.status === 'operational',
                            ).length}
                        </strong>
                        <span className="summary-description">
                            Штатное состояние
                        </span>
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-icon orange">
                        <AlertTriangle size={22} />
                    </div>
                    <div className="summary-info">
                        <span className="summary-title">Предупреждения</span>
                        <strong className="summary-value">
                            {equipmentList.filter(
                                (item) => item.status === 'warning',
                            ).length}
                        </strong>
                        <span className="summary-description">
                            Требуют внимания
                        </span>
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-icon purple">
                        <Activity size={22} />
                    </div>
                    <div className="summary-info">
                        <span className="summary-title">Офлайн</span>
                        <strong className="summary-value">
                            {equipmentList.filter(
                                (item) => item.status === 'offline',
                            ).length}
                        </strong>
                        <span className="summary-description">
                            Нет актуальных данных
                        </span>
                    </div>
                </div>
            </section>

            <section className="panel equipment-panel">
                <div className="panel-heading">
                    <div>
                        <h2>Реестр оборудования</h2>
                        <p>
                            Найдено записей: {filteredEquipment.length} из{' '}
                            {equipmentList.length}
                        </p>
                    </div>
                    <Search size={19} className="muted-icon" />
                </div>

                <div className="equipment-filters">
                    <label className="filter-field">
                        <span>Тип оборудования</span>
                        <select
                            value={typeFilter}
                            onChange={(event) =>
                                setTypeFilter(event.target.value as EquipmentTypeFilter)
                            }
                        >
                            <option value="all">Все типы</option>
                            {Object.entries(equipmentTypeLabels).map(
                                ([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ),
                            )}
                        </select>
                    </label>

                    <label className="filter-field">
                        <span>Статус</span>
                        <select
                            value={statusFilter}
                            onChange={(event) =>
                                setStatusFilter(
                                    event.target.value as EquipmentStatusFilter,
                                )
                            }
                        >
                            <option value="all">Все статусы</option>
                            {Object.entries(equipmentStatusLabels).map(
                                ([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ),
                            )}
                        </select>
                    </label>
                </div>

                <div className="equipment-table-wrapper">
                    <table className="equipment-table">
                        <thead>
                            <tr>
                                <th>Оборудование</th>
                                <th>Тип</th>
                                <th>Производитель / модель</th>
                                <th>Местоположение</th>
                                <th>Статус</th>
                                <th>Цифровой двойник</th>
                                <th>Регистрация</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredEquipment.map((equipment) => (
                                <tr key={equipment.id}>
                                    <td>
                                        <div className="equipment-name">
                                            <span className="equipment-icon">
                                                <Factory size={17} />
                                            </span>
                                            <div>
                                                <Link
                                                    to={`/equipment/${equipment.id}`}
                                                    className="equipment-details-link"
                                                >
                                                    {equipment.name}
                                                </Link>
                                                <span>{equipment.id}</span>
                                            </div>
                                        </div>
                                    </td>

                                    <td>{equipmentTypeLabels[equipment.type]}</td>

                                    <td>
                                        <div className="equipment-name">
                                            <div>
                                                <strong>{equipment.manufacturer}</strong>
                                                <span>{equipment.model}</span>
                                            </div>
                                        </div>
                                    </td>

                                    <td>{equipment.location}</td>

                                    <td>
                                        <span
                                            className={`status-badge ${equipment.status}`}
                                        >
                                            <span className="status-dot" />
                                            {equipmentStatusLabels[equipment.status]}
                                        </span>
                                    </td>

                                    <td>
                                        {equipment.digitalTwinId ? (
                                            <span className="twin-linked">
                                                <Box size={15} />
                                                {equipment.digitalTwinId}
                                            </span>
                                        ) : (
                                            <span className="twin-not-linked">
                                                Не создан
                                            </span>
                                        )}
                                    </td>

                                    <td className="last-updated">
                                        {new Date(
                                            `${equipment.registeredAt}T00:00:00`,
                                        ).toLocaleDateString('ru-RU')}
                                    </td>
                                </tr>
                            ))}

                            {filteredEquipment.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="empty-state">
                                        Оборудование не найдено
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
            {isModalOpen && (
                <EquipmentModal onClose={() => setIsModalOpen(false)}>
                    <EquipmentForm
                        onCancel={() => setIsModalOpen(false)}
                        onSubmit={(data) => {
                            addEquipment(data)
                            setIsModalOpen(false)
                        }}
                    />
                </EquipmentModal>
            )}
        </div>
    )
}
