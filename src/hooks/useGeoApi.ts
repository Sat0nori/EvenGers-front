import { useApi } from "./useApi"

const api = useApi()

export type SearchParams = {
  q?: string
}

export interface GeoCoordinates {
  type: "Point"
  coordinates: [number, number] // [longitude, latitude]
}

interface Address {
  house_number?: string
  road?: string
  neighbourhood?: string
  suburb?: string
  city?: string
  village?: string
  town?: string
  municipality?: string
  county?: string
  state?: string
  region?: string
  postcode?: string
  country?: string
  country_code?: string
}

export interface Feature {
  type: string
  properties: {
    place_id: number
    osm_type: string
    osm_id: number
    place_rank: number
    category: string
    type: string
    importance: number
    addresstype: string
    name: string
    display_name: string
    address: Address
  }
  bbox: number[]
  geometry: {
    type: "Point"
    coordinates: [number, number]
  }
}

export const useGeoApi = () => {
  async function search(params: SearchParams) {
    const baseUrl = "geo/search"
    const query = new URLSearchParams({ q: params.q || "" })

    try {
      const url = `${baseUrl}?${query.toString()}`
      const response = await api.get(url)
      return response.data
    } catch (error) {
      return error
    }
  }
  return { search }
}
