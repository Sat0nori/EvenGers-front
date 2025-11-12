export interface NotificationInterface {
  id: number
  name: string
  description: string
  priority: "High" | "Medium" | "Low"
  type: "VOLUNTEERREQUEST" | "EVENTASSIGNMENT" | "EVENTUPDATE" | "EVENTDELETE"
  createdAt: Date
  updatedAt: Date
  userHasNotifications?: { 0: { isRead: boolean } }
}
