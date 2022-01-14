import { axios } from './axios'
import {
  TGetUserLocationRequest,
  TGetUserLocationResponse,
} from './locations.types'

// TODO: move to env vars
const GOOGLE_MAPS_KEY = 'AIzaSyDQOU5VVg9y7oyzSpxZvwcB3eFqk63GKjc'

export const getLocationName = async (
  location: TGetUserLocationRequest
): Promise<TGetUserLocationResponse | undefined> => {
  const res = await axios.get(
    `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${location.lat},${location.lng}&radius=500&key=${GOOGLE_MAPS_KEY}`
  )
  if (res.data?.error_message) {
    console.error(
      'ERROR: from https://maps.googleapis.com: ',
      res.data?.error_message
    )
  }
  return res.data.results[0]
}
