import { User, Users, Cake, Mail, Phone, MapPin } from "lucide-react"
import { useNavigate, useParams } from "react-router"
import { useForm } from "react-hook-form"
import { AssociationInterface } from "@interfaces/AssociationInterface"
import { useMutation, useQuery } from "@tanstack/react-query"
import { useEffect, useRef, useState } from "react"
import Button from "@components/Button"
import { Feature, GeoCoordinates, useGeoApi } from "@hooks/useGeoApi"
import { useDebounce } from "@hooks/useDebounce"
import { profileService } from "@services/profileService"
import { ProfileInputs, UpdateProfilePayload } from "@interfaces/ProfileInterface"
import { associationService } from "@services/associationService"
import Alert from "@components/Alert"

const MemberEdit = () => {
  const { id } = useParams<string>()
  const [isAlert, setIsAlert] = useState<string>("")

  const queryUser = useQuery({
    queryKey: ["User", id],
    queryFn: async () => await profileService.getProfileById(Number(id)),
    staleTime: 0,
    enabled: !!id,
  })

  const AssociationList = useQuery({
    queryKey: ["associationList"],
    queryFn: async () => await associationService.getAssociations(),
  })

  const formatDate = (date: Date | string | undefined) => {
    if (date) return new Date(date).toISOString().split("T")[0]
  }

  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ProfileInputs>({
    values: {
      firstname: queryUser.data?.profile.firstname ?? "",
      lastname: queryUser.data?.profile.lastname ?? "",
      birthdate: formatDate(queryUser.data?.profile.birthdate) ?? "",
      associations: queryUser.data?.associations.map((associations) => associations.id) ?? [],
      email: queryUser.data?.user.email ?? "",
      phone: queryUser.data?.profile.phone ?? "",
      location: queryUser.data?.address.location ?? "",
      city: queryUser.data?.address.city ?? "",
      zipCode: queryUser.data?.address.zipCode ?? "",
      country: queryUser.data?.address.country ?? "",
    },
  })

  const { mutate } = useMutation({
    mutationFn: (form: UpdateProfilePayload) => profileService.updateProfile(Number(id), form),
    onSuccess: () => {
      navigate(`/member/${id}`)
    },
    onError: () => {
      setIsAlert("Erreur lors de la modification du profil")
    },
  })

  // Récupération de l'adresse courante
  const initialLocation = useRef<string>("")
  useEffect(() => {
    if (queryUser.data) {
      initialLocation.current = queryUser.data.address.location || ""
    }
  }, [queryUser.data])

  const handleValidate = (data: ProfileInputs) => {
    const hasAddressChanged = addressValue.trim() !== initialLocation.current.trim()
    if (hasAddressChanged && !addressCoordinates) {
      setErrorSearchAddress("Veuillez sélectionner une adresse valide dans la liste.")
      return
    }
    const formattedData = {
      firstname: data.firstname,
      lastname: data.lastname,
      birthdate: new Date(data.birthdate).toISOString(),
      phone: data.phone,
      email: data.email,
      address: {
        location: data.location,
        city: data.city,
        zipCode: data.zipCode,
        country: data.country,
      },
      associations: data.associations.map((id) => Number(id)),
    }
    mutate(formattedData)
  }

  const addressValue = watch("location")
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
    <div className="mb-[90px] flex w-full flex-col items-center gap-[20px]">
      <h1 className="mt-[10px] text-3xl font-bold">Modifier le profil</h1>
      <form className="flex w-full flex-col items-center gap-[20px] px-[20px]" onSubmit={handleSubmit(handleValidate)}>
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
              <Mail size={32} />
            </label>
            <input
              type="text"
              placeholder="Email"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              {...register("email", { required: "L'email est requis" })}
            />
          </div>
          {errors.email && <p className="text-red-500">{errors.email.message}</p>}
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
                      const houseNumber = item.properties?.address?.house_number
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
                      if (address.city) {
                        setValue("city", address.city)
                      } else if (address.town) {
                        setValue("city", address.town)
                      } else if (address.village) {
                        setValue("city", address.village)
                      }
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
          <Button color="blue" size="full" type="submit" text="Valider" />
          <Button color="red" size="full" type="button" text="Annuler" onClick={() => navigate(`/member/${id}`)} />
        </div>
      </form>
    </div>
  )
}

export default MemberEdit
