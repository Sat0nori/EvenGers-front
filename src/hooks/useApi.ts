import axios, { AxiosInstance } from "axios"
import { useAuthStore } from "src/store/authStore"

export function useApi() {
  const api: AxiosInstance = axios.create({ baseURL: import.meta.env.VITE_URL })

  const refreshTokenApi: AxiosInstance = axios.create({ baseURL: import.meta.env.VITE_URL })

  api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().tokens.access_token // récupérer acccess depuis zustand

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  })

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config
      //tester si response status == 401
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true
        try {
          const token = useAuthStore.getState().tokens.refresh_token
          const response = await refreshTokenApi.post("auth/refreshToken", {}, { headers: { Authorization: `Bearer ${token}` } })

          // restocké les tokens reçus
          useAuthStore.getState().addToken({ access_token: response.data.access_token, refresh_token: response.data.refresh_token })
          //rappel de la requete originale avec le nouveau access_token
          const accessToken = response.data.access_token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`
          return api(originalRequest)
        } catch (error) {
          //si erreur ça veut dire refreshToken expiré donc redirection login
          useAuthStore.persist.clearStorage()
          window.location.href = "/login"
          return Promise.reject(error)
        }
      }
      return Promise.reject(error)
    },
  )

  return api
}
