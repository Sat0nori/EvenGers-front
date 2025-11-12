export interface AbilityInterface {
  id: number
  name: string
  createdAt: string
  updatedAt: string
}

export interface AbilityFormInputs extends Pick<AbilityInterface, "name"> {}
