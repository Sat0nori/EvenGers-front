import { create } from "zustand"
import { persist } from "zustand/middleware"
interface DateInterface {
  startDate: Date
  endDate: Date
  associationId: number
  id: number
}
interface StoreState {
  availability: DateInterface[]
  addDateCalendar: (date: DateInterface) => void
  removeDateCalendar: (date: DateInterface) => void
}

export const useCalendarStore = create<StoreState>()(
  persist(
    (set) => ({
      availability: [],

      addDateCalendar: (date) => {
        set((state) => ({
          availability: [...state.availability, date],
        }))
      },

      removeDateCalendar: (date) => {
        set((state) => ({
          availability: state.availability.filter((p) => p.id !== date.id),
        }))
      },
    }),
    {
      name: "Availability",
      partialize: (state) => ({ availability: state.availability }),
    },
  ),
)
