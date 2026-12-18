
import { useState, type FormEvent } from 'react'

import type {
    EquipmentStatus,
    EquipmentType,
} from '../../types/equipment'

import type {
    AttributeDefinition,
    AttributeValue,
    EquipmentAttribute,
} from '../../types/attributes'

import {
    equipmentStatusLabels,
    equipmentTypeLabels,
} from '../../constants/equipment'

import {
    equipmentAttributeDefinitions,
} from '../../constants/equipmentAttributes'

export type EquipmentFormData = {
    name: string
    type: EquipmentType
    manufacturer: string
    model: string
    location: string
    status: EquipmentStatus
    attributes: EquipmentAttribute[]
}


interface EquipmentFormProps {
    onSubmit: (data: EquipmentFormData) => void
    onCancel: () => void
    initialData?: EquipmentFormData
}


type AttributeErrors = Record<string, string>

const attributeGroupLabels = {
    nameplate: 'Паспортные характеристики',
    performance: 'Рабочие характеристики',
    construction: 'Конструктивные характеристики',
} as const

export function EquipmentForm({
    onSubmit,
    onCancel,
    initialData,
}: EquipmentFormProps) {

    const [formData, setFormData] = useState(() => ({
        name: initialData?.name ?? '',
        type: initialData?.type ?? ('electric_motor' as EquipmentType),
        manufacturer: initialData?.manufacturer ?? '',
        model: initialData?.model ?? '',
        location: initialData?.location ?? '',
        status: initialData?.status ?? ('operational' as EquipmentStatus),
    }))

    const [attributeValues, setAttributeValues] = useState<
        Record<string, AttributeValue>
    >(() => {
        if (!initialData) {
            return {}
        }

        return Object.fromEntries(
            initialData.attributes.map((attribute) => [
                attribute.key,
                attribute.value,
            ]),
        )
    })


    const [errors, setErrors] = useState<
        Partial<Record<keyof typeof formData, string>>
    >({})

    const [attributeErrors, setAttributeErrors] =
        useState<AttributeErrors>({})

    const attributeDefinitions =
        equipmentAttributeDefinitions[formData.type]

    function updateField<K extends keyof typeof formData>(
        field: K,
        value: (typeof formData)[K],
    ) {
        setFormData((current) => ({
            ...current,
            [field]: value,
        }))

        setErrors((current) => ({
            ...current,
            [field]: undefined,
        }))

        if (field === 'type') {
            setAttributeValues({})
            setAttributeErrors({})
        }
    }

    function updateAttribute(
        key: string,
        value: AttributeValue,
    ) {
        setAttributeValues((current) => ({
            ...current,
            [key]: value,
        }))

        setAttributeErrors((current) => ({
            ...current,
            [key]: '',
        }))
    }

    function validateAttributes(): boolean {
        const nextErrors: AttributeErrors = {}

        for (const definition of attributeDefinitions) {
            const value = attributeValues[definition.key]

            if (definition.dataType === 'number') {
                const isEmpty = value === undefined || value === ''

                if (isEmpty) {
                    if (definition.required) {
                        nextErrors[definition.key] = 'Обязательное поле'
                    }

                    continue
                }

                const numericValue = Number(value)

                if (!Number.isFinite(numericValue)) {
                    nextErrors[definition.key] = 'Введите корректное число'
                    continue
                }

                if (
                    definition.min !== undefined &&
                    numericValue < definition.min
                ) {
                    nextErrors[definition.key] =
                        `Минимальное значение: ${definition.min}`
                }

                if (
                    definition.max !== undefined &&
                    numericValue > definition.max
                ) {
                    nextErrors[definition.key] =
                        `Максимальное значение: ${definition.max}`
                }

                continue
            }

            if (definition.dataType === 'text') {
                const textValue = String(value ?? '').trim()

                if (definition.required && !textValue) {
                    nextErrors[definition.key] = 'Обязательное поле'
                }

                continue
            }

            if (definition.dataType === 'enum') {
                const selectedValue = String(value ?? '')

                if (definition.required && !selectedValue) {
                    nextErrors[definition.key] = 'Выберите значение'
                    continue
                }

                if (
                    selectedValue &&
                    !definition.options.some(
                        (option) => option.value === selectedValue,
                    )
                ) {
                    nextErrors[definition.key] = 'Недопустимое значение'
                }
            }
        }

        setAttributeErrors(nextErrors)

        return Object.keys(nextErrors).length === 0
    }

    function buildAttributes(): EquipmentAttribute[] {
        return attributeDefinitions.flatMap(
            (definition): EquipmentAttribute[] => {
                const value = attributeValues[definition.key]

                if (definition.dataType === 'boolean') {
                    return [{
                        key: definition.key,
                        value: Boolean(value),
                    }]
                }

                if (value === undefined || value === '') {
                    return []
                }

                if (definition.dataType === 'number') {
                    return [{
                        key: definition.key,
                        value: Number(value),
                    }]
                }

                if (definition.dataType === 'text') {
                    const textValue = String(value).trim()

                    return textValue
                        ? [{ key: definition.key, value: textValue }]
                        : []
                }

                return [{
                    key: definition.key,
                    value: String(value),
                }]
            },
        )
    }

    function validateForm(): boolean {
        const nextErrors: typeof errors = {}

        if (!formData.name.trim()) {
            nextErrors.name = 'Введите название оборудования'
        }

        if (!formData.manufacturer.trim()) {
            nextErrors.manufacturer = 'Укажите производителя'
        }

        if (!formData.model.trim()) {
            nextErrors.model = 'Укажите модель'
        }

        if (!formData.location.trim()) {
            nextErrors.location = 'Укажите местоположение'
        }

        setErrors(nextErrors)

        const attributesAreValid = validateAttributes()

        return (
            Object.keys(nextErrors).length === 0 &&
            attributesAreValid
        )
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (!validateForm()) {
            return
        }

        onSubmit({
            ...formData,
            name: formData.name.trim(),
            manufacturer: formData.manufacturer.trim(),
            model: formData.model.trim(),
            location: formData.location.trim(),
            attributes: buildAttributes(),
        })
    }

    function renderAttributeField(
        definition: AttributeDefinition,
    ) {
        const value = attributeValues[definition.key]
        const error = attributeErrors[definition.key]

        const requiredMark = definition.required ? ' *' : ''

        if (definition.dataType === 'number') {
            return (
                <label className="form-field" key={definition.key}>
                    <span>
                        {definition.label}
                        {requiredMark}
                        {definition.unit && ` (${definition.unit})`}
                    </span>

                    <input
                        type="number"
                        value={value === undefined ? '' : String(value)}
                        min={definition.min}
                        max={definition.max}
                        step={definition.step ?? 'any'}
                        onChange={(event) =>
                            updateAttribute(definition.key, event.target.value)
                        }
                    />

                    {error && (
                        <small className="form-error">{error}</small>
                    )}
                </label>
            )
        }

        if (definition.dataType === 'text') {
            return (
                <label className="form-field" key={definition.key}>
                    <span>
                        {definition.label}
                        {requiredMark}
                    </span>

                    <input
                        type="text"
                        value={String(value ?? '')}
                        placeholder={definition.placeholder}
                        onChange={(event) =>
                            updateAttribute(definition.key, event.target.value)
                        }
                    />

                    {error && (
                        <small className="form-error">{error}</small>
                    )}
                </label>
            )
        }

        if (definition.dataType === 'enum') {
            return (
                <label className="form-field" key={definition.key}>
                    <span>
                        {definition.label}
                        {requiredMark}
                    </span>

                    <select
                        value={String(value ?? '')}
                        onChange={(event) =>
                            updateAttribute(definition.key, event.target.value)
                        }
                    >
                        <option value="">Выберите значение</option>

                        {definition.options.map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>

                    {error && (
                        <small className="form-error">{error}</small>
                    )}
                </label>
            )
        }

        if (definition.dataType === 'boolean') {
            return (
                <label className="form-field" key={definition.key}>
                    <span>{definition.label}</span>

                    <input
                        type="checkbox"
                        checked={Boolean(value ?? false)}
                        onChange={(event) =>
                            updateAttribute(definition.key, event.target.checked)
                        }
                    />

                </label>
            )
        }

        return null
    }

    function renderAttributeGroup(
        group: keyof typeof attributeGroupLabels,
    ) {
        const definitions = attributeDefinitions.filter(
            (definition) => definition.group === group,
        )

        if (definitions.length === 0) {
            return null
        }

        return (
            <div className="form-section" key={group}>
                <h3 className="form-section-title">
                    {attributeGroupLabels[group]}
                </h3>

                <div className="form-grid">
                    {definitions.map(renderAttributeField)}
                </div>
            </div>
        )
    }

    return (
        <form className="equipment-form" onSubmit={handleSubmit}>
            <div className="form-section">
                <h3 className="form-section-title">
                    Основные сведения
                </h3>

                <div className="form-grid">
                    <label className="form-field">
                        <span>Название оборудования *</span>

                        <input
                            value={formData.name}
                            onChange={(event) =>
                                updateField('name', event.target.value)
                            }
                            placeholder="Например, Электродвигатель M2"
                        />

                        {errors.name && (
                            <small className="form-error">{errors.name}</small>
                        )}
                    </label>

                    <label className="form-field">
                        <span>Тип оборудования *</span>

                        <select
                            value={formData.type}
                            disabled={Boolean(initialData)}
                            onChange={(event) =>
                                updateField(
                                    'type',
                                    event.target.value as EquipmentType,
                                )
                            }
                        >
                            {Object.entries(equipmentTypeLabels).map(
                                ([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ),
                            )}
                        </select>
                    </label>

                    <label className="form-field">
                        <span>Производитель *</span>

                        <input
                            value={formData.manufacturer}
                            onChange={(event) =>
                                updateField('manufacturer', event.target.value)
                            }
                            placeholder="Например, Siemens"
                        />

                        {errors.manufacturer && (
                            <small className="form-error">
                                {errors.manufacturer}
                            </small>
                        )}
                    </label>

                    <label className="form-field">
                        <span>Модель *</span>

                        <input
                            value={formData.model}
                            onChange={(event) =>
                                updateField('model', event.target.value)
                            }
                            placeholder="Например, 1LE1002"
                        />

                        {errors.model && (
                            <small className="form-error">{errors.model}</small>
                        )}
                    </label>

                    <label className="form-field">
                        <span>Местоположение *</span>

                        <input
                            value={formData.location}
                            onChange={(event) =>
                                updateField('location', event.target.value)
                            }
                            placeholder="Например, Цех №4"
                        />

                        {errors.location && (
                            <small className="form-error">
                                {errors.location}
                            </small>
                        )}
                    </label>

                    <label className="form-field">
                        <span>Начальный статус</span>

                        <select
                            value={formData.status}
                            onChange={(event) =>
                                updateField(
                                    'status',
                                    event.target.value as EquipmentStatus,
                                )
                            }
                        >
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
            </div>

            <div className="form-section">
                <h3 className="form-section-title">
                    Технические характеристики
                </h3>

                {renderAttributeGroup('nameplate')}
                {renderAttributeGroup('performance')}
                {renderAttributeGroup('construction')}
            </div>

            <p className="form-hint">
                * Обязательные поля
            </p>

            <div className="form-actions">
                <button
                    type="button"
                    className="secondary-button"
                    onClick={onCancel}
                >
                    Отмена
                </button>

                <button
                    type="submit"
                    className="primary-button"
                >
                    {initialData ? 'Сохранить изменения' : 'Зарегистрировать'}
                </button>
            </div>
        </form>
    )
}
