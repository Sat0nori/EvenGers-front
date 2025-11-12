import UserCardComponent from "@components/UserCardComponent"
import { Link } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { useRef, useState } from "react"
import MemberFilterOverlayComponent from "@components/MemberFilterOverlayComponent"
import { ChevronDown, Search, User } from "lucide-react"
import { MemberFiltersInterface, ProfileInterface } from "@interfaces/ProfileInterface"
import { profileService } from "@services/profileService"

const MemberList = () => {
  const [showSearchInput, setshowSearchInput] = useState<boolean>(false)
  const [showFilterOverlay, setShowFilterOverlay] = useState<boolean>(false)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const [filters, setFilters] = useState<MemberFiltersInterface>()

  const { data, isError, isLoading } = useQuery({
    queryKey: ["Users", filters],
    queryFn: async () => await profileService.getProfiles(filters),
    staleTime: 0,
  })

  return (
    <div className="relative mb-[90px] flex w-full flex-1 flex-col items-center gap-3">
      <h1 className="mt-[20px] text-3xl font-bold">Liste des membres</h1>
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
          <input type="text" placeholder="Rechercher un membre" className="block w-full rounded-md border border-gray-600 p-2 pr-10" />
          <User className="absolute top-1/2 right-1 h-6 w-6 -translate-y-1/2 text-gray-700" />
        </div>
      )}

      <section>
        {showFilterOverlay && (
          <MemberFilterOverlayComponent
            open={showFilterOverlay}
            setOpen={setShowFilterOverlay}
            buttonRef={buttonRef}
            onValidate={(newFilters) => setFilters(newFilters)}
            filters={filters}
          />
        )}
      </section>

      {isError && <span className="mt-20">Error</span>}
      {isLoading && <span className="mt-20">Loading </span>}
      <div className="flex w-full flex-col gap-[10px]">
        {data?.map((item: ProfileInterface, index: number) => (
          <Link to={`/member/${item.id}`} key={index}>
            <UserCardComponent user={item} />
          </Link>
        ))}
      </div>
    </div>
  )
}

export default MemberList
