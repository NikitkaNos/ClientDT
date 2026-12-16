
import { useState, type FormEvent } from 'react'
import type { NewEquipmentComponent } from '../../types/components'

interface ComponentFormProps {
    onSubmit: (component: NewEquipmentComponent) => void
    onCancel: () => void
}

export function ComponentForm({
    onSubmit,
    onCancel,
}: ComponentFormProps) {
    const [name, setName] = useState('')
    const [type, setType] = useState('')
    const [manufacturer, setManufacturer] = useState('')
    const [model, setModel] = useState('')
    const [serialNumber, setSerialNumber] = useState('')
    const [installedAt, setInstalledAt] = useState(
        new Date().toISOString().slice(0, 10),
    )
    const [notes, setNotes] = useState('')
    const [error, setError] = useState('')

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (!name.trim() || !type.trim() || !installedAt) {
            setError('Заполните название, тип и дату установки.')
            return
        }

        onSubmit({
            name: name.trim(),
            type: type.trim(),
            manufacturer: manufacturer.trim(),
            model: model.trim(),
            serialNumber: serialNumber.trim(),
            installedAt,
            notes: notes.trim() || undefined,
        })
    }

    return (
        <form className="component-form" onSubmit={handleSubmit}>
            <div className="component-form-grid">
                <label className="component-form-field">
                    <span>Название компонента *</span>
                    <input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Например, Подшипник 6205"
                    />
                </label>

                <label className="component-form-field">
                    <span>Тип компонента *</span>
                    <input
                        value={type}
                        onChange={(event) => setType(event.target.value)}
                        placeholder="Например, Подшипник"
                    />
                </label>

                <label className="component-form-field">
                    <span>Производитель</span>
                    <input
                        value={manufacturer}
                        onChange={(event) =>
                            setManufacturer(event.target.value)
                        }
                        placeholder="SKF"
                    />
                </label>

                <label className="component-form-field">
                    <span>Модель</span>
                    <input
                        value={model}
                        onChange={(event) => setModel(event.target.value)}
                        placeholder="6205-2Z"
                    />
                </label>

                <label className="component-form-field">
                    <span>Серийный номер</span>
                    <input
                        value={serialNumber}
                        onChange={(event) =>
                            setSerialNumber(event.target.value)
                        }
                        placeholder="Серийный номер"
                    />
                </label>

                <label className="component-form-field">
                    <span>Дата установки *</span>
                    <input
                        type="date"
                        value={installedAt}
                        onChange={(event) =>
                            setInstalledAt(event.target.value)
                        }
                    />
                </label>

                <label className="component-form-field component-form-notes">
                    <span>Примечание</span>
                    <textarea
                        value={notes}
                        onChange={(event) => setNotes(event.target.value)}
                        placeholder="Дополнительная информация"
                        rows={3}
                    />
                </label>
            </div>

            {error && <p className="component-form-error">{error}</p>}

            <div className="component-form-actions">
                <button
                    type="button"
                    className="secondary-button"
                    onClick={onCancel}
                >
                    Отмена
                </button>

                <button type="submit" className="primary-button">
                    Добавить компонент
                </button>
            </div>
        </form>
    )
}
