import { typeService } from "@services/typeService"
import { useQuery } from "@tanstack/react-query"
import Button from "./Button"
import { useClickOutside } from "@hooks/useClickOutside"
import { GeoCoordinates } from "@hooks/useGeoApi"
import { SearchLocationFilterComponent } from "./SearchLocationFilterComponent"
import { profileService } from "@services/profileService"
import { useForm } from "react-hook-form"
import { EventFilterOverlayInterface, EventFiltersInterface } from "@interfaces/EventInterface"
import { useRef, useState } from "react"

const EventFilterOverlayComponent = ({ open, setOpen, buttonRef, onValidate, filters }: EventFilterOverlayInterface) => {
  const filterRef = useRef<HTMLDivElement | null>(null)
  useClickOutside(filterRef, () => setOpen(false), buttonRef)

  const [locationCoordinates, setLocationCoordinates] = useState<GeoCoordinates | null>(null) // lieu sélectionné à récupérer coté back dans le filtre (objet)
  const [location, setLocation] = useState<string>("")
  const [radius, setRadius] = useState(5)
  const [errorSearchLocation, setErrorSearchLocation] = useState("")

  const queryType = useQuery({
    queryKey: ["EventType"],
    queryFn: async () => await typeService.getTypes(),
  })

  const queryOrganizer = useQuery({
    queryKey: ["Organizer"],
    queryFn: async () => await profileService.getOrganizer(),
  })

  const { register, handleSubmit, watch, setValue } = useForm<EventFiltersInterface>({
    values: {
      type: filters?.type,
      organizer: filters?.organizer,
      orderBy: filters?.orderBy,
      startDate: filters?.startDate,
      endDate: filters?.endDate,
      status: filters?.status,
      location: filters?.location,
      locationCoordinates: filters?.locationCoordinates,
      radius: filters?.radius
    },
  })
  const orderBy = watch("orderBy")

  const handleEventFilter = (data: EventFiltersInterface) => {
    if (location.trim() !== "" && !locationCoordinates) {
      setErrorSearchLocation("Veuillez sélectionner une adresse valide dans la liste.")
      return
    }
    setErrorSearchLocation("")
    if (onValidate) {
      onValidate(data)
    }
    setOpen(false)
  }

  return (
    <div
      ref={filterRef}
      className={`${open ? "" : "hidden"} absolute top-50 right-0 z-50 mb-[70px] flex w-full flex-col items-center border border-gray-800 bg-gray-200 shadow-lg`}
    >
      <form onSubmit={handleSubmit(handleEventFilter)} className="flex w-[90%] flex-col gap-4">
        <h1 className="mt-2 w-full text-center text-2xl font-bold">Filtre évènements</h1>
        <div className="flex w-full flex-col gap-4">
          <select {...register("type")} className="block w-full rounded-md border border-gray-600 p-1 focus:ring-blue-500">
            <option value="" hidden>
              Sélectionnez un type d'évènement
            </option>
            {queryType.data &&
              queryType.data.map((item, index) => (
                <option key={index} value={`${item.id}`}>
                  {item.name}
                </option>
              ))}
          </select>
          <select {...register("organizer")} className="block w-full rounded-md border border-gray-600 p-1 focus:ring-blue-500">
            <option value="" hidden>
              Sélectionnez un organisateur
            </option>
            {queryOrganizer.data &&
              queryOrganizer.data.map((organizer, index) => (
                <option key={index} value={organizer.id}>
                  {organizer.firstname} {organizer.lastname}
                </option>
              ))}
          </select>
          <SearchLocationFilterComponent
            location={location}
            setLocation={(value) => {
              setLocation(value)
              setValue("location", value)
            }}
            radius={radius}
            setRadius={(value) => {
              setRadius(value)
              setValue("radius", value)
            }}
            setLocationCoordinates={(value) => {
              setLocationCoordinates(value)
              setValue("locationCoordinates", value)
            }}
          />
          {errorSearchLocation && <p className="mt-1 text-sm text-red-600">{errorSearchLocation}</p>}
        </div>
        <div className="flex flex-col items-start gap-4 text-left">
          <div className="flex flex-col">
            <p>Noms par Ordre Alphabétique</p>
            <div className="flex">
              <label
                htmlFor="order-by-asc"
                className={`flex-1 cursor-pointer rounded-l-xl border border-gray-600 p-1 text-center ${orderBy === "asc" && "bg-violet-200"}`}
              >
                A - Z
              </label>
              <input type="radio" id="order-by-asc" value="asc" {...register("orderBy")} className="hidden" />

              <label
                htmlFor="order-by-desc"
                className={`flex-1 cursor-pointer rounded-r-xl border border-gray-600 p-1 text-center ${orderBy === "desc" && "bg-violet-200"}`}
              >
                Z - A
              </label>
              <input type="radio" id="order-by-desc" value="desc" {...register("orderBy")} className="hidden" />
            </div>
          </div>
          <div className="flex w-full justify-between">
            <div className="flex w-[150px] flex-col gap-1">
              <label>Date de début</label>
              <input
                type="date"
                {...register("startDate")}
                className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex w-[150px] flex-col gap-1">
              <label>Date de fin</label>
              <input type="date" {...register("endDate")} className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span>Filtre statut évènements</span>
            <div className="flex flex-col gap-1">
              <label className="flex items-center gap-2 text-lg">
                <input type="checkbox" value="pending" {...register("status")} className="h-5 w-5 text-blue-600" />
                En attente de bénévoles
              </label>
              <label className="flex items-center gap-2 text-lg">
                <input type="checkbox" value="planned" {...register("status")} className="h-5 w-5 text-blue-600" />
                Planifiés
              </label>
              <label className="flex items-center gap-2 text-lg">
                <input type="checkbox" value="completed" {...register("status")} className="h-5 w-5 text-blue-600" />
                Terminés
              </label>
            </div>
          </div>
        </div>
        <div className="flex w-full justify-center gap-4 py-4 text-center">
          <div className="w-1/2">
            <Button color="blue" size="full" text="Valider" type="submit" />
          </div>
          <div className="w-1/2">
            <Button color="red" size="full" text="Annuler" onClick={() => setOpen(false)} />
          </div>
        </div>
      </form>
    </div>
  )
}

export default EventFilterOverlayComponent
