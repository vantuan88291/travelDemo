import { create } from 'zustand'
import {fetchListTrip} from "../api";

export interface TripData {
    id: string
    title: string
    startDate: string
    endDate: string
    description?: string
    coverImage?: string
}
interface TripProps {
   data: TripData[]
   getTripData: () => void
}
export const useTrips = create<TripProps>((set) => ({
    data: [],
    getTripData: () => {
        fetchListTrip().then(data => {
            set({data: data.data})
        })
    },
}))
