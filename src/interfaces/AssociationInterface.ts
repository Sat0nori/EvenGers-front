import { AddressInterface } from "./AddressInterface"

export interface AssociationInterface {
  id: number
  name: string
  foundingDate: string
  email: string
  phone: string
  description: string
  status: "ACTIVE" | "INACTIVE" | "BLOCKED"
  createdAt: string
  updatedAt: string
  addressId: number
}

export interface AssociationFormInputs extends Omit<AssociationInterface, "id" | "createdAt" | "updatedAt" | "status">, AddressInterface {}
