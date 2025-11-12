import Alert from "@components/Alert"
import Button from "@components/Button"
import { useDebounce } from "@hooks/useDebounce"
import { Feature, GeoCoordinates, useGeoApi } from "@hooks/useGeoApi"
import { FormInterface } from "@interfaces/EventInterface"
import { PresetInterface } from "@interfaces/PresetInterface"
import { TypeInterface } from "@interfaces/TypeInterface"
import { eventService } from "@services/eventService"
import { presetService } from "@services/presetService"
import { profileService } from "@services/profileService"
import { typeService } from "@services/typeService"
import { useMutation, useQuery } from "@tanstack/react-query"
import { Upload } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom"

const EventCreate = () => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormInterface>()

  const navigate = useNavigate()
  const [isAlert, setIsAlert] = useState<string>("")
  const type = watch("typeId")
  const watchImage = watch("eventPicture")
  const image = watchImage?.[0]
  const [preset, setPreset] = useState<number>()
  const preset_id = Number(watch("preset"))

  const getOrganizer = useQuery({
    queryKey: ["Organizer"],
    queryFn: async () => await profileService.getOrganizer(),
    staleTime: 0,
  })

  const getTypes = useQuery({
    queryKey: ["Type"],
    queryFn: async () => await typeService.getTypes(),
    staleTime: 0,
  })

  const getPreset = useQuery({
    queryKey: ["PresetByType", type],
    queryFn: async () => await presetService.getPresetByType(Number(type)),
    enabled: !!type,
  })

  const { mutate } = useMutation({
    mutationFn: (form: FormInterface) => eventService.addEvent(form),
    // Ajouter en plus la création des données de geoloc dans la bdd du microservice ms-geoloc
    onSuccess: (id) => {
      if (preset === 0) {
        navigate(`/event/${id}/create/task`)
      } else {
        navigate(`/event/${id}/create/task?preset=${preset}`)
      }
    },
    onError: () => {
      setIsAlert(`Erreur lors de la création de l'évènement`)
    },
  })

  const handleEventCreate = (data: FormInterface) => {
    // if (addressValue.trim() !== "" && !addressCoordinates) {
    //   setErrorSearchAddress("Veuillez sélectionner une adresse valide dans la liste.")
    //   return
    // }
    setPreset(preset_id)
    mutate(data)
  }

  const addressValue = watch("address")
  const { search } = useGeoApi()
  const [showSearchResult, setShowSearchResult] = useState(false)
  //const [address, setAddress] = useState("")
  const [errorSearchAddress, setErrorSearchAddress] = useState<string>("")
  // limiter le nombre de requête à 1 par seconde
  const debouncedAddressSearch = useDebounce(addressValue, 1000)
  const [addressCoordinates, setAddressCoordinates] = useState<GeoCoordinates | null>(null)

  const { data: addressData, isLoading: isLoadingAddress } = useQuery({
    queryKey: ["searchResult", debouncedAddressSearch],
    queryFn: async () => await search({ q: debouncedAddressSearch }),
    enabled: typeof debouncedAddressSearch === "string" && debouncedAddressSearch.length > 3,
  })

  return (
    <div className="mb-[70px] flex w-full flex-1 flex-col items-center gap-5">
      <h1 className="mt-5 flex text-3xl font-bold">Nouvel Évènement</h1>
      {/* Form */}
      <form onSubmit={handleSubmit(handleEventCreate)} className="flex w-full flex-col gap-2 px-5">
        {/* Nom */}
        <label>Nom de l'évènement</label>
        <div className="flex w-full flex-col">
          <input
            placeholder="Nom"
            type="text"
            {...register("name", {
              required: "Nom de l'évènement requis",
              maxLength: { value: 50, message: "Le nom de l'évènement de peut pas depasser 50 caractères" },
            })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>
        {/* Organizer */}
        <label>Organisateur</label>
        <select {...register("organizer")} className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500">
          <option value="" hidden>
            Sélectionnez un organisateur
          </option>
          {getOrganizer.data &&
            getOrganizer.data.map((organizer, index) => (
              <option key={index} value={organizer.id}>
                {organizer.firstname} {organizer.lastname}
              </option>
            ))}
        </select>

        {/* Type */}
        <label>Type d'évènement</label>
        <div className="flex w-full flex-col">
          <select
            {...register("typeId", { required: "Type de l'évènement requis" })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          >
            <option value="" hidden>
              Sélectionnez un type d'évènement
            </option>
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
              //required: "Adresse de l'évènement requise",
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
          ) : showSearchResult && debouncedAddressSearch?.length > 4 ? (
            isLoadingAddress ? (
              <p className="right-0 left-0 z-10 mt-1 rounded bg-white p-1 text-sm text-gray-600">Recherche en cours...</p>
            ) : addressData?.features && Array.isArray(addressData.features) && addressData.features.length > 0 ? (
              <ul className="absolute top-full right-0 left-0 z-10 mt-1 max-h-40 overflow-auto rounded bg-white p-1 shadow">
                {addressData.features.map((item: Feature, index: number) => (
                  <li
                    key={index}
                    className="cursor-pointer border-b border-gray-300 px-2 py-1 transition-colors last:border-b-0 hover:bg-gray-200 active:bg-gray-300"
                    onClick={() => {
                      const houseNumber = item.properties.address?.house_number
                      const road = item.properties.address?.road
                      if (road) {
                        setValue("address", houseNumber ? `${houseNumber} ${road}` : road)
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

        {/* city */}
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
            {...register("zipCode", {
              required: "Code Postal de l'évènement requis",
              minLength: { value: 5, message: "Le code postal doit contenir 5 chiffre" },
              maxLength: { value: 5, message: "Le code postal doit contenir 5 chiffre" },
            })}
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
            {...register("peopleExpected", { required: "Le nombre de personnes attendus est requis" })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.peopleExpected && <p className="text-red-500">{errors.peopleExpected.message}</p>}
        </div>

        {/* Div pour aligner */}
        <div className="flex w-full justify-between">
          {/* Start Date */}
          <div className="flex w-[150px] flex-col gap-1">
            <label>Date de début</label>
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
            <label>Date de fin</label>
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
            {...register("description", { required: "Description requise" })}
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
            accept="image/*"
            {...register("eventPicture", {
              // required: "Image requise",
            })}
            className="sr-only"
          />

          {errors.eventPicture && <p className="text-sm text-red-500">{errors.eventPicture.message}</p>}
        </div>

        {isAlert && <Alert message={isAlert} type="error" />}

        {/* Buttons */}
        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Button color="blue" size="full" text="Valider" />
          <Link to={"/"} className="w-full">
            <Button color="red" size="full" text="Annuler" />
          </Link>
        </div>
      </form>
    </div>
  )
}

export default EventCreate
