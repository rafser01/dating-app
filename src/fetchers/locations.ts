import { axios } from './axios'
import {
  TGetUserLocationRequest,
  TGetUserLocationResponse,
} from './locations.types'

import Config from 'react-native-config'

export const getLocationName = async (
  location: TGetUserLocationRequest
): Promise<TGetUserLocationResponse | undefined> => {
  if (!Config.GOOGLE_MAPS_KEY) {
    if (Config.TARGET_NAME === 'dev') {
      return { name: 'San Francisco' }
    }
    return
  }
  const res = await axios.get(
    `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${location.lat},${location.lng}&radius=500&key=${Config.GOOGLE_MAPS_KEY}`
  )
  if (res.data?.error_message) {
    console.error(
      'ERROR: from https://maps.googleapis.com: ',
      res.data?.error_message
    )
  }
  return res.data.results[0]
}
