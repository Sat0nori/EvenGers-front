import { AssociationFormInputs, AssociationInterface } from "@interfaces/AssociationInterface"
import { associationData } from "@data/associationData"
import { useApi } from "@hooks/useApi"

const api = useApi()

export const associationService = {
  getAssociations: async (): Promise<AssociationInterface[]> => {
    try {
      const result = await api.get("association")
      return result.data
    } catch (error) {
      throw new Error("Erreur lors de la récupération des associations")
    }
  },

  // TO DO association edit
  getAssociationById: async (id: number): Promise<AssociationInterface> => {
    try {
      const association = associationData.find((association) => association.id === id)
      if (!association) {
        throw new Error(`Association with id ${id} not found`)
      }
      return association
    } catch (error) {
      throw new Error("Erreur lors de la récupération d'une association")
    }
  },

  createAssociation: async (data: AssociationFormInputs): Promise<void> => {
    try {
      await api.post("association", data)
    } catch (error) {
      throw new Error("Erreur lors de la création de l'association")
    }
  },

  // TO DO association Edit
  updateAssociation: async (id: number, updatedAssociation: AssociationFormInputs): Promise<void> => {
    try {
      const index = associationData.findIndex((assoc) => assoc.id === id)
      if (index === -1) {
        throw new Error(`Association with id ${id} not found`)
      }
      // On reconstruit l'objet en gardant les propriétés existantes et en appliquant les mises à jour
      // associationData[index] = {
      //   ...associationData[index], // garde id, createdAt, status
      //   ...updatedData, // met à jour autres champs
      //   updatedAt: new Date().toISOString(),
      // }
      // return await axios.put(`/api/associations/${id}`, updatedData)
    } catch (error) {
      throw new Error("Erreur lors de la mise à jour de l'association")
    }
  },
}
