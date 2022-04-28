import { axios } from './axios'
import {
  TGetUserLocationRequest,
  TGetUserLocationResponse,
} from './locations.types'

import { env } from '../config/env'

export const getLocationName = async (
  location: TGetUserLocationRequest
): Promise<TGetUserLocationResponse | undefined> => {
  if (!env.GOOGLE_MAPS_KEY) {
    if (env.TARGET_NAME === 'dev') {
      return { name: 'San Francisco' }
    }
    return
  }
  const res = await axios.get(
    `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${location.lat},${location.lng}&radius=500&key=${env.GOOGLE_MAPS_KEY}`
  )
  if (res.data?.error_message) {
    console.error(
      'ERROR: from https://maps.googleapis.com: ',
      res.data?.error_message
    )
  }
  return res.data.results[0]
}
