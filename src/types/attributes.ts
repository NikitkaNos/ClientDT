
export type AttributeDataType =
    | 'number'
    | 'text'
    | 'boolean'
    | 'enum'

export type AttributeGroup =
    | 'nameplate'
    | 'performance'
    | 'construction'

interface AttributeBase {
    key: string
    label: string
    description?: string
    group: AttributeGroup
    required: boolean
}

export interface NumberAttributeDefinition extends AttributeBase {
    dataType: 'number'
    unit?: string
    min?: number
    max?: number
    step?: number
}

export interface TextAttributeDefinition extends AttributeBase {
    dataType: 'text'
    placeholder?: string
}

export interface BooleanAttributeDefinition extends AttributeBase {
    dataType: 'boolean'
}

export interface EnumAttributeDefinition extends AttributeBase {
    dataType: 'enum'
    options: {
        value: string
        label: string
    }[]
}

export type AttributeDefinition =
    | NumberAttributeDefinition
    | TextAttributeDefinition
    | BooleanAttributeDefinition
    | EnumAttributeDefinition

export type AttributeValue = string | number | boolean

export interface EquipmentAttribute {
    key: string
    value: AttributeValue
}
