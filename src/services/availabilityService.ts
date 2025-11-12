import { useApi } from "@hooks/useApi"
import { AvailabilityInterface, CalendarDateInput } from "@interfaces/AvailabilityInterface"

const api = useApi()

export const availabilityService = {
  createAvailability: async (data: CalendarDateInput): Promise<AvailabilityInterface> => {
    try {
      return api.post("availability", data).then((res) => res.data)
    } catch (error) {
      throw new Error("Erreur lors de l'ajout de la disponibilité")
    }
  },

  removeAvailability: async (id: number): Promise<void> => {
    try {
      await api.delete(`availability/${id}`)
    } catch (error) {
      throw new Error("Erreur lors de la suppression de la disponibilité")
    }
  },
}
