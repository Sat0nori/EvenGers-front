import { GeoCoordinates } from "@hooks/useGeoApi"
import { AddressInterface } from "./AddressInterface"
import { RoleInterface } from "./RoleInterface"
import { UserInterface } from "./UserInterface"
import { Dispatch, RefObject, SetStateAction } from "react"
import { AssociationInterface } from "./AssociationInterface"

export interface ProfileInterface {
  id: number
  firstname: string
  lastname: string
  birthdate: string
  phone: string
  profilePicture: FileList
  createdAt: Date
  updatedAt: Date
  addressId: number
  userId: number
  user: { role: RoleInterface }
}

export interface UpdateProfilePayload {
  firstname?: string
  lastname?: string
  birthdate?: string
  phone?: string
  email?: string
  profilePicture?: string
  associations?: number[]
  address?: {
    location?: string
    city?: string
    zipCode?: string
    country?: string
  }
}

export interface ProfileInputs
  extends Pick<ProfileInterface, "firstname" | "lastname" | "birthdate" | "phone">,
    Pick<UserInterface, "email">,
    Omit<AddressInterface, "createdAt" | "updatedAt"> {
  associations: number[]
}

export interface MemberFiltersInterface {
  orderBy?: string
  locationCoordinates?: GeoCoordinates | null
  location?: string
  radius?: number
  role?: number
}

export interface ProfileWithScore extends ProfileInterface {
  averageScore?: number
}
export interface MemberFilterOverlayInterface {
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
  buttonRef: RefObject<HTMLButtonElement | null>
  onValidate?: (filters: MemberFiltersInterface) => void
  filters?: MemberFiltersInterface
}

export interface ProfileByIdInterface {
  profile: ProfileInterface
  associations: AssociationInterface[]
  user: Omit<UserInterface, "password">
  address: AddressInterface
}
