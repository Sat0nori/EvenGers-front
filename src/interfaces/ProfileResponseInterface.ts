import { AbilityInterface } from "./AbilityInterface"
import { AddressInterface } from "./AddressInterface"
import { AssociationInterface } from "./AssociationInterface"
import { ProfileInterface } from "./ProfileInterface"
import { RoleInterface } from "./RoleInterface"
import { UserInterface } from "./UserInterface"

interface AbilityWithScoreInterface {
  averageScore: number
  ability: AbilityInterface
}

export interface ProfileResponseInterface {
  user: UserInterface
  profile: ProfileInterface
  globalScore: number
  role: RoleInterface
  address: AddressInterface
  abilities: AbilityWithScoreInterface[]
  associations: {
    association: Pick<AssociationInterface, "id" | "name">
  }[]
}
