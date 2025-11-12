import { useApi } from "@hooks/useApi"
import { NotificationInterface } from "@interfaces/NotificationInterface"

const api = useApi()

export const notificationService = {
  getNotifsByUser: async (userId: number): Promise<NotificationInterface[]> => {
    try {
      const { data } = await api.get(`notification/${userId}`)
      return data
    } catch (error) {
      throw new Error("Error lors de la récupération des notifications")
    }
  },

  changeStatus: async (id: number): Promise<void> => {
    try {
      await api.patch(`notification/${id}`)
    } catch (error) {
      throw new Error("Erreur lors de la modification de la notification")
    }
  },

  deleteNotif: async (id: number, userId: number): Promise<void> => {
    try {
      await api.delete(`notification`, { data: { id, userId } })
    } catch (error) {
      throw new Error("Erreur lors de la suppression d'une notifcation")
    }
  },

  //TO DO ticket event notification

  sendNotif: async (textNotif: string): Promise<string> => {
    try {
      // const {notif} = await axios.post(`${baseURL}/:id/event/send-notification`, {textNotif})
      const notif = `Notification sent: ${textNotif}`
      return notif
    } catch (error) {
      throw new Error("Erreur lors de l'envoi de la notification")
    }
  },
}
