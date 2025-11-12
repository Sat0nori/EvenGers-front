import { useApi } from "@hooks/useApi"
import { PresetFormInputs, PresetInterface, PresetWithRelations } from "@interfaces/PresetInterface"

const api = useApi()

export const presetService = {
  getAllPresets: async (): Promise<PresetInterface[]> => {
    try {
      const { data } = await api.get("preset")
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération de la liste des presets")
    }
  },

  getPresetById: async (id: number): Promise<PresetWithRelations> => {
    try {
      const { data } = await api.get(`preset/${id}`)
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération du preset")
    }
  },

  getPresetByType: async (type: number): Promise<PresetInterface[]> => {
    try {
      const { data } = await api.get(`/preset/type/${type}`)
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération du preset")
    }
  },

  createPreset: async (data: PresetFormInputs): Promise<void> => {
    try {
      await api.post("preset", data)
    } catch (error) {
      throw new Error("Erreur lors de la création du preset")
    }
  },

  updatePreset: async (id: number, updatedPreset: PresetFormInputs): Promise<void> => {
    try {
      await api.patch(`preset/${id}`, updatedPreset)
    } catch (error) {
      throw new Error("Erreur lors de la mise à jour du preset")
    }
  },
}
