
export interface ComponentInstallation {
    id: string
    installedAt: string
    removedAt: string | null
    notes?: string
}

export interface EquipmentComponent {
    id: string
    name: string
    type: string
    manufacturer: string
    model: string
    serialNumber: string
    installationHistory: ComponentInstallation[]
}

export type NewEquipmentComponent = Omit<
    EquipmentComponent,
    'id' | 'installationHistory'
> & {
    installedAt: string
    notes?: string
}
