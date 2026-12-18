
import { useState } from 'react'
import { Outlet } from 'react-router-dom'

import { Header } from './Header'
import { Sidebar } from './Sidebar'

import { equipmentList as initialEquipmentList } from '../../data/dashboard'

import type { Equipment } from '../../types/equipment'
import type {
    AppShellContext,
    UpdateEquipmentData,
} from '../../types/app'
import type { NewEquipmentComponent } from '../../types/components'

function getNextId(ids: string[], prefix: string): string {
    const highestId = ids.reduce((maxId, id) => {
        const numericId = Number(id.replace(`${prefix}-`, ''))
        return Math.max(maxId, numericId || 0)
    }, 0)

    return `${prefix}-${String(highestId + 1).padStart(3, '0')}`
}

export function AppShell() {
    const [searchTerm, setSearchTerm] = useState('')

    const [equipmentList, setEquipmentList] =
        useState<Equipment[]>(initialEquipmentList)

    function addEquipment(
        newEquipment: Omit<
            Equipment,
            | 'id'
            | 'registeredAt'
            | 'lastUpdated'
            | 'digitalTwinId'
            | 'components'
        >,
    ) {
        setEquipmentList((currentEquipment) => {
            const nextId = getNextId(
                currentEquipment.map((item) => item.id),
                'EQ',
            )

            const registeredEquipment: Equipment = {
                ...newEquipment,
                id: nextId,
                components: [],
                registeredAt: new Date().toISOString().slice(0, 10),
                lastUpdated: 'Только что',
                digitalTwinId: null,
            }

            return [...currentEquipment, registeredEquipment]
        })
    }

    function updateEquipment(
        equipmentId: string,
        changes: UpdateEquipmentData,
    ) {
        setEquipmentList((currentEquipment) =>
            currentEquipment.map((equipment) =>
                equipment.id === equipmentId
                    ? {
                        ...equipment,
                        ...changes,
                        lastUpdated: 'Только что',
                    }
                    : equipment,
            ),
        )
    }

    function addComponent(
        equipmentId: string,
        component: NewEquipmentComponent,
    ) {
        setEquipmentList((currentEquipment) => {
            const allComponents = currentEquipment.flatMap(
                (equipment) => equipment.components,
            )

            const allInstallations = allComponents.flatMap(
                (item) => item.installationHistory,
            )

            const componentId = getNextId(
                allComponents.map((item) => item.id),
                'CMP',
            )

            const installationId = getNextId(
                allInstallations.map((item) => item.id),
                'INS',
            )

            const newComponent = {
                id: componentId,
                name: component.name,
                type: component.type,
                manufacturer: component.manufacturer,
                model: component.model,
                serialNumber: component.serialNumber,
                installationHistory: [
                    {
                        id: installationId,
                        installedAt: component.installedAt,
                        removedAt: null,
                        notes: component.notes,
                    },
                ],
            }

            return currentEquipment.map((equipment) =>
                equipment.id === equipmentId
                    ? {
                        ...equipment,
                        components: [
                            ...equipment.components,
                            newComponent,
                        ],
                        lastUpdated: 'Только что',
                    }
                    : equipment,
            )
        })
    }

    function removeComponent(
        equipmentId: string,
        componentId: string,
        removedAt: string,
    ) {
        setEquipmentList((currentEquipment) =>
            currentEquipment.map((equipment) => {
                if (equipment.id !== equipmentId) {
                    return equipment
                }

                return {
                    ...equipment,
                    components: equipment.components.map((component) => {
                        if (component.id !== componentId) {
                            return component
                        }

                        return {
                            ...component,
                            installationHistory:
                                component.installationHistory.map(
                                    (installation) =>
                                        installation.removedAt === null
                                            ? {
                                                ...installation,
                                                removedAt,
                                            }
                                            : installation,
                                ),
                        }
                    }),
                    lastUpdated: 'Только что',
                }
            }),
        )
    }

    return (
        <div className="app-shell">
            <Sidebar />

            <div className="main-area">
                <Header
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                />

                <main className="page-content">
                    <Outlet
                        context={{
                            searchTerm,
                            equipmentList,
                            addEquipment,
                            updateEquipment,
                            addComponent,
                            removeComponent,
                        } satisfies AppShellContext}
                    />
                </main>
            </div>
        </div>
    )
}
