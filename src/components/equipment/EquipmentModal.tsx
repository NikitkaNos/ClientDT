
import type { ReactNode } from 'react'
import { X } from 'lucide-react'

interface EquipmentModalProps {
    onClose: () => void
    children: ReactNode
}

export function EquipmentModal({
    onClose,
    children,
}: EquipmentModalProps) {
    return (
        <div
            className="modal-backdrop"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose()
                }
            }}
        >
            <section
                className="equipment-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="equipment-modal-title"
            >
                <div className="modal-heading">
                    <div>
                        <span className="eyebrow">ASSET MANAGEMENT</span>
                        <h2 id="equipment-modal-title">Регистрация оборудования</h2>
                        <p>Заполните основные характеристики устройства.</p>
                    </div>

                    <button
                        type="button"
                        className="modal-close-button"
                        onClick={onClose}
                        aria-label="Закрыть окно"
                    >
                        <X size={20} />
                    </button>
                </div>

                {children}
            </section>
        </div>
    )
}
