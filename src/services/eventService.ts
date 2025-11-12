import { EventFiltersInterface, EventInterface, FormInterface } from "@interfaces/EventInterface"
import { useApi } from "@hooks/useApi"

const api = useApi()

export const eventService = {
  getEvents: async (filters?: EventFiltersInterface): Promise<EventInterface[]> => {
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
      const url = queryString ? `event?${queryString}` : `event`
      const { data } = await api.get(url)

      // Convertir les dates
      // data.map((item: EventInterface) => {
      //   item.startDate = new Date(item.startDate)
      //   item.endDate = new Date(item.endDate)
      // })

      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération des évènements")
    }
  },

  getEventById: async (id: number): Promise<EventInterface> => {
    try {
      const { data } = await api.get(`event/${id}`)
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération de l'évènement")
    }
  },

  getEventsByOrg: async (userId: number): Promise<EventInterface[]> => {
    try {
      const { data } = await api.get(`event?organizer=${userId}`)
      // data.map((item: any) => {
      //   item.startDate = new Date(item.startDate)
      //   item.endDate = new Date(item.endDate)
      // })
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération des évènements")
    }
  },

  getEventsByRegistered: async (userId: number): Promise<EventInterface[]> => {
    try {
      const { data } = await api.get(`event/registered?user=${userId}`)
      // data.map((item: any) => {
      //   item.startDate = new Date(item.startDate)
      //   item.endDate = new Date(item.endDate)
      // })
      return data
    } catch (error) {
      throw new Error("Erreur lors de la récupération des évènements")
    }
  },

  addEvent: async (form: FormInterface): Promise<number> => {
    try {
      // form.startDate = new Date(form.startDate)
      // form.endDate = new Date(form.endDate)
      form.peopleExpected = Number(form.peopleExpected)
      form.organizer = Number(form.organizer)
      form.typeId = Number(form.typeId)
      form.eventPicture = "123"
      const { preset, ...formValidated } = form
      const { data } = await api.post(`event/create`, formValidated)
      return data.id // Bien renvoyer id de l'event créé !!!
    } catch (error) {
      throw new Error("Erreur lors de la création de l'évènement")
    }
  },

  editEvent: async (id: number, form: FormInterface): Promise<number> => {
    try {
      const formUpdate = { id, ...form }
      await api.patch(`event`, formUpdate)
      return id // Bien renvoyer id de l'event modifié !!!
    } catch (error) {
      throw new Error("Erreur lors de la modification de l'évènement")
    }
  },
}
