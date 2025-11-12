import CalendarComponent from "@components/CalendarComponent"
import { useRef, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { Cake, Calendar, CircleHelp, Mail, MapPin, Medal, Pencil, Phone, SquarePen, Star, Tag, User } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import Button from "@components/Button"
import { profileService } from "@services/profileService"
import Ability from "@components/Ability"

const MemberProfile = () => {
  const [open, setOpen] = useState<boolean>(false)
  const { id } = useParams<string>()
  const buttonRef = useRef<HTMLButtonElement | null>(null)

  const {
    data: profileData,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ["User", id],
    queryFn: async () => await profileService.getProfileByUserId(Number(id)),
    staleTime: 0,
    enabled: !!id,
  })

  return (
    <div className="relative mb-[90px] flex w-full flex-1 flex-col items-center p-4">
      {/* Icones modif */}
      <div className="flex w-full items-center justify-end py-4">
        <div className="flex items-center gap-4">
          <button onClick={() => setOpen(!open)} ref={buttonRef}>
            <Calendar size={32} className="text-gray-700" />
          </button>
          <Link to={`/member/${id}/edit`}>
            <SquarePen size={32} className="text-gray-700" />
          </Link>
        </div>
      </div>

      <div className="flex w-full flex-col items-center justify-center">
        {isError && <span className="mt-20">Error</span>}
        {isLoading && <span className="mt-20">Loading </span>}
        <div className="relative h-20 w-20">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-200">
            <User className="h-10 w-10 text-gray-600" />
          </div>
          <Link to={``}>
            {" "}
            {/* Page ou overlay de modif d'image*/}
            <Pencil className="absolute right-0 bottom-0 h-6 w-6 text-gray-700" />
          </Link>
        </div>
        <h1 className="mt-4 text-4xl font-bold">
          {profileData?.profile.firstname} {profileData?.profile.lastname.toUpperCase()}
        </h1>
        {profileData?.globalScore !== undefined && (
          <div className="mt-4 flex items-center gap-1">
            <Star className={Math.ceil(profileData.globalScore) >= 1 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
            <Star className={Math.ceil(profileData.globalScore) >= 2 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
            <Star className={Math.ceil(profileData.globalScore) >= 3 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
            <Star className={Math.ceil(profileData.globalScore) >= 4 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
            <Star className={Math.ceil(profileData.globalScore) >= 5 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
          </div>
        )}

        <p className="mt-2 text-gray-700">
          {profileData?.user.createdAt && `Membre depuis le : ${new Intl.DateTimeFormat("fr-FR").format(new Date(profileData.user.createdAt))}`}
        </p>
        <div className="mx-auto mt-6 w-full max-w-md items-center space-y-4 text-xl text-gray-900">
          <div className="mx-auto mt-2 w-full max-w-md"></div>
          <p className="flex items-center gap-2">
            <Tag className="h-6 w-6 flex-shrink-0" />
            {profileData?.role.name}
          </p>
          <p className="flex items-center gap-2">
            <Cake className="h-6 w-6 flex-shrink-0" />
            {profileData?.profile?.birthdate ? new Date(profileData.profile.birthdate).toLocaleDateString() : ""}
          </p>
          <p className="flex items-center gap-2">
            <Mail className="h-6 w-6 flex-shrink-0" />
            <span className="truncate">{profileData?.user.email}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-6 w-6 flex-shrink-0" />
            {profileData?.profile.phone}
          </p>
          <div className="flex items-start gap-2">
            <MapPin className="h-6 w-6 flex-shrink-0" />
            <p>
              {profileData?.address.location}, {profileData?.address.city.toUpperCase()}, {profileData?.address.zipCode},{" "}
              {profileData?.address.country}
            </p>
          </div>
        </div>
        <hr className="my-6 w-full max-w-md border-t border-gray-700" />
        <div className="mb-4 flex w-full max-w-md items-center justify-between text-2xl text-gray-900">
          <div className="flex w-full items-center justify-center gap-2">
            <Medal size={24} />
            <p>Compétences</p>
            <CircleHelp size={24} className="text-gray-700" />
          </div>
          <Link to={`/member/${id}/abilities`}>
            <Pencil size={24} />
          </Link>
        </div>
        <div className="mt-2 w-full max-w-md">
          <div className="flex flex-col text-left text-2xl text-gray-900">
            <div className="mt-2 w-full max-w-md">
              <div className="item-center flex flex-col">
                {profileData?.abilities.map((ability) => {
                  const score = Math.ceil(ability.averageScore ?? 0)

                  return <Ability key={ability.ability.id} data={ability.ability.name} score={score} />
                })}
              </div>
            </div>
          </div>
        </div>
        <hr className="my-6 w-full max-w-md border-t border-gray-700" />

        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Button color="blue" size="full" text="Réinitialiser le mot de passe" />
          <Button color="red" size="full" text="Supprimer le compte" />
        </div>
      </div>
      <CalendarComponent open={open} setOpen={setOpen} buttonRef={buttonRef} />
    </div>
  )
}

export default MemberProfile
