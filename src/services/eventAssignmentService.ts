import { useApi } from "@hooks/useApi"
import { AbilityInterface } from "@interfaces/AbilityInterface"
import { ProfileEventTaskInterface } from "@interfaces/ProfileEventTaskInterface"

const api = useApi()

export const eventAssignmentService = {
  createEventAssignmentAndPublish: async (
    eventId: number,
    abilityIds: number[],
    assignments: { userId: number; abilityId: number; availabilityId: number }[],
  ): Promise<void> => {
    try {
      await api.post(`/event/${eventId}/assignment/publish`, { abilityIds, assignments })
    } catch (error) {
      throw new Error("Erreur lors de la création de l'évènement ")
    }
  },

  createEventAssignmentAndSave: async (
    eventId: number,
    abilityIds: number[],
    assignments: { userId: number; abilityId: number; availabilityId: number }[],
  ): Promise<void> => {
    try {
      await api.post(`/event/${eventId}/assignment/save`, { abilityIds, assignments })
    } catch (error) {
      throw new Error("Erreur lors de la création de l'évènement")
    }
  },

  getEventAssignmentById: async (
    eventId: number,
  ): Promise<{
    abilities: AbilityInterface[]
    assignments: { ability_id: number; users: ProfileEventTaskInterface[] }[]
  }> => {
    try {
      const response = await api.get(`/event/${eventId}/assignment`)
      return response.data
    } catch (error) {
      throw new Error("Erreur lors de la récupération des évènements")
    }
  },

  updateEventAssignmentAndPublish: async (
    eventId: number,
    abilityIds: number[],
    assignments: { userId: number; abilityId: number; availabilityId: number }[],
  ): Promise<void> => {
    try {
      await api.patch(`/event/${eventId}/assignment/publish`, { abilityIds, assignments })
    } catch (error) {
      throw new Error("Erreur lors de la modification de l'évènement")
    }
  },

  updateEventAssignmentAndSave: async (
    eventId: number,
    abilityIds: number[],
    assignments: { userId: number; abilityId: number; availabilityId: number }[],
  ): Promise<void> => {
    try {
      await api.patch(`/event/${eventId}/assignment/save`, { abilityIds, assignments })
    } catch (error) {
      throw new Error("Erreur lors de la modification de l'évènement")
    }
  },
}
