export interface TypeInterface {
  id: number
  name: string
  createdAt: Date
  updatedAt: Date
}

export interface TypeFormInputs extends Pick<TypeInterface, "name"> {}
