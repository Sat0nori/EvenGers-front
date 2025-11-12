import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { MapPin } from "lucide-react"
import { Feature, GeoCoordinates, useGeoApi } from "@hooks/useGeoApi"
import { useDebounce } from "@hooks/useDebounce"

interface LocationSearchProps {
  location: string
  setLocation: (location: string) => void
  radius: number
  setRadius: (value: number) => void
  setLocationCoordinates: (coords: GeoCoordinates | null) => void
}

export const SearchLocationFilterComponent = ({ location, setLocation, radius, setRadius, setLocationCoordinates }: LocationSearchProps) => {
  const [locationSearch, setLocationSearch] = useState("")
  const [showSearchResult, setShowSearchResult] = useState(false)

  const { search } = useGeoApi()
  const debouncedLocationSearch = useDebounce(locationSearch, 1000)

  const { data, isLoading } = useQuery({
    queryKey: ["searchResult", debouncedLocationSearch],
    queryFn: async () => await search({ q: debouncedLocationSearch }),
    enabled: debouncedLocationSearch.length > 4,
  })

  const handleRadiusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRadius(Number(e.target.value))
  }

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2">
        <div className="relative w-full">
          <input
            type="text"
            value={location}
            onFocus={() => setShowSearchResult(true)}
            onChange={(e) => {
              setLocation(e.target.value)
              setLocationSearch(e.target.value)
              setLocationCoordinates(null)
            }}
            placeholder="Filtre lieu"
            className="w-full rounded-md border border-gray-600 p-1"
          />

          {showSearchResult && debouncedLocationSearch.length > 4 ? (
            isLoading ? (
              <p className="absolute right-0 left-0 z-10 mt-1 rounded bg-white p-1 text-sm text-gray-600">Recherche en cours...</p>
            ) : Array.isArray(data?.features) && data.features.length > 0 ? (
              <ul className="absolute z-10 mt-1 max-h-40 w-full overflow-auto rounded bg-white p-1 shadow">
                {data.features.map((item: Feature, index: number) => (
                  <li
                    key={index}
                    className="cursor-pointer border-b border-gray-300 px-2 py-1 transition-colors last:border-b-0 hover:bg-gray-200 active:bg-gray-300"
                    onClick={() => {
                      setLocation(item.properties.display_name)
                      setLocationCoordinates(item.geometry)
                      setLocationSearch("")
                      setShowSearchResult(false)
                    }}
                  >
                    {item.properties.display_name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="absolute right-0 left-0 z-10 mt-1 rounded bg-white p-1 text-sm text-gray-600">Aucun résultat trouvé.</p>
            )
          ) : null}
        </div>
        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center">
          <MapPin className="h-6 w-6 text-gray-700" />
        </div>
      </div>

      <div className="mt-2 flex w-full flex-col">
        <label htmlFor="radiusRange" className="mb-2 font-semibold text-gray-900">
          Sélectionnez un rayon : <span className="text-gray-900">{radius} km</span>
        </label>
        <input
          id="radiusRange"
          type="range"
          min={5}
          max={200}
          step={5}
          value={radius}
          onChange={handleRadiusChange}
          className="h-2 w-full cursor-pointer rounded-lg bg-gray-300 accent-blue-500"
        />
      </div>
    </div>
  )
}
