import Alert from "@components/Alert"
import Button from "@components/Button"
import { PresetInterface } from "@interfaces/PresetInterface"
import { TypeInterface } from "@interfaces/TypeInterface"
import { eventService } from "@services/eventService"
import { presetService } from "@services/presetService"
import { typeService } from "@services/typeService"
import { useMutation, useQuery } from "@tanstack/react-query"
import { Upload } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { Link, useNavigate, useParams } from "react-router-dom"
import { Feature, GeoCoordinates, useGeoApi } from "@hooks/useGeoApi"
import { useDebounce } from "@hooks/useDebounce"
import { FormInterface } from "@interfaces/EventInterface"

const EventEdit = () => {
  const { id } = useParams<string>()
  const navigate = useNavigate()
  const [isAlert, setIsAlert] = useState<string>("")

  //recuperer un event
  const queryEvent = useQuery({
    queryKey: ["Event", id],
    queryFn: async () => await eventService.getEventById(Number(id)),
    staleTime: 0,
    enabled: !!id,
  })

  //recuperer les types
  const getTypes = useQuery({
    queryKey: ["Type"],
    queryFn: async () => await typeService.getTypes(),
    staleTime: 0,
  })

  const formatDate = (date: string | undefined) => {
    if (date) return new Date(date).toISOString().split("T")[0]
  }

  //declaration useform
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useForm<FormInterface>({
    values: {
      name: queryEvent.data?.name ?? "",
      typeId: queryEvent.data?.typeId ?? 0,
      address: queryEvent.data?.address.location ?? "",
      city: queryEvent.data?.address.city ?? "",
      zipCode: queryEvent.data?.address.zipCode ?? "0",
      country: queryEvent.data?.address.country ?? "",
      peopleExpected: queryEvent.data?.peopleExpected ?? 0,
      startDate: formatDate(queryEvent.data?.startDate) ?? "",
      endDate: formatDate(queryEvent.data?.endDate) ?? "",
      description: queryEvent.data?.description ?? "",
      eventPicture: "",
      preset: "",
    },
  })

  const type = watch("typeId")
  const watchImage = watch("eventPicture")
  const image = watchImage?.[0]
  const [preset, setPreset] = useState<number>()
  const preset_id = Number(watch("preset"))

  //recuperer les presets
  const getPreset = useQuery({
    queryKey: ["PresetByType", type],
    queryFn: async () => await presetService.getPresetByType(Number(type)),
    staleTime: 0,
    enabled: !!type,
  })

  // Récupération de l'adresse courante
  const initialLocation = useRef<string>("")
  useEffect(() => {
    if (queryEvent.data) {
      initialLocation.current = queryEvent.data.address.location || ""
    }
  }, [queryEvent.data])

  //declaration patch event
  const { mutate } = useMutation({
    mutationFn: ({ id, form }: { id: number; form: FormInterface }) => eventService.editEvent(id, form),
    onSuccess: (id) => {
      if (preset_id != 0) {
        navigate(`/event/create/${id}/task?preset=${preset}`)
      } else {
        navigate(`/event/${id}`)
      }
    },
    onError: () => {
      setIsAlert("Erreur lors de la modification de l'évènement !")
    },
  })

  //validation du form
  const handleEventEdit = (data: FormInterface) => {
    const hasAddressChanged = addressValue.trim() !== initialLocation.current.trim()
    if (hasAddressChanged && !addressCoordinates) {
      setErrorSearchAddress("Veuillez sélectionner une adresse valide dans la liste.")
      return
    }
    setPreset(preset_id)
    if (preset_id != 0) {
      //message de confirmation
    }
    mutate({ id: Number(id), form: data })
  }

  const addressValue = watch("address")
  const { search } = useGeoApi()
  const [showSearchResult, setShowSearchResult] = useState(false)
  const [errorSearchAddress, setErrorSearchAddress] = useState<string>("")
  const [addressCoordinates, setAddressCoordinates] = useState<GeoCoordinates | null>(null)
  const debouncedAddressSearch = useDebounce(addressValue, 1000)

  const { data, isLoading } = useQuery({
    queryKey: ["searchResult", debouncedAddressSearch],
    queryFn: async () => await search({ q: debouncedAddressSearch }),
    enabled: typeof debouncedAddressSearch === "string" && debouncedAddressSearch.length > 3,
  })

  return (
    <div className="mb-[70px] flex w-full flex-1 flex-col items-center gap-5">
      <h1 className="mt-5 flex justify-center text-2xl font-bold">Modification de l'Évènement</h1>
      {/* Form */}
      <form onSubmit={handleSubmit(handleEventEdit)} className="flex w-full flex-col gap-2 px-5">
        {/* Nom */}
        <label>Nom de l'évènement</label>
        <div className="flex w-full flex-col">
          <input
            placeholder="Nom"
            type="text"
            {...register("name", { required: "Nom de l'évènement requis", maxLength: 50 })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>

        {/* Type */}
        <label>Type d'évènement</label>
        <div className="flex w-full flex-col">
          <select
            {...register("typeId", { required: "Type de l'évènement requis" })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          >
            {getTypes.data &&
              getTypes.data.map((item: TypeInterface, index) => (
                <option key={index} value={`${item.id}`}>
                  {item.name}
                </option>
              ))}
          </select>
          {errors.typeId && <p className="text-red-500">{errors.typeId.message}</p>}
        </div>

        {/* Preset */}
        <label>Pré-réglage</label>
        <div className="flex w-full flex-col">
          <select {...register("preset")} className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500">
            <option value=""></option>
            {getPreset.data &&
              getPreset.data.map((item: PresetInterface, index) => (
                <option key={index} value={`${item.id}`}>
                  {item.name}
                </option>
              ))}
          </select>
        </div>

        {/* Address */}
        <label>Adresse de l'évènement</label>
        <div className="relative flex w-full flex-col">
          <input
            type="text"
            placeholder="Adresse"
            value={addressValue ?? ""}
            onFocus={() => setShowSearchResult(true)}
            {...register("address", {
              required: "L'adresse est requise",
              onChange: () => {
                setShowSearchResult(true)
                setAddressCoordinates(null)
                setErrorSearchAddress("")
              },
            })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.address && <p className="text-red-500">{errors.address.message}</p>}

          {errorSearchAddress ? (
            <p className="mt-1 text-sm text-red-600">{errorSearchAddress}</p>
          ) : showSearchResult && debouncedAddressSearch.length > 4 ? (
            isLoading ? (
              <p className="right-0 left-0 z-10 mt-1 rounded bg-white p-1 text-sm text-gray-600">Recherche en cours...</p>
            ) : data?.features && Array.isArray(data.features) && data.features.length > 0 ? (
              <ul className="absolute top-full right-0 left-0 z-10 mt-1 max-h-40 overflow-auto rounded bg-white p-1 shadow">
                {data.features.map((item: Feature, index: number) => (
                  <li
                    key={index}
                    className="cursor-pointer border-b border-gray-300 px-2 py-1 transition-colors last:border-b-0 hover:bg-gray-200 active:bg-gray-300"
                    onClick={() => {
                      const houseNumber = item.properties.address.house_number
                      const road = item.properties.address.road
                      if (houseNumber && road) {
                        setValue("address", `${houseNumber} ${road}`)
                      } else {
                        setValue("address", "")
                      }
                      setAddressCoordinates(item.geometry)
                      setShowSearchResult(false)
                      // Pré-remplir ville, code postal, pays si disponibles
                      const address = item.properties.address || {}
                      if (address.city) setValue("city", address.city)
                      if (address.postcode) setValue("zipCode", address.postcode)
                      if (address.country) setValue("country", address.country)
                    }}
                  >
                    {item.properties.display_name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="right-0 left-0 z-10 mt-1 rounded bg-white p-1 text-sm text-gray-600">Aucun résultat trouvé.</p>
            )
          ) : null}
        </div>

        {/* City */}
        <label>Ville</label>
        <div className="flex w-full flex-col">
          <input
            type="text"
            placeholder="Ville"
            {...register("city", { required: "Ville de l'évènement requise" })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.city && <p className="text-red-500">{errors.city.message}</p>}
        </div>

        {/* Zip_code */}
        <label>Code Postal</label>
        <div className="flex w-full flex-col">
          <input
            type="text"
            placeholder="Code Postal"
            {...register("zipCode", { required: "Code Postal de l'évènement requis", minLength: 5, maxLength: 5 })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.zipCode && <p className="text-red-500">{errors.zipCode.message}</p>}
        </div>

        {/* Country */}
        <label>Pays</label>
        <div className="flex w-full flex-col">
          <input
            placeholder="Pays"
            {...register("country", { required: "Pays de l'évènement requis" })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.country && <p className="text-red-500">{errors.country.message}</p>}
        </div>

        {/* People Expected */}
        <label>Nombre de personnes attendus </label>
        <div className="flex w-full flex-col">
          <input
            placeholder="Exemple : 3000"
            {...register("peopleExpected", { required: "Le nombre de personne attendus est requis" })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.peopleExpected && <p className="text-red-500">{errors.peopleExpected.message}</p>}
        </div>

        {/* Div pour aligner */}
        <div className="flex w-full justify-between">
          {/* Start Date */}
          <div className="flex w-[150px] flex-col gap-1">
            <label>Date début</label>
            <div className="flex w-full flex-col">
              <input
                type="date"
                {...register("startDate", { required: "Date de début de l'évènement requise" })}
                className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              />
              {errors.startDate && <p className="text-red-500">{errors.startDate.message}</p>}
            </div>
          </div>

          {/* End Date */}
          <div className="flex w-[150px] flex-col gap-1">
            <label>Date fin</label>
            <div className="flex w-full flex-col">
              <input
                type="date"
                {...register("endDate", { required: "Date de fin de l'évènement requise" })}
                className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              />
              {errors.endDate && <p className="text-red-500">{errors.endDate.message}</p>}
            </div>
          </div>
        </div>

        {/* Description */}
        <label>
          Description
          <input
            type="text"
            placeholder="Description"
            {...register("description", { required: "description requise" })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.description && <p className="text-red-500">{errors.description.message}</p>}
        </label>

        {/* Image */}
        <div className="mb-4 flex flex-col">
          <p>Image</p>

          <label htmlFor="event_picture" className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500">
            {image ? (
              image
            ) : (
              <div className="flex w-full items-center justify-center gap-2">
                <p>Insérez une image</p>
                <Upload />
              </div>
            )}
          </label>

          <input
            id="event_picture"
            type="file"
            {...register(
              "eventPicture",
              //{ required: "Image requise" }
            )}
            className="sr-only"
          />

          {errors.eventPicture && <p className="text-sm text-red-500">{errors.eventPicture.message}</p>}
        </div>

        {isAlert && <Alert message={isAlert} type="error" />}

        {/* Buttons */}
        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Button type="submit" color="blue" size="full" text="Valider" />

          <Link to={"/"} className="w-full">
            <Button color="red" size="full" text="Annuler" />
          </Link>
        </div>
      </form>
    </div>
  )
}

export default EventEdit
