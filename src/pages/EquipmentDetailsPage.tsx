
import { Link, useOutletContext, useParams } from 'react-router-dom'
import {
    Activity,
    ArrowLeft,
    Box,
    CalendarDays,
    Factory,
    MapPin,
    Wrench,
} from 'lucide-react'

import {
    equipmentStatusLabels,
    equipmentTypeLabels,
} from '../constants/equipment'

import { equipmentAttributeDefinitions } from '../constants/equipmentAttributes'

import type { AppShellContext } from '../types/app'
import type { Equipment } from '../types/equipment'
import type { AttributeDefinition, AttributeGroup, AttributeValue } from '../types/attributes'

const attributeGroupLabels: Record<AttributeGroup, string> = {
    nameplate: 'Паспортные характеристики',
    performance: 'Рабочие характеристики',
    construction: 'Конструктивные характеристики',
}

function formatAttributeValue(
    definition: AttributeDefinition,
    value: AttributeValue,
): string {
    if (definition.dataType === 'boolean') {
        return value ? 'Да' : 'Нет'
    }

    if (definition.dataType === 'enum') {
        const option = definition.options.find(
            (item) => item.value === String(value),
        )

        return option?.label ?? String(value)
    }

    if (definition.dataType === 'number') {
        return `${value}${definition.unit ? ` ${definition.unit}` : ''}`
    }

    return String(value)
}

function formatDate(value: string): string {
    const date = new Date(`${value}T00:00:00`)

    if (Number.isNaN(date.getTime())) {
        return value
    }

    return date.toLocaleDateString('ru-RU')
}

function EquipmentDetailsPage() {
    const { id } = useParams<{ id: string }>()
    const { equipmentList } = useOutletContext<AppShellContext>()

    const equipment = equipmentList.find(
        (item) => item.id === id,
    )

    if (!equipment) {
        return (
            <div className="dashboard">
                <div className="details-not-found panel">
                    <Factory size={36} />
                    <h1>Оборудование не найдено</h1>
                    <p>
                        Объект с указанным идентификатором отсутствует
                        в текущем реестре.
                    </p>
                    <Link to="/equipment" className="details-back-link">
                        <ArrowLeft size={17} />
                        Вернуться к реестру
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="dashboard equipment-details-page">
            <Link to="/equipment" className="details-back-link">
                <ArrowLeft size={17} />
                Вернуться к оборудованию
            </Link>

            <EquipmentOverview equipment={equipment} />

            <EquipmentAttributes equipment={equipment} />

            <div className="details-future-grid">
                <section className="panel details-section">
                    <div className="details-section-heading">
                        <Wrench size={19} />
                        <h2>Компоненты и обслуживание</h2>
                    </div>

                    <p className="details-empty">
                        Компоненты и история обслуживания пока не зарегистрированы.
                    </p>
                </section>

                <section className="panel details-section">
                    <div className="details-section-heading">
                        <Box size={19} />
                        <h2>Цифровой двойник</h2>
                    </div>

                    {equipment.digitalTwinId ? (
                        <p className="details-empty">
                            Цифровой двойник: {equipment.digitalTwinId}
                        </p>
                    ) : (
                        <p className="details-empty">
                            Цифровой двойник ещё не создан.
                        </p>
                    )}
                </section>
            </div>
        </div>
    )
}

function EquipmentOverview({
    equipment,
}: {
    equipment: Equipment
}) {
    return (
        <section className="panel details-overview">
            <div className="details-title-row">
                <div className="details-title-icon">
                    <Factory size={25} />
                </div>

                <div className="details-title-content">
                    <span className="eyebrow">EQUIPMENT DETAILS</span>
                    <h1>{equipment.name}</h1>
                    <p>
                        {equipment.id} · {equipmentTypeLabels[equipment.type]}
                    </p>
                </div>

                <span className={`status-badge ${equipment.status}`}>
                    <span className="status-dot" />
                    {equipmentStatusLabels[equipment.status]}
                </span>
            </div>

            <div className="details-info-grid">
                <div className="details-info-item">
                    <span>Производитель</span>
                    <strong>{equipment.manufacturer || 'Не указан'}</strong>
                </div>

                <div className="details-info-item">
                    <span>Модель</span>
                    <strong>{equipment.model || 'Не указана'}</strong>
                </div>

                <div className="details-info-item">
                    <span>
                        <MapPin size={14} />
                        Местоположение
                    </span>
                    <strong>{equipment.location || 'Не указано'}</strong>
                </div>

                <div className="details-info-item">
                    <span>
                        <CalendarDays size={14} />
                        Дата регистрации
                    </span>
                    <strong>{formatDate(equipment.registeredAt)}</strong>
                </div>
            </div>
        </section>
    )
}

function EquipmentAttributes({
    equipment,
}: {
    equipment: Equipment
}) {
    const definitions = equipmentAttributeDefinitions[equipment.type]
    const values = new Map(
        equipment.attributes.map((attribute) => [
            attribute.key,
            attribute.value,
        ]),
    )

    const groups: AttributeGroup[] = [
        'nameplate',
        'performance',
        'construction',
    ]

    const hasAttributes = definitions.some(
        (definition) => values.has(definition.key),
    )

    return (
        <section className="panel details-section">
            <div className="details-section-heading">
                <Activity size={19} />
                <div>
                    <h2>Технические характеристики</h2>
                    <p>Паспортные и конструктивные параметры оборудования</p>
                </div>
            </div>

            {!hasAttributes ? (
                <p className="details-empty">
                    Для этого оборудования характеристики пока не заполнены.
                </p>
            ) : (
                <div className="details-attributes">
                    {groups.map((group) => {
                        const groupDefinitions = definitions.filter(
                            (definition) =>
                                definition.group === group &&
                                values.has(definition.key),
                        )

                        if (groupDefinitions.length === 0) {
                            return null
                        }

                        return (
                            <div className="details-attribute-group" key={group}>
                                <h3>{attributeGroupLabels[group]}</h3>

                                <div className="details-attribute-grid">
                                    {groupDefinitions.map((definition) => {
                                        const value = values.get(definition.key)

                                        if (value === undefined) {
                                            return null
                                        }

                                        return (
                                            <div
                                                className="details-attribute-item"
                                                key={definition.key}
                                            >
                                                <span>{definition.label}</span>
                                                <strong>
                                                    {formatAttributeValue(definition, value)}
                                                </strong>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </section>
    )
}

export { EquipmentDetailsPage }
