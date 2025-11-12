import { useApi } from "@hooks/useApi"
import { ProfileEventTaskInterface } from "@interfaces/ProfileEventTaskInterface"
import { MemberFiltersInterface, ProfileByIdInterface, ProfileInputs, ProfileInterface, UpdateProfilePayload } from "@interfaces/ProfileInterface"
import { ProfileResponseInterface } from "@interfaces/ProfileResponseInterface"
import { UserPayload } from "@interfaces/UserInterface"

const api = useApi()

export const profileService = {
  getProfileByUserId: async (id: number): Promise<ProfileResponseInterface> => {
    try {
      const { data } = await api.get(`profile/${id}`)
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récuperation du profil")
    }
  },

  getOrganizer: async (): Promise<ProfileInterface[]> => {
    try {
      const { data } = await api.get(`/profile?role=4`)
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération des organisateurs")
    }
  },

  getAvailableUsersByEventIdAndAbilityId: async (eventId: number, abilityId?: number): Promise<ProfileEventTaskInterface[]> => {
    try {
      const { data } = await api.get(`/profile/available?eventId=${eventId}&abilityId=${abilityId}`)
      return data.users
    } catch (error) {
      throw new Error("Erreur lors de la récupération des utilisateurs")
    }
  },

  getProfiles: async (filters?: MemberFiltersInterface): Promise<ProfileInterface[]> => {
    try {
      const params = new URLSearchParams()
      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value && !(Array.isArray(value) && value.length === 0)) {
            if (Array.isArray(value)) {
              // Pour les tableaux (ex: status), ajouter chaque valeur avec le même nom
              value.forEach((val) => params.append(key, val))
            } else {
              params.append(key, value.toString())
            }
          }
        })
      }
      const queryString = params.toString()
      const url = queryString ? `profile?${queryString}` : `profile`
      const { data } = await api.get(url)
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récuperation des profils")
    }
  },

  getProfileById: async (id: number): Promise<ProfileByIdInterface> => {
    try {
      const { data } = await api.get(`profile/${id}`)
      return data
    } catch (error) {
      throw new Error("Erreur lors de la recupération du profil")
    }
  },

  getProfileByPayload: async (): Promise<UserPayload> => {
    try {
      const { data } = await api.get(`profile/payload`)
      if (data) return data
      throw new Error("Erreur lors de la récupération des données")
    } catch (error) {
      throw new Error("Erreur lors de la recupération du profil")
    }
  },

  createProfile: async (body: ProfileInputs): Promise<void> => {
    try {
      await api.post("/profile", body)
    } catch (error) {
      throw new Error("Erreur lors de la creation du profil")
    }
  },

  updateProfile: async (id: number, data: UpdateProfilePayload): Promise<void> => {
    try {
      await api.put(`/profile/${id}`, data)
    } catch (error) {
      throw new Error("Erreur lors de la mise à jour du profil")
    }
  },
}
