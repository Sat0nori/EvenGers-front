import { useApi } from "@hooks/useApi"
import { TypeFormInputs, TypeInterface } from "@interfaces/TypeInterface"

const api = useApi()

export const typeService = {
  getTypes: async (): Promise<TypeInterface[]> => {
    try {
      const { data } = await api.get("type")
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération des types")
    }
  },

  getTypeById: async (id: number): Promise<TypeInterface> => {
    try {
      const { data } = await api.get(`type/${id}`)
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération du type")
    }
  },

  createType: async (data: TypeFormInputs): Promise<void> => {
    try {
      await api.post("type", data)
    } catch (error) {
      throw new Error("Erreur lors de la création du type")
    }
  },

  updateType: async (id: number, updatedType: TypeFormInputs): Promise<void> => {
    try {
      await api.patch(`type/${id}`, updatedType)
    } catch (error) {
      throw new Error("Erreur lors de la mise à jour du type")
    }
  },
}
