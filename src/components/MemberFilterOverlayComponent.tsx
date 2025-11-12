import { useRef, useState } from "react"
import Button from "./Button"
import { useClickOutside } from "@hooks/useClickOutside"
import { GeoCoordinates } from "@hooks/useGeoApi"
import { SearchLocationFilterComponent } from "./SearchLocationFilterComponent"
import { useForm } from "react-hook-form"
import { useQuery } from "@tanstack/react-query"
import { roleService } from "@services/roleService"
import { MemberFilterOverlayInterface, MemberFiltersInterface } from "@interfaces/ProfileInterface"

const MemberFilterOverlayComponent = ({ open, setOpen, buttonRef, onValidate, filters }: MemberFilterOverlayInterface) => {
  const filterRef = useRef<HTMLDivElement | null>(null)
  useClickOutside(filterRef, () => setOpen(false), buttonRef)

  const [location, setLocation] = useState<string>("") // lieu sélectionné coté front (string)
  const [locationCoordinates, setLocationCoordinates] = useState<GeoCoordinates | null>(null) // lieu sélectionné à récupérer coté back dans le filtre (objet)
  const [radius, setRadius] = useState(5)
  const [errorSearchLocation, setErrorSearchLocation] = useState("")

  const RoleList = useQuery({
    queryKey: ["roleList"],
    queryFn: async () => await roleService.getRoles(),
  })

  const { register, handleSubmit, watch } = useForm<MemberFiltersInterface>({
    values: {
      role: filters?.role,
      orderBy: filters?.orderBy,
    },
  })

  const orderBy = watch("orderBy")
  const roleWatch = watch("role")

  const handleMemberFilter = (data: MemberFiltersInterface) => {
    if (location.trim() !== "" && !locationCoordinates) {
      setErrorSearchLocation("Veuillez sélectionner une adresse valide dans la liste.")
      return
    }

    if (onValidate) {
      onValidate(data)
    }
    setOpen(false)
  }

  return (
    <div
      ref={filterRef}
      className={`${open ? "" : "hidden"} absolute top-29 right-0 z-50 mb-[70px] flex w-full flex-col items-center border border-gray-800 bg-gray-200 shadow-lg`}
    >
      <form onSubmit={handleSubmit(handleMemberFilter)} className="flex w-[90%] flex-col gap-4">
        <h1 className="mt-2 w-full text-center text-2xl font-bold">Filtre membres</h1>
        <div className="flex flex-col items-start gap-4 text-left">
          <div className="flex flex-col">
            <p>Noms par Ordre Alphabétique</p>
            <div className="flex">
              <label className={`flex-1 cursor-pointer rounded-l-xl border border-gray-600 p-1 text-center ${orderBy === "asc" && "bg-violet-200"}`}>
                <input type="radio" value="asc" {...register("orderBy")} className="hidden" />A - Z
              </label>

              <label className={`flex-1 cursor-pointer rounded-r-xl border border-gray-600 p-1 text-center ${orderBy === "desc" && "bg-violet-200"}`}>
                <input type="radio" value="desc" {...register("orderBy")} className="hidden" />Z - A
              </label>
            </div>
          </div>
          <div className="flex w-full flex-col gap-2">
            <p>Recherche par lieu</p>
            <SearchLocationFilterComponent
              location={location}
              setLocation={setLocation}
              radius={radius}
              setRadius={setRadius}
              setLocationCoordinates={setLocationCoordinates}
            />
            {errorSearchLocation && <p className="mt-1 text-sm text-red-600">{errorSearchLocation}</p>}
          </div>
          <div className="flex flex-col">
            <p>Role</p>
            <div className="flex flex-wrap justify-center gap-2">
              {RoleList.data?.map((roles, index) => (
                <div className="p-y-2 flex" key={index}>
                  <label
                    htmlFor={`role-${roles.id}`}
                    className={`flex-1 cursor-pointer rounded-xl border border-gray-600 p-1 text-center ${roleWatch == roles.id && "bg-violet-200"}`}
                  >
                    {roles.name}
                  </label>
                  <input id={`role-${roles.id}`} type="radio" value={roles.id} {...register("role")} className="hidden" />
                </div>
              ))}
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

export default MemberFilterOverlayComponent
