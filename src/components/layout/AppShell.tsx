
import { useState } from 'react'
import { Outlet } from 'react-router-dom'

import { Header } from './Header'
import { Sidebar } from './Sidebar'

import { equipmentList as initialEquipmentList } from '../../data/dashboard'

import type { Equipment } from '../../types/equipment'
import type { AppShellContext } from '../../types/app'

export function AppShell() {
    const [searchTerm, setSearchTerm] = useState('')

    const [equipmentList, setEquipmentList] =
        useState<Equipment[]>(initialEquipmentList)

    function addEquipment(
        newEquipment: Omit<
            Equipment,
            'id' | 'registeredAt' | 'lastUpdated' | 'digitalTwinId'
        >,
    ) {
        setEquipmentList((currentEquipment) => {
            const highestId = currentEquipment.reduce(
                (maxId, equipment) => {
                    const numericId = Number(
                        equipment.id.replace('EQ-', ''),
                    )

                    return Math.max(maxId, numericId || 0)
                },
                0,
            )

            const nextId = `EQ-${String(highestId + 1).padStart(3, '0')}`

            const registeredEquipment: Equipment = {
                ...newEquipment,
                id: nextId,
                registeredAt: new Date().toISOString().slice(0, 10),
                lastUpdated: 'Только что',
                digitalTwinId: null,
            }

            return [...currentEquipment, registeredEquipment]
        })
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
                        } satisfies AppShellContext}
                    />
                </main>
            </div>
        </div>
    )
}
