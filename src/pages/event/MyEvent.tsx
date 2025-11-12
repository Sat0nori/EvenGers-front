import EventComponent from "@components/EventComponent"
import { EventInterface } from "@interfaces/EventInterface"
import { eventService } from "@services/eventService"
import { useQuery } from "@tanstack/react-query"
import { Search } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { useUserStore } from "src/store/userStore"

const MyEvent = () => {
  const navigate = useNavigate()
  const { user } = useUserStore()
  if (!user) return

  const getByOrg = useQuery({
    queryKey: ["eventByOrg"],
    queryFn: async () => await eventService.getEventsByOrg(user.profile.id),
  })

  const getByRegistered = useQuery({
    queryKey: ["get by registered"],
    queryFn: async () => await eventService.getEventsByRegistered(user.profile.id),
  })

  return (
    <div className="mb-[70px] flex w-full flex-col items-center gap-5">
      <h1 className="mt-5 flex text-4xl font-bold">Mes évènements</h1>

      {/* Filtres */}
      <section className="mt-5 flex w-full gap-2.5 px-5">
        <select className="w-full">
          <option value="Filtres">Filtres</option>
        </select>
        <Link to={""}>
          <Search />
        </Link>
      </section>

      {/* Events crées*/}
      <section className="flex w-full flex-col gap-3 px-5">
        <h2 className="text-2xl font-bold">Évènements créés</h2>
        {getByOrg.isError && <span className="mt-20">Error</span>}
        {getByOrg.isLoading && <span className="mt-20">Loading </span>}
        {getByOrg.data &&
          getByOrg.data.map((item: EventInterface) => (
            <div key={item.id} onClick={() => navigate(`/event/${item.id}`)}>
              <EventComponent eventInfo={item} />
            </div>
          ))}
      </section>

      {/* Events inscrits */}
      <section className="flex w-full flex-col gap-3 px-5">
        <h2 className="text-2xl font-bold">Évènements inscrits</h2>
        {getByRegistered.isError && <span className="mt-20">Error</span>}
        {getByRegistered.isLoading && <span className="mt-20">Loading </span>}
        {getByRegistered.data &&
          getByRegistered.data.map((item: EventInterface) => (
            <div key={item.id} onClick={() => navigate(`/event/${item.id}`)}>
              <EventComponent eventInfo={item} />
            </div>
          ))}
      </section>
    </div>
  )
}

export default MyEvent
