import { User, Users, Cake, Phone, MapPin } from "lucide-react"
import { useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { AssociationInterface } from "@interfaces/AssociationInterface"
import Button from "@components/Button"
import { useMutation, useQuery } from "@tanstack/react-query"
import { Feature, GeoCoordinates, useGeoApi } from "@hooks/useGeoApi"
import { useState } from "react"
import { useDebounce } from "@hooks/useDebounce"
import { profileService } from "@services/profileService"
import { associationService } from "@services/associationService"
import { ProfileInputs } from "@interfaces/ProfileInterface"
import Alert from "@components/Alert"

const MemberProfileCreate = () => {
  const [addressCoordinates, setAddressCoordinates] = useState<GeoCoordinates | null>(null)
  const navigate = useNavigate()
  const [isAlert, setIsAlert] = useState<string>("")

  const memberPresetMutation = useMutation({
    mutationFn: (data: ProfileInputs) => profileService.createProfile(data),
    // Ajouter en plus la création des données de geoloc dans la bdd du microservice ms-geoloc
    onSuccess: () => {
      navigate("/members")
    },
    onError: () => {
      setIsAlert("Identifiants invalides")
    },
  })

  const AssociationList = useQuery({
    queryKey: ["associationList"],
    queryFn: async () => await associationService.getAssociations(),
  })

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProfileInputs>({
    defaultValues: {
      location: "",
    },
  })

  const handleCreateProfile = (data: ProfileInputs) => {
    if (addressValue.trim() !== "" && !addressCoordinates) {
      setErrorSearchAddress("Veuillez sélectionner une adresse valide dans la liste.")
      return
    }
    data.birthdate = new Date(data.birthdate).toISOString()
    data.associations = data.associations.map((id) => Number(id))
    memberPresetMutation.mutate(data)
  }

  const addressValue = watch("location")
  const { search } = useGeoApi()
  const [showSearchResult, setShowSearchResult] = useState(false)
  //const [address, setAddress] = useState("")
  const [errorSearchAddress, setErrorSearchAddress] = useState<string>("")
  // limiter le nombre de requête à 1 par seconde
  const debouncedAddressSearch = useDebounce(addressValue, 1000)

  const { data, isLoading } = useQuery({
    queryKey: ["searchResult", debouncedAddressSearch],
    queryFn: async () => await search({ q: debouncedAddressSearch }),
    enabled: typeof debouncedAddressSearch === "string" && debouncedAddressSearch.length > 3,
  })

  return (
    <div className="mb-[90px] flex w-full flex-col items-center gap-[20px]">
      <h1 className="mt-[10px] text-3xl font-bold">Nouveau Membre</h1>
      <form className="flex w-full flex-col items-center gap-[20px] px-[20px]" onSubmit={handleSubmit(handleCreateProfile)}>
        <div className="flex w-full flex-col">
          <div className="flex w-full items-center justify-center gap-[10px]">
            <label className="text-gray-700">
              <User size={32} />
            </label>
            <input
              type="text"
              placeholder="Nom"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              {...register("lastname", { required: "Le nom est requis" })}
            />
          </div>
          {errors.lastname && <p className="text-red-500">{errors.lastname.message}</p>}
        </div>
        <div className="flex w-full flex-col">
          <div className="flex w-full items-center justify-center gap-[10px]">
            <label className="text-gray-700">
              <User size={32} />
            </label>
            <input
              type="text"
              placeholder="Prénom"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              {...register("firstname", { required: "Le prénom est requis" })}
            />
          </div>
          {errors.firstname && <p className="text-red-500">{errors.firstname.message}</p>}
        </div>
        <div className="flex w-full items-center justify-center gap-[10px]">
          <label className="text-gray-700">
            <Users size={32} />
          </label>
          <select multiple className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500" {...register("associations")}>
            {AssociationList.data?.map((assos: AssociationInterface, index: number) => (
              <option value={assos.id} key={index}>
                {assos.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex w-full flex-col">
          <div className="flex w-full items-center justify-center gap-[10px]">
            <label className="text-gray-700">
              <Cake size={32} />
            </label>
            <input
              type="date"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              {...register("birthdate", { required: "La date d'aniversaire est requise" })}
            />
          </div>
          {errors.birthdate && <p className="text-red-500">{errors.birthdate.message}</p>}
        </div>
        <div className="flex w-full flex-col">
          <div className="flex w-full items-center justify-center gap-[10px]">
            <label className="text-gray-700">
              <Phone size={32} />
            </label>
            <input
              type="text"
              placeholder="Phone"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              {...register("phone", { required: "Le téléphone est requis" })}
            />
          </div>
          {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}
        </div>
        <div className="relative flex w-full flex-col">
          <div className="flex items-center gap-[10px]">
            <label className="text-gray-700">
              <MapPin size={32} />
            </label>
            <input
              type="text"
              placeholder="Adresse"
              value={addressValue}
              onFocus={() => setShowSearchResult(true)}
              {...register("location", {
                required: "L'adresse est requise",
                onChange: () => {
                  setShowSearchResult(true)
                  setAddressCoordinates(null)
                  setErrorSearchAddress("")
                },
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
          </div>
          {errors.location && <p className="text-red-500">{errors.location.message}</p>}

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
                      const houseNumber = item.properties.address?.house_number
                      const road = item.properties.address?.road
                      if (houseNumber && road) {
                        setValue("location", `${houseNumber} ${road}`)
                      } else {
                        setValue("location", "")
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

        <div className="flex w-full flex-col">
          <div className="flex w-full items-center justify-center gap-[10px]">
            <label className="text-gray-700">
              <MapPin size={32} />
            </label>
            <input
              type="text"
              placeholder="Ville"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              {...register("city", { required: "La ville est requise" })}
            />
          </div>
          {errors.city && <p className="text-red-500">{errors.city.message}</p>}
        </div>
        <div className="flex w-full flex-col">
          <div className="flex w-full items-center justify-center gap-[10px]">
            <label className="text-gray-700">
              <MapPin size={32} />
            </label>
            <input
              type="text"
              placeholder="Code Postal"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              {...register("zipCode", { required: "Le code postal est requis" })}
            />
          </div>
          {errors.zipCode && <p className="text-red-500">{errors.zipCode.message}</p>}
        </div>
        <div className="flex w-full flex-col">
          <div className="flex w-full items-center justify-center gap-[10px]">
            <label className="text-gray-700">
              <MapPin size={32} />
            </label>
            <input
              type="text"
              placeholder="Pays"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              {...register("country", { required: "Le pays est requis" })}
            />
          </div>
          {errors.country && <p className="text-red-500">{errors.country.message}</p>}
        </div>

        {isAlert && <Alert message={isAlert} type="error" />}

        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Button color="blue" size="full" text="Valider" />
          <Button color="red" size="full" text="Annuler" />
        </div>
      </form>
    </div>
  )
}

export default MemberProfileCreate
