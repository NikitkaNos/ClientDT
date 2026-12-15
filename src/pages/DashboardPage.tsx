
import {
    Activity,
    AlertTriangle,
    ArrowUpRight,
    CheckCircle2,
    Clock3,
    Factory,
} from 'lucide-react'
import { useOutletContext } from 'react-router-dom'

import { equipmentTypeLabels, equipmentStatusLabels } from '../constants/equipment'
import { equipmentEvents } from '../data/dashboard'
import type { AppShellContext } from '../types/app'
import type { ReactNode } from 'react'

export function DashboardPage() {
    const { searchTerm, equipmentList } =
        useOutletContext<AppShellContext>()

    const query = searchTerm.toLowerCase().trim()

    const filteredEquipment = equipmentList.filter((equipment) => {
        return [
            equipment.id,
            equipment.name,
            equipmentTypeLabels[equipment.type],
            equipment.manufacturer,
            equipment.model,
            equipment.location,
        ].some((value) => value.toLowerCase().includes(query))
    })

    const summary = {
        totalEquipment: equipmentList.length,
        operational: equipmentList.filter(
            (item) => item.status === 'operational',
        ).length,
        warning: equipmentList.filter(
            (item) => item.status === 'warning',
        ).length,
        offline: equipmentList.filter(
            (item) => item.status === 'offline',
        ).length,
    }

    return (
        <div className="dashboard">
            <div className="page-heading">
                <div>
                    <span className="eyebrow">OVERVIEW</span>
                    <h1>Панель управления</h1>
                    <p>
                        Мониторинг и управление цифровыми двойниками оборудования.
                    </p>
                </div>

                <div className="page-date">
                    <Clock3 size={16} />
                    <span>Обзор системы</span>
                </div>
            </div>

            <section className="summary-grid">
                <SummaryCard
                    title="Всего оборудования"
                    value={summary.totalEquipment}
                    description="Зарегистрировано в системе"
                    icon={<Factory size={22} />}
                    color="blue"
                />

                <SummaryCard
                    title="В работе"
                    value={summary.operational}
                    description="Работает штатно"
                    icon={<CheckCircle2 size={22} />}
                    color="green"
                />

                <SummaryCard
                    title="Требует внимания"
                    value={summary.warning}
                    description="Есть предупреждения"
                    icon={<AlertTriangle size={22} />}
                    color="orange"
                />

                <SummaryCard
                    title="Офлайн"
                    value={summary.offline}
                    description="Нет актуальных данных"
                    icon={<Activity size={22} />}
                    color="purple"
                />
            </section>

            <section className="dashboard-grid">
                <div className="panel equipment-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Оборудование</h2>
                            <p>Список зарегистрированных устройств</p>
                        </div>

                        <span className="panel-count">
                            {filteredEquipment.length}
                        </span>
                    </div>

                    <div className="equipment-table-wrapper">
                        <table className="equipment-table">
                            <thead>
                                <tr>
                                    <th>Оборудование</th>
                                    <th>Тип</th>
                                    <th>Местоположение</th>
                                    <th>Статус</th>
                                    <th>Обновление</th>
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
                                                    <strong>{equipment.name}</strong>
                                                    <span>{equipment.id}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>{equipmentTypeLabels[equipment.type]}</td>
                                        <td>{equipment.location}</td>

                                        <td>
                                            <span
                                                className={`status-badge ${equipment.status}`}
                                            >
                                                <span className="status-dot" />
                                                {equipmentStatusLabels[equipment.status]}
                                            </span>
                                        </td>

                                        <td className="last-updated">
                                            {equipment.lastUpdated}
                                        </td>
                                    </tr>
                                ))}

                                {filteredEquipment.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="empty-state">
                                            Оборудование не найдено
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="panel events-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Последние события</h2>
                            <p>Активность оборудования</p>
                        </div>

                        <Clock3 size={19} className="muted-icon" />
                    </div>

                    <div className="events-list">
                        {equipmentEvents.map((event) => (
                            <div className="event-item" key={event.id}>
                                <span
                                    className={`event-indicator ${event.type}`}
                                />

                                <div className="event-content">
                                    <strong>{event.equipmentName}</strong>
                                    <p>{event.message}</p>
                                </div>

                                <span className="event-time">{event.time}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="dashboard-footer">
                <span>Digital Twin Platform</span>
                <span>Демонстрационные данные</span>
            </div>
        </div>
    )
}

interface SummaryCardProps {
    title: string
    value: number
    description: string
    icon: ReactNode
    color: 'blue' | 'green' | 'orange' | 'purple'
}

function SummaryCard({
    title,
    value,
    description,
    icon,
    color,
}: SummaryCardProps) {
    return (
        <div className="summary-card">
            <div className={`summary-icon ${color}`}>
                {icon}
            </div>

            <div className="summary-info">
                <span className="summary-title">{title}</span>
                <strong className="summary-value">{value}</strong>
                <span className="summary-description">{description}</span>
            </div>

            <ArrowUpRight size={18} className="summary-arrow" />
        </div>
    )
}
