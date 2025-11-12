import { useApi } from "@hooks/useApi"
import { useAuthStore } from "src/store/authStore"
import { useUserStore } from "src/store/userStore"
import { profileService } from "./profileService"
import { LoginInterface } from "@interfaces/LoginInterface"

const api = useApi()

export const authService = {
  login: async (data: LoginInterface): Promise<void> => {
    try {
      //Tokens
      const response = await api.post("auth/login", data)
      useAuthStore.getState().addToken(response.data)

      //Profile
      const userPayload = await profileService.getProfileByPayload()
      if (userPayload) useUserStore.getState().setUser(userPayload)
    } catch (error) {
      throw new Error("Erreur lors de la connexion")
    }
  },

  register: async (data: LoginInterface): Promise<void> => {
    try {
      await api.post("auth/register", data)
    } catch (error) {
      throw new Error("Erreur lors de l'inscription")
    }
  },
}
