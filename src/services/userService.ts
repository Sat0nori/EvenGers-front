import { userData } from "@data/userData"
import { useApi } from "@hooks/useApi"
import { UserInterface } from "@interfaces/UserInterface"

const api = useApi()

// TO DO

export const userService = {
  createNewPassword: async (id: number, password: string): Promise<UserInterface | undefined> => {
    try {
      const response = userData.find((user) => (user.id = id))
      if (response) {
        response.password = password
      }
      console.log(response)
      return response
    } catch (error) {
      console.error(error)
    }
  },

  sendEmailFogottenPassword: async (id: number): Promise<string | undefined> => {
    const response = userData.find((user) => (user.id = id))
    return response?.email
  },
}
