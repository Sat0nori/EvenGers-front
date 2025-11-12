import { GeoCoordinates } from "@hooks/useGeoApi"
import { AddressInterface } from "./AddressInterface"
import { TypeInterface } from "./TypeInterface"
import { Dispatch, RefObject, SetStateAction } from "react"

export interface EventInterface {
  id: number
  name: string
  startDate: string
  endDate: string
  description: string
  peopleExpected: number
  eventPicture?: string
  published: boolean
  createdAt: Date
  updatedAt: Date
  addressId: number
  typeId: number
  type: TypeInterface
  address: AddressInterface
  userHasEvents?: { 0: { user: { profile: { firstname: string; lastname: string } }; userId: number | undefined } }
}

export interface FormInterface {
  name: string
  startDate: string
  endDate: string
  description: string
  peopleExpected: number
  eventPicture: string
  city: string
  zipCode: string
  country: string
  address: string
  typeId: number
  organizer?: number | undefined
  preset: string
}

export interface EventFiltersInterface {
  type?: number
  organizer?: string
  locationCoordinates?: GeoCoordinates | null
  location?: string
  radius?: number
  startDate?: string
  endDate?: string
  status?: string[]
  orderBy?: string
}

export interface EventFilterOverlayInterface {
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
  buttonRef: RefObject<HTMLButtonElement | null>
  onValidate?: (filters: EventFiltersInterface) => void
  filters?: EventFiltersInterface
}
