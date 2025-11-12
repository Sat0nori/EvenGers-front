import { AbilityInterface } from "./AbilityInterface"
import { TypeInterface } from "./TypeInterface"

export interface PresetInterface {
  id: number
  name: string
  abilityIds: number[]
  createdAt: Date
  updatedAt: Date
  typeId: number
}

export interface PresetFormInputs extends Omit<PresetInterface, "id" | "createdAt" | "updatedAt"> {}

export interface PresetWithRelations extends PresetInterface {
  type: TypeInterface
  abilities: AbilityInterface[]
}
