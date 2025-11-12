import { RoleFormInputs, RoleInterface } from "@interfaces/RoleInterface"
import { useApi } from "@hooks/useApi"

const api = useApi()

export const roleService = {
  getRoles: async (): Promise<RoleInterface[]> => {
    try {
      const { data } = await api.get("role")
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération des rôles")
    }
  },

  getRoleById: async (id: number): Promise<RoleInterface> => {
    try {
      const { data } = await api.get(`role/${id}`)
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération du rôle")
    }
  },

  createRole: async (data: RoleFormInputs): Promise<void> => {
    try {
      await api.post("role", data)
    } catch (error) {
      throw new Error("Erreur lors de la création du rôle")
    }
  },

  updateRole: async (id: number, updatedRole: RoleFormInputs): Promise<void> => {
    try {
      await api.patch(`role/${id}`, updatedRole)
    } catch (error) {
      throw new Error("Erreur lors de la mise à jour du rôle")
    }
  },
}
