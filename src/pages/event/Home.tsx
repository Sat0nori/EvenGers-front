import EventComponent from "@components/EventComponent"
import EventFilterOverlayComponent from "@components/EventFilterOverlayComponent"
import { EventFiltersInterface, EventInterface } from "@interfaces/EventInterface"
import { eventService } from "@services/eventService"
import { useQuery } from "@tanstack/react-query"
import { CalendarSearch, ChevronDown, Search } from "lucide-react"
import { useRef, useState } from "react"
import { Link } from "react-router-dom"

const Home = () => {
  const [showSearchInput, setshowSearchInput] = useState<boolean>(false)
  const [showFilterOverlay, setShowFilterOverlay] = useState<boolean>(false)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const [filters, setFilters] = useState<EventFiltersInterface>()

  const { data, isError, isLoading } = useQuery({
    queryKey: ["Events", filters],
    queryFn: async () => await eventService.getEvents(filters),
    staleTime: 0,
  })

  return (
    <div className="mb-[70px] flex w-full flex-col items-center gap-5">
      <h1 className="mt-5 flex text-5xl font-bold">Accueil</h1>

      {/* Filtres */}
      <section className="mt-2 flex w-full items-center gap-2.5 px-5">
        <div className="relative w-full border border-gray-300 p-2">
          <button className="flex w-full items-center justify-between" onClick={() => setShowFilterOverlay((prev) => !prev)} ref={buttonRef}>
            <span>Filtres</span>
            <ChevronDown />
          </button>
        </div>
        <Search className="h-8 w-8 text-gray-700" onClick={() => setshowSearchInput((prev) => !prev)} />
      </section>

      {showSearchInput && (
        <div className="relative w-[90%]">
          <input type="text" placeholder="Rechercher un évènement" className="block w-full rounded-md border border-gray-600 p-2 pr-10" />
          <CalendarSearch className="absolute top-1/2 right-1 h-6 w-6 -translate-y-1/2 text-gray-700" />
        </div>
      )}

      <section>
        {showFilterOverlay && (
          <EventFilterOverlayComponent
            open={showFilterOverlay}
            setOpen={setShowFilterOverlay}
            buttonRef={buttonRef}
            onValidate={(newFilters) => setFilters(newFilters)}
            filters={filters}
          />
        )}
      </section>

      {/* Events */}
      <section className="flex w-full flex-col gap-3 px-5">
        {isError && <span className="mt-20">Error</span>}
        {isLoading && <span className="mt-20">Loading </span>}
        {data &&
          data.map((item: EventInterface) => (
            <Link to={`event/${item.id}`} key={item.id}>
              <EventComponent eventInfo={item} />
            </Link>
          ))}
      </section>
    </div>
  )
}

export default Home
