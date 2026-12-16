
import { useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router-dom'
import {
    Activity,
    ArrowLeft,
    Box,
    CalendarDays,
    Factory,
    MapPin,
    Plus,
    Trash2,
    Wrench,
} from 'lucide-react'

import {
    equipmentStatusLabels,
    equipmentTypeLabels,
} from '../constants/equipment'
import { equipmentAttributeDefinitions } from '../constants/equipmentAttributes'
import { ComponentForm } from '../components/equipment/ComponentForm'

import type { AppShellContext } from '../types/app'
import type { Equipment } from '../types/equipment'
import type { EquipmentComponent } from '../types/components'
import type {
    AttributeDefinition,
    AttributeGroup,
    AttributeValue,
} from '../types/attributes'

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

    const {
        equipmentList,
        addComponent,
        removeComponent,
    } = useOutletContext<AppShellContext>()

    const [isComponentFormOpen, setIsComponentFormOpen] = useState(false)

    const equipment = equipmentList.find((item) => item.id === id)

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

    const equipmentId = equipment.id

    function handleRemoveComponent(component: EquipmentComponent) {
        const confirmed = window.confirm(
            `Снять компонент «${component.name}»?`,
        )

        if (!confirmed) {
            return
        }

        removeComponent(
            equipmentId,
            component.id,
            new Date().toISOString().slice(0, 10),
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

            <section className="panel details-section">
                <div className="components-heading">
                    <div className="details-section-heading">
                        <Wrench size={19} />
                        <div>
                            <h2>Компоненты оборудования</h2>
                            <p>
                                Установленные узлы и история их эксплуатации
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="primary-button"
                        onClick={() => setIsComponentFormOpen((value) => !value)}
                    >
                        <Plus size={17} />
                        Добавить компонент
                    </button>
                </div>

                {isComponentFormOpen && (
                    <div className="component-form-panel">
                        <h3>Новый компонент</h3>

                        <ComponentForm
                            onCancel={() => setIsComponentFormOpen(false)}
                            onSubmit={(component) => {
                                addComponent(equipment.id, component)
                                setIsComponentFormOpen(false)
                            }}
                        />
                    </div>
                )}

                <ComponentList
                    components={equipment.components}
                    onRemove={handleRemoveComponent}
                />
            </section>

            <section className="panel details-section">
                <div className="details-section-heading">
                    <Box size={19} />
                    <div>
                        <h2>Цифровой двойник</h2>
                    </div>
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
                                                    {formatAttributeValue(
                                                        definition,
                                                        value,
                                                    )}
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

function ComponentList({
    components,
    onRemove,
}: {
    components: EquipmentComponent[]
    onRemove: (component: EquipmentComponent) => void
}) {
    if (components.length === 0) {
        return (
            <p className="details-empty">
                Компоненты пока не зарегистрированы. Добавьте первый компонент,
                чтобы начать вести историю узлов оборудования.
            </p>
        )
    }

    return (
        <div className="components-list">
            {components.map((component) => {
                const activeInstallation =
                    component.installationHistory.find(
                        (installation) => installation.removedAt === null,
                    )

                return (
                    <article className="component-card" key={component.id}>
                        <div className="component-card-main">
                            <div className="component-card-icon">
                                <Wrench size={19} />
                            </div>

                            <div className="component-card-info">
                                <div className="component-card-title">
                                    <h3>{component.name}</h3>
                                    <span
                                        className={`component-status ${activeInstallation
                                            ? 'installed'
                                            : 'removed'
                                            }`}
                                    >
                                        {activeInstallation
                                            ? 'Установлен'
                                            : 'Снят'}
                                    </span>
                                </div>

                                <p>
                                    {component.type}
                                    {component.manufacturer
                                        ? ` · ${component.manufacturer}`
                                        : ''}
                                    {component.model
                                        ? ` · ${component.model}`
                                        : ''}
                                </p>

                                {component.serialNumber && (
                                    <span className="component-serial">
                                        Серийный номер: {component.serialNumber}
                                    </span>
                                )}
                            </div>

                            {activeInstallation && (
                                <button
                                    type="button"
                                    className="component-remove-button"
                                    onClick={() => onRemove(component)}
                                    title="Снять компонент"
                                >
                                    <Trash2 size={16} />
                                    Снять
                                </button>
                            )}
                        </div>

                        <div className="component-history">
                            <h4>История установки</h4>

                            {component.installationHistory.map(
                                (installation) => (
                                    <div
                                        className="component-history-row"
                                        key={installation.id}
                                    >
                                        <span>
                                            {formatDate(installation.installedAt)}
                                            {' — '}
                                            {installation.removedAt
                                                ? formatDate(installation.removedAt)
                                                : 'По настоящее время'}
                                        </span>

                                        {installation.notes && (
                                            <span>{installation.notes}</span>
                                        )}
                                    </div>
                                ),
                            )}
                        </div>
                    </article>
                )
            })}
        </div>
    )
}

export { EquipmentDetailsPage }
