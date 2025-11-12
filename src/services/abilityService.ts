import { useApi } from "@hooks/useApi"
import { AbilityFormInputs, AbilityInterface } from "@interfaces/AbilityInterface"

const api = useApi()

export const abilityService = {
  getAbilities: async (): Promise<AbilityInterface[]> => {
    try {
      const { data } = await api.get("ability")
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération des tâches")
    }
  },

  getAbilityById: async (id: number): Promise<AbilityInterface> => {
    try {
      const { data } = await api.get(`ability/${id}`)
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération de la tâche")
    }
  },

  getAbilitiesByPresetId: async (presetId: number): Promise<AbilityInterface[]> => {
    try {
      const response = await api.get(`ability/byPreset?presetId=${presetId}`)
      return response.data
    } catch (error) {
      throw new Error("Erreur lors de la récupération de la tâche")
    }
  },

  createAbility: async (data: AbilityFormInputs): Promise<void> => {
    try {
      await api.post("ability", data)
    } catch (error) {
      throw new Error("Erreur lors de la création de la tâche")
    }
  },

  updateAbility: async (id: number, updatedAbility: AbilityFormInputs): Promise<void> => {
    try {
      await api.patch(`ability/${id}`, updatedAbility)
    } catch (error) {
      throw new Error("Erreur lors de la mise à jour de la tâche")
    }
  },
}
