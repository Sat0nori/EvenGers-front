import { Dispatch, RefObject, SetStateAction } from "react"

export interface CalendarComponentInterface {
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
  buttonRef: RefObject<HTMLButtonElement | null>
}

export type AvailabilityInterface = {
  id: number
  startDate: Date
  endDate: Date
  associationId: number
}

export type CalendarDateInput = Omit<AvailabilityInterface, "id">
