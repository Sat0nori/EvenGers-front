export interface RoleInterface {
  id: number
  name: string
  level: number
  createdAt: Date
  updatedAt: Date
}
export interface RoleFormInputs extends Pick<RoleInterface, "name" | "level"> {}
