import Button from "@components/Button"
import { eventService } from "@services/eventService"
import { useQuery } from "@tanstack/react-query"
import { Calendar, Crown, MapPin, Users } from "lucide-react"
import { useMemo } from "react"
import { Link, useParams } from "react-router-dom"

/* TO DO à ajouter lors du back ligne 52*/

const ShowEvent = () => {
  const { id } = useParams<string>()

  const { data, isError, isLoading } = useQuery({
    queryKey: ["Event"],
    queryFn: async () => await eventService.getEventById(Number(id)),
    staleTime: 0,
  })

  const startDate = useMemo((): Date | undefined => {
    return data?.startDate ? new Date(data.startDate) : undefined
  }, [data?.startDate])
  const endDate = useMemo((): Date | undefined => {
    return data?.endDate ? new Date(data.endDate) : undefined
  }, [data?.endDate])

  return (
    <div className="mb-[90px] flex w-full flex-col gap-[10px] px-[25px]">
      {isError && <span className="mt-20">Error</span>}
      {isLoading && <span className="mt-20">Loading </span>}
      <div className="flex flex-col gap-[15px]">
        <h1 className="mt-[10px] w-full text-center text-3xl font-bold">{data?.name}</h1>
        <h2 className="w-full text-center text-2xl font-bold">{data?.type.name}</h2>
      </div>
      <div className="flex flex-col gap-[15px]">
        <div className="flex items-center gap-[10px]">
          <MapPin />
          <p className="text-xl">
            {data?.address.location}, {data?.address.city}, {data?.address.zipCode}, {data?.address.country}
          </p>
        </div>
        <div className="flex gap-[10px]">
          <Calendar />
          <p className="text-xl">
            {startDate?.getDate().toString().padStart(2, "0")}-{endDate?.getDate().toString().padStart(2, "0")}/
            {endDate && (endDate.getMonth() + 1).toString().padStart(2, "0")}/{endDate?.getFullYear()}
          </p>
        </div>
      </div>
      <img className="max-h-[400px]" src={data?.eventPicture ?? "image"} alt={`image de l'évènement ${data?.name}`} />
      <div className="flex flex-col gap-[10px]">
        <div className="flex items-center gap-[10px]">
          {/* TO DO à ajouter lors du back*/}
          <Users /> <p className="text-2xl">30 bénévoles</p>
        </div>
        <div className="flex items-center gap-[10px]">
          <Users /> <p className="text-2xl">{data?.peopleExpected} personnes</p>
        </div>
        <div className="flex items-center gap-[10px]">
          <Crown className="text-yellow-500" />{" "}
          <p className="text-2xl">
            {data?.userHasEvents?.[0].user.profile.firstname} {data?.userHasEvents?.[0].user.profile.lastname}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-[20px]">
        <p className="border-color-gray-200 border-t border-b py-2 text-xl">{data?.description}</p>
        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Link to={`/event/${id}/edit`} className="w-full">
            <Button size="full" color="blue" text="Modifier" />
          </Link>
          <Link to={`/`} className="w-full">
            <Button size="full" color="red" text="Annuler" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ShowEvent
