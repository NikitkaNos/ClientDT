
import { useState, type FormEvent } from 'react'
import type {
    EquipmentStatus,
    EquipmentType,
} from '../../types/equipment'
import {
    equipmentStatusLabels,
    equipmentTypeLabels,
} from '../../constants/equipment'

export type EquipmentFormData = {
    name: string
    type: EquipmentType
    manufacturer: string
    model: string
    location: string
    status: EquipmentStatus
}

interface EquipmentFormProps {
    onSubmit: (data: EquipmentFormData) => void
    onCancel: () => void
}

export function EquipmentForm({
    onSubmit,
    onCancel,
}: EquipmentFormProps) {
    const [formData, setFormData] = useState<EquipmentFormData>({
        name: '',
        type: 'electric_motor',
        manufacturer: '',
        model: '',
        location: '',
        status: 'operational',
    })

    const [errors, setErrors] = useState<
        Partial<Record<keyof EquipmentFormData, string>>
    >({})

    function updateField<K extends keyof EquipmentFormData>(
        field: K,
        value: EquipmentFormData[K],
    ) {
        setFormData((current) => ({
            ...current,
            [field]: value,
        }))

        setErrors((current) => ({
            ...current,
            [field]: undefined,
        }))
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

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

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors)
            return
        }

        onSubmit({
            ...formData,
            name: formData.name.trim(),
            manufacturer: formData.manufacturer.trim(),
            model: formData.model.trim(),
            location: formData.location.trim(),
        })
    }

    return (
        <form className="equipment-form" onSubmit={handleSubmit}>
            <div className="form-grid">
                <label className="form-field">
                    <span>Название оборудования *</span>
                    <input
                        value={formData.name}
                        onChange={(event) => updateField('name', event.target.value)}
                        placeholder="Например, Электродвигатель M2"
                    />
                    {errors.name && <small className="form-error">{errors.name}</small>}
                </label>

                <label className="form-field">
                    <span>Тип оборудования *</span>
                    <select
                        value={formData.type}
                        onChange={(event) =>
                            updateField('type', event.target.value as EquipmentType)
                        }
                    >
                        {Object.entries(equipmentTypeLabels).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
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
                        <small className="form-error">{errors.manufacturer}</small>
                    )}
                </label>

                <label className="form-field">
                    <span>Модель *</span>
                    <input
                        value={formData.model}
                        onChange={(event) => updateField('model', event.target.value)}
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
                        onChange={(event) => updateField('location', event.target.value)}
                        placeholder="Например, Цех №4"
                    />
                    {errors.location && (
                        <small className="form-error">{errors.location}</small>
                    )}
                </label>

                <label className="form-field">
                    <span>Начальный статус</span>
                    <select
                        value={formData.status}
                        onChange={(event) =>
                            updateField('status', event.target.value as EquipmentStatus)
                        }
                    >
                        {Object.entries(equipmentStatusLabels).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
                    </select>
                </label>
            </div>

            <p className="form-hint">* Обязательные поля</p>

            <div className="form-actions">
                <button type="button" className="secondary-button" onClick={onCancel}>
                    Отмена
                </button>
                <button type="submit" className="primary-button">
                    Зарегистрировать
                </button>
            </div>
        </form>
    )
}
