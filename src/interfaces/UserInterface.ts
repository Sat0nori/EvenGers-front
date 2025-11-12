import { AbilityInterface } from "./AbilityInterface"
import { AddressInterface } from "./AddressInterface"
import { AssociationInterface } from "./AssociationInterface"
import { ProfileInterface } from "./ProfileInterface"
import { RoleInterface } from "./RoleInterface"

export interface UserInterface {
  id: number
  email: string
  password: string
  status: "VALIDATED" | "PENDING" | "BLOCKED"
  createdAt: Date
  updatedAt: Date
  roleId: number
}

export interface UserPayload {
  user: UserInterface
  profile: ProfileInterface
  role: RoleInterface
  address: AddressInterface
  abilities: AbilityInterface[]
  associations: AssociationInterface[]
}
